/**
 * The globes and their document clouds: one wireframe sphere per embedding engine, and per globe either one
 * InstancedMesh (spheres mode) or one Points cloud (points mode). Moved unchanged from core's pages/Map.tsx.
 */
import * as THREE from 'three';
import type { DocMaterials } from './materials';
import { GLOBE_COLORS, TYPE_COLORS_NUM, ageScale, xxhash, type GlobeData, type RenderMode } from './constants';
import type { MapDocument } from '../shared/types';

export interface GlobeNode { basePos: THREE.Vector3; doc: MapDocument }

// One object per globe (globes are few: 1..4) — an InstancedMesh in 'spheres' mode, a Points cloud in 'points' mode.
// Exactly one of mesh/points is set; everything else in the record is shared.
export interface GlobeInstanced {
  mesh: THREE.InstancedMesh | null;
  points: THREE.Points | null;
  /** Whichever of mesh/points is live — for raycasting and disposal. */
  object: THREE.Object3D;
  /** Only in 'points' mode: per-point size (baseScale × matched × hidden). */
  scaleArr: Float32Array | null;
  scaleAttr: THREE.BufferAttribute | null;
  docs: MapDocument[];
  basePositions: THREE.Vector3[];
  baseScales: Float32Array;
  emissiveArr: Float32Array;
  emissiveScaledArr: Float32Array;
  alphaArr: Float32Array;
  emissiveAttr: THREE.BufferAttribute;
  emissiveScaledAttr: THREE.BufferAttribute;
  alphaAttr: THREE.BufferAttribute;
  center: THREE.Vector3;
}

export interface BuiltGlobes {
  globeMeshes: THREE.LineSegments[];
  globeInstanced: GlobeInstanced[];
  nodes: GlobeNode[];
}

export function buildGlobes(
  scene: THREE.Scene,
  globes: GlobeData[],
  renderMode: RenderMode,
  materials: DocMaterials,
  nodeGeometry: THREE.BufferGeometry,
  instDummy: THREE.Object3D,
): BuiltGlobes {
  const { makeInstancedDocMaterial, makeDocPointsMaterial } = materials;
  const globeMeshes: THREE.LineSegments[] = [];
  const globeInstanced: GlobeInstanced[] = [];
  const nodes: GlobeNode[] = [];
  // Monotonic counter across every globe so each instance gets a unique seed.
  let globalSeed = 0;

  // Create globes and their document clouds
  globes.forEach((globe) => {
    const globeColor = GLOBE_COLORS[globe.key] || 0x6a5acd;
    const globeRadius = 8;
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 32, 24);
    const globeWireframe = new THREE.WireframeGeometry(globeGeometry);
    const globeMaterial = new THREE.LineBasicMaterial({
      color: globeColor,
      opacity: 0.08,
      transparent: true,
    });
    const globeMesh = new THREE.LineSegments(globeWireframe, globeMaterial);
    globeMesh.position.copy(globe.center);
    scene.add(globeMesh);
    globeMeshes.push(globeMesh);

    // Connection lines between globes (subtle)
    if (globes.length > 1) {
      globes.forEach((other) => {
        if (other.key <= globe.key) return; // avoid duplicates
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          globe.center, other.center,
        ]);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0x333355,
          opacity: 0.15,
          transparent: true,
        });
        scene.add(new THREE.Line(lineGeo, lineMat));
      });
    }

    // Nodes for this globe — one InstancedMesh (spheres) or one Points cloud.
    const docs = globe.documents;
    const count = docs.length;
    const cap = Math.max(1, count);
    const usePoints = renderMode === 'points';
    const geometry = usePoints ? new THREE.BufferGeometry() : nodeGeometry.clone();
    let mesh: THREE.InstancedMesh | null = null;
    if (!usePoints) {
      const material = makeInstancedDocMaterial();
      mesh = new THREE.InstancedMesh(geometry, material, cap);
      mesh.count = count;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
    }

    const colorArr = new Float32Array(cap * 3);
    const emissiveArr = new Float32Array(cap);
    const emissiveScaledArr = new Float32Array(cap);
    const alphaArr = new Float32Array(cap);
    const seedArr = new Float32Array(cap);
    const baseScales = new Float32Array(cap);
    const basePositions: THREE.Vector3[] = [];
    // Points mode carries position + size as plain attributes (no matrices).
    const posArr = usePoints ? new Float32Array(cap * 3) : null;
    const scaleArr = usePoints ? new Float32Array(cap) : null;
    const col = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const doc = docs[i];
      const colorNum = TYPE_COLORS_NUM[doc.type] || TYPE_COLORS_NUM.unknown;
      baseScales[i] = ageScale(doc.created_at);
      col.setHex(colorNum);
      colorArr[i * 3] = col.r;
      colorArr[i * 3 + 1] = col.g;
      colorArr[i * 3 + 2] = col.b;
      emissiveArr[i] = 0.0;
      emissiveScaledArr[i] = 0.5;
      alphaArr[i] = 1.0;
      // Per-instance jitter seed — a large well-spread number so the GLSL
      // sin-hash gives each dot a distinct floating phase.
      seedArr[i] = (globalSeed++) * 0.6180339887 + 1.0;
      const z = doc.z != null ? doc.z : (xxhash(7, i) - 0.5) * 2;
      const basePos = new THREE.Vector3(
        globe.center.x + doc.x * 8,
        globe.center.y + doc.y * 8,
        globe.center.z + z * 8,
      );
      basePositions.push(basePos);
      nodes.push({ basePos, doc });
      if (posArr && scaleArr) {
        posArr[i * 3] = basePos.x;
        posArr[i * 3 + 1] = basePos.y;
        posArr[i * 3 + 2] = basePos.z;
        scaleArr[i] = baseScales[i];
      } else if (mesh) {
        instDummy.position.copy(basePos);
        instDummy.scale.setScalar(baseScales[i]);
        instDummy.rotation.set(0, 0, 0);
        instDummy.updateMatrix();
        mesh.setMatrixAt(i, instDummy.matrix);
      }
    }

    // Points mode uses plain BufferAttributes (one value per vertex); sphere
    // mode uses InstancedBufferAttributes (one value per instance).
    const mk1 = (arr: Float32Array): THREE.BufferAttribute => {
      const a = usePoints
        ? new THREE.BufferAttribute(arr, 1)
        : new THREE.InstancedBufferAttribute(arr, 1);
      a.setUsage(THREE.DynamicDrawUsage);
      return a;
    };
    const emissiveAttr = mk1(emissiveArr);
    const emissiveScaledAttr = mk1(emissiveScaledArr);
    const alphaAttr = mk1(alphaArr);
    geometry.setAttribute(
      'aInstColor',
      usePoints
        ? new THREE.BufferAttribute(colorArr, 3)
        : new THREE.InstancedBufferAttribute(colorArr, 3),
    );
    geometry.setAttribute('aEmissive', emissiveAttr);
    geometry.setAttribute('aEmissiveScaled', emissiveScaledAttr);
    geometry.setAttribute('aAlpha', alphaAttr);
    geometry.setAttribute(
      'aSeed',
      usePoints
        ? new THREE.BufferAttribute(seedArr, 1)
        : new THREE.InstancedBufferAttribute(seedArr, 1),
    );

    let points: THREE.Points | null = null;
    let scaleAttr: THREE.BufferAttribute | null = null;
    if (usePoints && posArr && scaleArr) {
      geometry.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      scaleAttr = mk1(scaleArr);
      geometry.setAttribute('aScale', scaleAttr);
      geometry.setDrawRange(0, count);
      points = new THREE.Points(geometry, makeDocPointsMaterial());
      points.frustumCulled = false;
      scene.add(points);
    } else if (mesh) {
      mesh.instanceMatrix.needsUpdate = true;
      scene.add(mesh);
    }

    globeInstanced.push({
      mesh, points, object: (points ?? mesh)!, scaleArr, scaleAttr,
      docs, basePositions, baseScales, emissiveArr, emissiveScaledArr, alphaArr,
      emissiveAttr, emissiveScaledAttr, alphaAttr, center: globe.center,
    });
  });

  return { globeMeshes, globeInstanced, nodes };
}
