/**
 * The Map's Three.js scene: renderer, bloom composer, star field, globes, pointer and wheel input, and the animate
 * loop. Moved from the big effect in core's pages/Map.tsx; the same code, with the camera and filter refs gathered
 * into `cam` and `live` (cam.ts) and the pieces in materials.ts, globes.ts, overlay.ts, instances.ts and hover.ts.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { Cam, Live } from './cam';
import { cdsTween, type GlobeData, type RenderMode } from './constants';
import { buildGlobes, type GlobeNode } from './globes';
import { createHover } from './hover';
import { attachInput } from './input';
import { rebuildInstances } from './instances';
import { createDocMaterials } from './materials';
import { createOverlay } from './overlay';

export interface SceneEnv {
  container: HTMLDivElement;
  labelsContainer: HTMLDivElement | null;
  globes: GlobeData[];
  renderMode: RenderMode;
  cam: Cam;
  live: Live;
  navigate: (path: string) => void;
}

export interface MapScene {
  /** Re-apply search, type and project state to every dot (call when `live` changes). */
  rebuild(): void;
  nodes: GlobeNode[];
  dispose(): void;
}

export function mountMapScene(env: SceneEnv): MapScene {
  const { container, labelsContainer, globes, renderMode, cam, live, navigate } = env;
  const width = container.clientWidth;
  const height = container.clientHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020208);

  const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 2000);
  camera.position.z = 28;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  container.appendChild(renderer.domElement);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(width, height),
    0.8,   // strength
    0.4,   // radius
    0.2,   // threshold
  );
  composer.addPass(bloomPass);

  scene.add(new THREE.AmbientLight(0x404060, 0.4));
  const directional = new THREE.DirectionalLight(0xffffff, 0.6);
  directional.position.set(5, 5, 5);
  scene.add(directional);

  // Star field
  const starCount = 4000;
  const starGeo = new THREE.BufferGeometry();
  const starPositions = new Float32Array(starCount * 3);
  for (let si = 0; si < starCount; si++) {
    starPositions[si * 3] = (Math.random() - 0.5) * 800;
    starPositions[si * 3 + 1] = (Math.random() - 0.5) * 800;
    starPositions[si * 3 + 2] = (Math.random() - 0.5) * 800;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.04, transparent: true, opacity: 0.6 });
  scene.add(new THREE.Points(starGeo, starMat));

  // Shared base geometry (cloned per globe so each can carry its own per-instance attribute arrays).
  const nodeGeometry = new THREE.SphereGeometry(0.05, 10, 10);
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Reusable scratch object for composing per-instance matrices.
  const instDummy = new THREE.Object3D();

  const materials = createDocMaterials(width / height, height, prefersReduced);
  const { globeMeshes, globeInstanced, nodes } = buildGlobes(scene, globes, renderMode, materials, nodeGeometry, instDummy);
  const { docUniforms, pointsMaterials } = materials;

  const overlay = createOverlay(container, labelsContainer, globes);
  const updateHoverAndLabels = createHover({ camera, container, cam, live, globeInstanced, overlay, width, height });
  const rebuild = () => rebuildInstances(globeInstanced, live, instDummy);
  rebuild();

  const detachInput = attachInput({
    container, camera, renderer, composer, cam, globeInstanced, overlay, navigate, width, height, pointsMaterials,
  });

  // Animation loop
  let time = 0;
  const dt = 1 / 60;
  const tempVec = new THREE.Vector3();
  let hoverFrame = 0; // throttle counter for the CPU hover/label pass
  let raf = 0;

  function animate() {
    time += 0.016;
    overlay.tickFps();

    if (!cam.dragging && !prefersReduced) cam.targetAngleX += 0.0003;

    cam.angleX = cdsTween(cam.angleX, cam.targetAngleX, 3, dt);
    cam.angleY = cdsTween(cam.angleY, cam.targetAngleY, 3, dt);
    cam.dist = cdsTween(cam.dist, cam.targetDist, 4, dt);

    const dist = cam.dist.x;

    // Scale bloom + emissive by distance (prevents glow wash at zoom-out)
    const bloomScale = Math.max(0.05, Math.min(1.0, 15 / dist));
    bloomPass.strength = 0.6 * bloomScale;
    bloomPass.radius = 0.4 * bloomScale;

    camera.position.x = Math.sin(cam.angleX.x) * Math.cos(cam.angleY.x) * dist;
    camera.position.y = Math.sin(cam.angleY.x) * dist;
    camera.position.z = Math.cos(cam.angleX.x) * Math.cos(cam.angleY.x) * dist;

    cam.target.lerp(cam.targetCenter, 0.05);
    const ct = cam.target;
    camera.position.x += ct.x;
    camera.position.y += ct.y;
    camera.position.z += ct.z;
    camera.lookAt(ct.x, ct.y, ct.z);

    // Rotate each globe
    globeMeshes.forEach((gm, gi) => {
      gm.rotation.y = time * 0.02 + gi * 0.7;
      gm.rotation.x = time * 0.005 + gi * 0.3;
    });

    // Update globe labels position
    globes.forEach((globe, gi) => {
      if (gi < overlay.globeLabelEls.length) {
        const label = overlay.globeLabelEls[gi];
        tempVec.copy(globe.center);
        tempVec.y -= 10.5; // below globe
        tempVec.project(camera);
        if (tempVec.z < 1) {
          const px = (tempVec.x + 1) * 0.5 * width;
          const py = (1 - (tempVec.y + 1) * 0.5) * height;
          label.style.left = `${px}px`;
          label.style.top = `${py}px`;
          label.style.transform = 'translate(-50%, 0)';
          label.style.display = '';
        } else {
          label.style.display = 'none';
        }
      }
    });

    // Per-frame instance work is ~free: a handful of scalar uniforms per globe material. Jitter + dock-magnify and
    // their emissive boost run on the GPU; the instance buffers are static (rebuilt only on state change).
    const emissiveScale = Math.max(0.2, Math.min(1.0, 20 / dist));
    const aspectNow = camera.aspect;
    for (const un of docUniforms) {
      un.uTime.value = time;
      un.uMouse.value.set(cam.mouseNDC.x, cam.mouseNDC.y);
      un.uEmissiveScale.value = emissiveScale;
      un.uAspect.value = aspectNow;
    }

    // Hover + proximity labels: CPU work, every 4th frame (~15/sec).
    hoverFrame++;
    if (hoverFrame % 4 === 0) updateHoverAndLabels();

    composer.render();
    raf = requestAnimationFrame(animate);
  }

  animate();

  return {
    rebuild,
    nodes,
    dispose() {
      cancelAnimationFrame(raf);
      overlay.dispose();
      detachInput();

      globeInstanced.forEach((rec) => {
        const obj = rec.object;
        scene.remove(obj);
        (obj as THREE.Mesh | THREE.Points).geometry?.dispose();
        const mat = (obj as THREE.Mesh | THREE.Points).material;
        if (Array.isArray(mat)) mat.forEach(m => m.dispose());
        else mat?.dispose();
        rec.mesh?.dispose();
      });
      nodeGeometry.dispose();
      // Dispose globe geometries
      scene.traverse((obj) => {
        const o = obj as THREE.Mesh;
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose());
      });
      composer.dispose();

      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
      renderer.dispose();
    },
  };
}
