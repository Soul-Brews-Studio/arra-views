/**
 * The throttled, back-face-culled CPU pass that derives hover and the proximity-label list (core's note): only
 * front-facing, visible, non-faded dots are projected, at most every 4th frame, from their STATIC base positions (the
 * GPU jitter is below the hover threshold). Moved unchanged from core's pages/Map.tsx.
 */
import * as THREE from 'three';
import type { Cam, Live } from './cam';
import { TYPE_COLORS, extractTitle } from './constants';
import type { GlobeInstanced } from './globes';
import type { Overlay } from './overlay';
import type { MapDocument } from '../shared/types';

export interface HoverEnv {
  camera: THREE.PerspectiveCamera;
  container: HTMLElement;
  cam: Cam;
  live: Live;
  globeInstanced: GlobeInstanced[];
  overlay: Overlay;
  /** The size the scene was set up with (core never updated these on resize; neither does this). */
  width: number;
  height: number;
}

export function createHover(env: HoverEnv): () => void {
  const { camera, container, cam, live, globeInstanced, overlay, width, height } = env;
  const { labelPool, showTooltip } = overlay;
  const tempVec = new THREE.Vector3();
  const aspectRatio = width / height;
  // Hover is derived in-loop (no per-mousemove raycast). Only push to the DOM when the dot under the cursor changes.
  let lastHoverId: string | null = null;
  const HOVER_DIST = 0.025; // screen-space radius treated as "cursor on this dot"
  const camPos = new THREE.Vector3();
  return function updateHoverAndLabels() {
    const matches = live.matchIds;
    const hasSearch = matches.size > 0;
    const visTypes = live.visibleTypes;
    const projFilter = live.selectedProject;
    const mx = cam.mouseNDC.x;
    const my = cam.mouseNDC.y;
    camPos.copy(camera.position);

    const MAX_LABELS = labelPool.length;
    const nearby: { screenDist: number; ndcX: number; ndcY: number; doc: MapDocument; color: string }[] = [];
    for (let gi = 0; gi < globeInstanced.length; gi++) {
      const rec = globeInstanced[gi];
      const { docs, basePositions, center } = rec;
      const count = docs.length;
      for (let i = 0; i < count; i++) {
        const doc = docs[i];
        if (!visTypes.has(doc.type)) continue;
        const basePos = basePositions[i];
        // Back-face cull: skip dots on the far side of their globe (outward
        // normal from globe centre pointing away from the camera).
        const nx = basePos.x - center.x, ny = basePos.y - center.y, nz = basePos.z - center.z;
        const vx = camPos.x - basePos.x, vy = camPos.y - basePos.y, vz = camPos.z - basePos.z;
        if (nx * vx + ny * vy + nz * vz <= 0) continue;

        const isMatched = hasSearch && (matches.has(doc.id) || (doc.chunk_ids?.some(cid => matches.has(cid)) ?? false));
        const isProjectFiltered = projFilter != null && doc.project !== projFilter && doc.project != null;
        const isFaded = (hasSearch && !isMatched) || isProjectFiltered;
        if (isFaded) continue;

        tempVec.copy(basePos).project(camera);
        if (tempVec.z >= 1) continue;
        const screenDist = Math.sqrt(
          Math.pow((tempVec.x - mx) * aspectRatio, 2) +
          Math.pow(tempVec.y - my, 2)
        );
        // Bounded insert: keep only the MAX_LABELS nearest, sorted. Over the
        // dense centre thousands of dots fall within 0.5 — pushing + sorting
        // all of them was the hover stutter. Insertion into a ≤8 array keeps
        // it O(n·8) with no large allocation and no sort of thousands.
        if (screenDist < 0.5 &&
            (nearby.length < MAX_LABELS || screenDist < nearby[nearby.length - 1].screenDist)) {
          let lo = 0, hi = nearby.length;
          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (nearby[mid].screenDist < screenDist) lo = mid + 1; else hi = mid;
          }
          nearby.splice(lo, 0, {
            screenDist,
            ndcX: tempVec.x,
            ndcY: tempVec.y,
            doc,
            color: TYPE_COLORS[doc.type] || TYPE_COLORS.unknown,
          });
          if (nearby.length > MAX_LABELS) nearby.pop();
        }
      }
    }
    // nearby is already sorted by the bounded insertion above.
    for (let li = 0; li < labelPool.length; li++) {
      const el = labelPool[li];
      if (li < nearby.length) {
        const n = nearby[li];
        const px = (n.ndcX + 1) * 0.5 * width;
        const py = (1 - (n.ndcY + 1) * 0.5) * height;
        const opacity = Math.max(0.3, 1 - n.screenDist / 0.5);
        el.textContent = extractTitle(n.doc.source_file);
        el.style.left = `${px + 10}px`;
        el.style.top = `${py - 8}px`;
        el.style.opacity = String(opacity);
        el.style.color = n.color;
        el.style.display = '';
      } else {
        el.style.display = 'none';
      }
    }


    // Derive hover from the nearest projected node. Update the DOM tooltip + cursor only on change.
    if (!cam.dragging) {
      const top = nearby.length > 0 ? nearby[0] : null;
      const hoverDoc = top && top.screenDist < HOVER_DIST ? top.doc : null;
      const hoverId = hoverDoc ? hoverDoc.id : null;
      if (hoverId !== lastHoverId) {
        lastHoverId = hoverId;
        showTooltip(hoverDoc);
        container.style.cursor = hoverDoc ? 'pointer' : 'grab';
      }
    }
  };
}
