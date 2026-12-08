/**
 * Rebuilds the STATIC per-instance state (matrices, emissive, alpha) from the search, type and project state. Runs once
 * on setup and again whenever those change, never per frame: jitter and dock-magnify run on the GPU. Moved unchanged
 * from core's pages/Map.tsx.
 */
import * as THREE from 'three';
import type { GlobeInstanced } from './globes';
import type { Live } from './cam';

export function rebuildInstances(globeInstanced: GlobeInstanced[], live: Live, instDummy: THREE.Object3D): void {
  const matches = live.matchIds;
  const hasSearch = matches.size > 0;
  const visTypes = live.visibleTypes;
  const projFilter = live.selectedProject;
  for (let gi = 0; gi < globeInstanced.length; gi++) {
    const rec = globeInstanced[gi];
    const { mesh, scaleArr, docs, basePositions, baseScales, emissiveArr, emissiveScaledArr, alphaArr } = rec;
    const count = docs.length;
    // Write a doc's size: point-cloud size attribute, or instance matrix.
    const setScale = (i: number, scale: number) => {
      if (scaleArr) {
        scaleArr[i] = scale;
      } else if (mesh) {
        instDummy.position.copy(basePositions[i]);
        instDummy.scale.setScalar(scale);
        instDummy.rotation.set(0, 0, 0);
        instDummy.updateMatrix();
        mesh.setMatrixAt(i, instDummy.matrix);
      }
    };
    for (let i = 0; i < count; i++) {
      const doc = docs[i];
      const isHidden = !visTypes.has(doc.type);
      if (isHidden) {
        setScale(i, 0);
        emissiveArr[i] = 0;
        emissiveScaledArr[i] = 0;
        alphaArr[i] = 0;
        continue;
      }
      const isMatched = hasSearch && (matches.has(doc.id) || (doc.chunk_ids?.some(cid => matches.has(cid)) ?? false));
      const isProjectFiltered = projFilter != null && doc.project !== projFilter && doc.project != null;
      const isFaded = (hasSearch && !isMatched) || isProjectFiltered;

      let scale = baseScales[i];
      if (isMatched) scale *= 1.4;
      setScale(i, scale);

      // Emissive is split so the shader can apply the per-frame zoom factor
      // (uEmissiveScale) without any CPU work:
      //   final = aEmissive + aEmissiveScaled * uEmissiveScale + magnify boost
      let unscaled = 0, scaled = 0;
      if (isFaded) unscaled = 0.1;      // faded: fixed 0.1 (unscaled)
      else scaled = 0.5;                // normal: 0.5 * zoom
      if (isMatched) { unscaled = 0; scaled = 1.0; } // matched: 1.0 * zoom
      // Hover glow is handled by the GPU magnify boost (the dot under the
      // cursor grows + brightens), so no per-instance hover override here —
      // that would force a full rebuild on every hover change.
      emissiveArr[i] = unscaled;
      emissiveScaledArr[i] = scaled;
      alphaArr[i] = isFaded ? 0.05 : 1.0;
    }
    if (mesh) mesh.instanceMatrix.needsUpdate = true;
    if (rec.scaleAttr) rec.scaleAttr.needsUpdate = true;
    rec.emissiveAttr.needsUpdate = true;
    rec.emissiveScaledAttr.needsUpdate = true;
    rec.alphaAttr.needsUpdate = true;
  }
}
