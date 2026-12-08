/**
 * The Map's pointer, wheel and resize input (moved from the big effect in core's pages/Map.tsx): drag orbits through
 * `cam`, a click without a drag raycasts into the globes and opens the document, the wheel zooms, and a resize keeps
 * the renderer, the composer and the point-size uniform in step. Returns the function that removes every listener.
 */
import * as THREE from 'three';
import type { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import type { Cam } from './cam';
import type { GlobeInstanced } from './globes';
import type { Overlay } from './overlay';

export interface InputEnv {
  container: HTMLElement;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  composer: EffectComposer;
  cam: Cam;
  globeInstanced: GlobeInstanced[];
  overlay: Overlay;
  navigate: (path: string) => void;
  /** The size the scene was set up with (core never updated these on resize; neither does this). */
  width: number;
  height: number;
  pointsMaterials: THREE.ShaderMaterial[];
}

export function attachInput(env: InputEnv): () => void {
  const { container, camera, renderer, composer, cam, globeInstanced, overlay, navigate, width, height, pointsMaterials } = env;
  // Raycaster
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2(10, 10);

  function onMouseDown(e: MouseEvent) {
    cam.dragging = true;
    cam.dragStart = { x: e.clientX, y: e.clientY };
    container.style.cursor = 'grabbing';
  }

  function onMouseUp(e: MouseEvent) {
    const dx = e.clientX - cam.dragStart.x;
    const dy = e.clientY - cam.dragStart.y;
    const wasDrag = Math.abs(dx) > 3 || Math.abs(dy) > 3;

    if (!wasDrag) {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      // Points hit-testing needs a world-space radius; spheres have real geometry. In points mode a Points
      // intersection reports `index`, an InstancedMesh reports `instanceId`: both index into rec.docs.
      raycaster.params.Points.threshold = 0.15;
      const intersects = raycaster.intersectObjects(globeInstanced.map(r => r.object));
      if (intersects.length > 0) {
        const hit = intersects[0];
        const rec = globeInstanced.find(r => r.object === hit.object);
        const idx = hit.instanceId ?? hit.index;
        if (rec && idx != null) {
          const doc = rec.docs[idx];
          if (doc) navigate(`/doc/${encodeURIComponent(doc.id)}`);
        }
      }
    }
    cam.dragging = false;
    container.style.cursor = 'grab';
  }

  function onMouseMove(e: MouseEvent) {
    const rect = container.getBoundingClientRect();
    cam.mouseNDC.x = ((e.clientX - rect.left) / width) * 2 - 1;
    cam.mouseNDC.y = -((e.clientY - rect.top) / height) * 2 + 1;

    if (cam.dragging) {
      const dx = e.clientX - cam.dragStart.x;
      const dy = e.clientY - cam.dragStart.y;
      cam.targetAngleX = cam.angleX.x + dx * 0.005;
      cam.targetAngleY = Math.max(-1.2, Math.min(1.2, cam.angleY.x - dy * 0.005));
    }
    // Hover is derived in the animation loop from the projections it already computes (hover.ts): raycasting every
    // mesh on each mousemove was the hover-while-turning lag.
  }

  function onWheel(e: WheelEvent) {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 1.08 : 0.92;
    cam.targetDist = Math.max(3, Math.min(500, cam.targetDist * delta));
  }

  function onMouseLeave() {
    cam.dragging = false;
    overlay.showTooltip(null);
    cam.mouseNDC.set(10, 10);
  }

  container.addEventListener('mousedown', onMouseDown);
  container.addEventListener('mouseup', onMouseUp);
  container.addEventListener('mousemove', onMouseMove);
  container.addEventListener('wheel', onWheel, { passive: false });
  container.addEventListener('mouseleave', onMouseLeave);

  function onResize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    // Point sizes are computed in pixels from the viewport height.
    for (const m of pointsMaterials) m.uniforms.uViewportHeight.value = h;
  }
  window.addEventListener('resize', onResize);

  return () => {
    container.removeEventListener('mousedown', onMouseDown);
    container.removeEventListener('mouseup', onMouseUp);
    container.removeEventListener('mousemove', onMouseMove);
    container.removeEventListener('wheel', onWheel);
    container.removeEventListener('mouseleave', onMouseLeave);
    window.removeEventListener('resize', onResize);
  };
}
