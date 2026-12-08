/**
 * The imperative DOM the scene keeps over the canvas: the proximity-label pool, one label per globe, the fps counter
 * and the hover tooltip. Direct DOM on purpose (core's note): updating a tooltip through React state re-rendered the
 * whole Map ~15 times a second while the cursor swept the dense cloud. Moved unchanged from core's pages/Map.tsx.
 */
import type { GlobeData } from './constants';
import { TYPE_COLORS, extractTitle } from './constants';
import type { MapDocument } from '../shared/types';

export interface Overlay {
  labelPool: HTMLDivElement[];
  globeLabelEls: HTMLDivElement[];
  fpsEl: HTMLDivElement;
  /** Call once per frame: writes the fps counter once a second. */
  tickFps(): void;
  showTooltip(doc: MapDocument | null): void;
  dispose(): void;
}

export function createOverlay(container: HTMLElement, labelsContainer: HTMLDivElement | null, globes: GlobeData[]): Overlay {
  // Proximity label pool
  const LABEL_POOL_SIZE = 8;
  const labelPool: HTMLDivElement[] = [];
  if (labelsContainer) {
    for (let i = 0; i < LABEL_POOL_SIZE; i++) {
      const el = document.createElement('div');
      el.className = 'proximity-label';
      el.style.display = 'none';
      labelsContainer.appendChild(el);
      labelPool.push(el);
    }
  }

  // Globe label overlays (HTML)
  const globeLabelEls: HTMLDivElement[] = [];
  if (labelsContainer) {
    globes.forEach((globe) => {
      const el = document.createElement('div');
      el.style.cssText = 'position:absolute;font-size:11px;font-family:monospace;color:rgba(255,255,255,0.5);pointer-events:none;text-transform:uppercase;letter-spacing:2px;white-space:nowrap;';
      el.textContent = `${globe.key} · ${globe.documents.length.toLocaleString()}`;
      labelsContainer.appendChild(el);
      globeLabelEls.push(el);
    });
  }

  // FPS counter
  let fpsFrames = 0;
  let fpsLastTime = performance.now();
  const fpsEl = document.createElement('div');
  fpsEl.className = 'proximity-label';
  fpsEl.style.cssText = 'position:absolute;top:8px;right:8px;font-size:11px;font-mono;color:#888;z-index:10;';
  container.appendChild(fpsEl);
  function tickFps() {
    fpsFrames++;
    const now = performance.now();
    if (now - fpsLastTime >= 1000) {
      fpsEl.textContent = `${fpsFrames} fps`;
      fpsFrames = 0;
      fpsLastTime = now;
    }
  }

  const tooltipEl = document.createElement('div');
  tooltipEl.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 rounded-[10px] px-5 py-3 z-20 pointer-events-none backdrop-blur-xl border border-white/[0.08] text-center';
  tooltipEl.style.background = 'rgba(10, 10, 20, 0.75)';
  tooltipEl.style.display = 'none';
  const ttType = document.createElement('div');
  ttType.className = 'text-[11px] font-semibold uppercase tracking-wide mb-1';
  const ttTitle = document.createElement('div');
  ttTitle.className = 'text-sm text-text-primary font-medium';
  const ttConcepts = document.createElement('div');
  ttConcepts.className = 'text-[11px] text-text-muted mt-1';
  tooltipEl.append(ttType, ttTitle, ttConcepts);
  container.appendChild(tooltipEl);
  function showTooltip(doc: MapDocument | null) {
    if (doc) {
      ttType.textContent = doc.type;
      ttType.style.color = TYPE_COLORS[doc.type] || TYPE_COLORS.unknown;
      ttTitle.textContent = extractTitle(doc.source_file);
      if (doc.concepts.length > 0) {
        ttConcepts.textContent = doc.concepts.slice(0, 4).join(', ');
        ttConcepts.style.display = '';
      } else {
        ttConcepts.style.display = 'none';
      }
      tooltipEl.style.display = '';
    } else {
      tooltipEl.style.display = 'none';
    }
  }

  return {
    labelPool, globeLabelEls, fpsEl, tickFps, showTooltip,
    dispose() {
      fpsEl.remove();
      tooltipEl.remove();
      labelPool.forEach(el => el.remove());
      globeLabelEls.forEach(el => el.remove());
    },
  };
}
