/**
 * The controls drawn over the Map canvas: the search box, the type legend, the zoom / reset / centre / render-mode
 * buttons, and the "no embeddings" card. JSX moved unchanged from core's pages/Map.tsx.
 */
import type { FormEvent } from 'react';
import type { Cam } from './cam';
import { TYPE_COLORS, type GlobeData, type RenderMode } from './constants';
import type { Live } from './cam';
import type { GlobeNode } from './globes';

interface Props {
  cam: Cam;
  live: Live;
  globes: GlobeData[];
  nodes: () => GlobeNode[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searching: boolean;
  onSearch: (e: FormEvent) => void;
  onClear: () => void;
  visibleTypes: Set<string>;
  setVisibleTypes: (fn: (prev: Set<string>) => Set<string>) => void;
  totalDocs: number;
  renderMode: RenderMode;
  modeOverride: RenderMode | null;
  toggleRenderMode: () => void;
}

export function MapControls(p: Props) {
  const { cam, live, globes, nodes, searchQuery, setSearchQuery, searching, onSearch, onClear, visibleTypes, setVisibleTypes, totalDocs, renderMode, modeOverride, toggleRenderMode } = p;
  return (
    <>
      <form onSubmit={onSearch} className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 items-center">
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search to highlight region..."
          className="w-[300px] px-4 py-2.5 rounded-[10px] text-sm text-text-primary border border-white/[0.08] outline-none backdrop-blur-xl transition-colors duration-200 focus:border-accent placeholder:text-text-muted [&::-webkit-search-cancel-button]:hidden [&::-webkit-clear-button]:hidden [&::-ms-clear]:hidden"
          style={{ background: 'rgba(10, 10, 20, 0.7)', WebkitAppearance: 'none' }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={onClear}
            className="px-3.5 py-2 rounded-[10px] text-xs text-text-secondary cursor-pointer border border-white/[0.08] backdrop-blur-xl transition-all duration-200 hover:border-accent hover:text-accent"
            style={{ background: 'rgba(10, 10, 20, 0.7)' }}
          >
            Clear
          </button>
        )}
        {searching && <span className="w-2 h-2 rounded-full bg-accent animate-search-pulse" />}
      </form>

      {totalDocs === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-[5] gap-3" style={{ background: 'rgba(5, 5, 10, 0.9)' }}>
          <div className="text-[22px] font-bold text-text-primary">No Embeddings Yet</div>
          <div className="text-sm text-text-muted text-center leading-relaxed">
            The 3D map requires vector embeddings from LanceDB.<br />
            Run a vector index to populate the map.
          </div>
        </div>
      )}

      <div
        className="absolute bottom-4 left-4 flex gap-1 rounded-[10px] px-2 py-1.5 text-[11px] text-text-secondary backdrop-blur-xl border border-white/[0.08]"
        style={{ background: 'rgba(10, 10, 20, 0.7)' }}
      >
        {Object.entries(TYPE_COLORS).filter(([k]) => k !== 'unknown').map(([type, color]) => {
          const active = visibleTypes.has(type);
          return (
            <button
              key={type}
              onClick={() => setVisibleTypes((prev) => {
                const next = new Set(prev);
                if (next.has(type)) next.delete(type);
                else next.add(type);
                return next;
              })}
              className={`flex items-center gap-[5px] px-2 py-1 rounded-md cursor-pointer border-none transition-all duration-150 ${active ? 'opacity-100' : 'opacity-30'}`}
              style={{ background: active ? `${color}15` : 'transparent' }}
            >
              <span className="w-[7px] h-[7px] rounded-full" style={{ background: color }} />
              {type}
            </button>
          );
        })}
      </div>
    
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1">
        <button
          onClick={() => { cam.targetDist = Math.max(3, cam.targetDist * 0.75); }}
          className="w-9 h-9 rounded-[10px] text-text-primary text-lg font-medium cursor-pointer flex items-center justify-center backdrop-blur-xl border border-white/[0.08] transition-all duration-200 hover:border-accent hover:text-accent"
          style={{ background: 'rgba(10, 10, 20, 0.7)' }}
        >+</button>
        <button
          onClick={() => { cam.targetDist = Math.min(500, cam.targetDist * 1.35); }}
          className="w-9 h-9 rounded-[10px] text-text-primary text-lg font-medium cursor-pointer flex items-center justify-center backdrop-blur-xl border border-white/[0.08] transition-all duration-200 hover:border-accent hover:text-accent"
          style={{ background: 'rgba(10, 10, 20, 0.7)' }}
        >-</button>
        <button
          onClick={() => {
            cam.targetAngleX = 0;
            cam.targetAngleY = 0.3;
            cam.targetDist = globes.length > 1 ? 55 : 28;
            cam.targetCenter.set(0, 0, 0);
          }}
          className="w-9 h-9 rounded-[10px] text-text-primary text-lg font-medium cursor-pointer flex items-center justify-center backdrop-blur-xl border border-white/[0.08] transition-all duration-200 hover:border-accent hover:text-accent"
          style={{ background: 'rgba(10, 10, 20, 0.7)' }}
          title="Reset view (all globes)"
        >R</button>
        <button
          onClick={() => {
            const all = nodes();
            const visTypes = live.visibleTypes;
            let cx = 0, cy = 0, cz = 0, count = 0;
            all.forEach(n => {
              if (visTypes.has(n.doc.type)) { cx += n.basePos.x; cy += n.basePos.y; cz += n.basePos.z; count++; }
            });
            if (count > 0) {
              cam.targetCenter.set(cx / count, cy / count, cz / count);
              cam.targetDist = 6;
            }
          }}
          className="w-9 h-9 rounded-[10px] text-text-primary text-lg font-medium cursor-pointer flex items-center justify-center backdrop-blur-xl border border-white/[0.08] transition-all duration-200 hover:border-accent hover:text-accent"
          style={{ background: 'rgba(10, 10, 20, 0.7)' }}
          title="Center on visible dots"
        >C</button>
        <button
          onClick={toggleRenderMode}
          className="w-9 h-9 rounded-[10px] text-text-primary text-sm font-medium cursor-pointer flex items-center justify-center backdrop-blur-xl border border-white/[0.08] transition-all duration-200 hover:border-accent hover:text-accent"
          style={{
            background: 'rgba(10, 10, 20, 0.7)',
            ...(modeOverride ? { borderColor: 'rgba(96, 165, 250, 0.5)' } : {}),
          }}
          title={
            `Render: ${renderMode === 'points' ? 'point cloud' : 'spheres'}` +
            ` — ${modeOverride ? 'pinned' : `auto (${totalDocs.toLocaleString()} docs)`}.` +
            ` Click to switch to ${renderMode === 'points' ? 'spheres' : 'point cloud'}.` +
            ` Point cloud draws 1 vertex per doc instead of a sphere — much faster on large maps.`
          }
        >{renderMode === 'points' ? '·' : '●'}</button>
      </div>
    </>
  );
}
