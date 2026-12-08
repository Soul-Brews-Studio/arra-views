/**
 * The Map's right-hand panel: counts, embedding engines (fly to or add a globe), the oracle universe filter and the
 * search-match count. JSX moved unchanged from core's pages/Map.tsx.
 */
import type { OracleProject, Stats } from '../shared/types';
import { GLOBE_COLORS, TYPE_COLORS, type GlobeData } from './constants';

interface Props {
  globes: GlobeData[];
  stats: Stats | null;
  totalDocs: number;
  typeCounts: Record<string, number>;
  loadingModel: string | null;
  addGlobe: (key: string, model: string) => void;
  flyToGlobe: (index: number) => void;
  totalOracles: number;
  oracleProjects: OracleProject[];
  selectedProject: string | null;
  setSelectedProject: (project: string | null) => void;
  matchCount: number;
}

export function MapPanel(p: Props) {
  const { globes, stats, totalDocs, typeCounts, loadingModel, addGlobe, flyToGlobe, totalOracles, oracleProjects, selectedProject, setSelectedProject, matchCount } = p;
  return (
  <div className="w-[260px] bg-bg-card border-l border-border p-6 flex flex-col overflow-hidden">
    <h2 className="text-xl font-bold text-text-primary mb-1">Knowledge Map</h2>
    <span className="text-[11px] font-mono text-text-muted mb-4 block">{globes.length} globe{globes.length !== 1 ? 's' : ''} active</span>
    <div className="flex flex-col gap-4 flex-1 min-h-0 overflow-y-auto">
      {stats?.total && (
        <div className="flex flex-col gap-0.5">
          <span className="text-xl font-bold text-text-primary tabular-nums">{stats.total.toLocaleString()}</span>
          <span className="text-xs text-text-muted">Total Indexed</span>
        </div>
      )}
      <div className="flex flex-col gap-0.5">
        <span className="text-xl font-bold text-text-primary tabular-nums">{totalDocs.toLocaleString()}</span>
        <span className="text-xs text-text-muted">Documents Mapped</span>
      </div>
      {Object.entries(typeCounts).map(([type, count]) => {
        const globalChunks = stats?.by_type?.[type];
        const globalFiles = stats?.by_type_files?.[type];
        return (
          <div key={type} className="flex flex-col gap-0.5">
            <span className="text-xl font-bold tabular-nums" style={{ color: TYPE_COLORS[type] }}>{count.toLocaleString()}</span>
            <span className="text-xs text-text-muted capitalize">
              {type}s{globalFiles ? ` (${globalFiles.toLocaleString()} files)` : globalChunks && globalChunks !== count ? ` (${globalChunks.toLocaleString()} chunks)` : ''}
            </span>
          </div>
        );
      })}
      {stats?.vectors && stats.vectors.length > 0 && (
        <>
          <div className="h-px bg-border my-1" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wide text-text-muted">Embedding Engines</span>
            <span className="text-[9px] font-mono text-text-muted">LanceDB</span>
          </div>
          {stats.vectors.map(v => {
            const loaded = globes.find(g => g.key === v.key);
            const gi = loaded ? globes.indexOf(loaded) : -1;
            const globeColor = `#${(GLOBE_COLORS[v.key] || 0x6a5acd).toString(16).padStart(6, '0')}`;
            const isLoading = loadingModel === v.key;
            return (
              <button
                key={v.key}
                onClick={() => loaded ? flyToGlobe(gi) : v.enabled && addGlobe(v.key, v.model)}
                disabled={!v.enabled || isLoading}
                className={`flex flex-col gap-0.5 p-2 rounded-lg border text-left transition-all duration-150 ${
                  loaded
                    ? 'border-accent/40 bg-accent/5 hover:border-accent cursor-pointer'
                    : v.enabled
                      ? 'border-border bg-white/[0.02] hover:border-border-hover cursor-pointer'
                      : 'border-border-subtle opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: loaded ? globeColor : 'rgba(255,255,255,0.2)' }} />
                    <span className="text-sm font-semibold text-text-primary">{v.key}</span>
                  </div>
                  <span className={`text-[9px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded ${
                    loaded ? 'bg-accent/20 text-accent' : isLoading ? 'bg-warning/20 text-warning' : v.enabled ? 'bg-success/20 text-success' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {loaded ? 'Fly to' : isLoading ? 'Loading...' : v.enabled ? `+ Add` : 'Offline'}
                  </span>
                </div>
                <div className="flex items-center justify-between ml-[18px]">
                  <span className="text-xs text-text-muted font-mono">{v.model}</span>
                  <span className="text-[9px] text-text-muted tabular-nums">{v.count.toLocaleString()}</span>
                </div>
              </button>
            );
          })}
        </>
      )}
      {totalOracles > 0 && (
        <>
          <div className="h-px bg-border my-1" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wide text-text-muted">Oracle Universe</span>
            {selectedProject && (
              <button
                onClick={() => setSelectedProject(null)}
                className="text-[9px] font-mono text-accent cursor-pointer hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xl font-bold text-accent tabular-nums">{totalOracles}</span>
            <span className="text-xs text-text-muted">
              {selectedProject ? `Filtering: ${selectedProject.split('/').pop()}` : 'Repos Indexed'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 flex-1 overflow-y-auto">
            {oracleProjects.map(p => {
              const name = p.project.split('/').pop() || p.project;
              const org = p.project.split('/').slice(-2, -1)[0] || '';
              const age = Date.now() - p.last_indexed;
              const ageLabel = age < 3600_000 ? '<1h' : age < 86400_000 ? `${Math.floor(age / 3600_000)}h` : `${Math.floor(age / 86400_000)}d`;
              const isSelected = selectedProject === p.project;
              return (
                <button
                  key={p.project}
                  onClick={() => setSelectedProject(isSelected ? null : p.project)}
                  className={`flex items-center justify-between py-1 px-1.5 gap-2 rounded-md cursor-pointer text-left transition-all duration-150 border-none ${
                    isSelected ? 'bg-accent/15' : 'bg-transparent hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex flex-col min-w-0">
                    <span className={`text-xs truncate ${isSelected ? 'text-accent font-semibold' : 'text-text-primary'}`} title={p.project}>{name}</span>
                    <span className="text-[9px] text-text-muted truncate">{org}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`text-[9px] tabular-nums ${isSelected ? 'text-accent' : 'text-text-muted'}`}>{p.docs}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${age < 86400_000 ? 'bg-success' : age < 604800_000 ? 'bg-warning' : 'bg-text-muted'}`} title={ageLabel + ' ago'} />
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
      {matchCount > 0 && (
        <>
          <div className="h-px bg-border my-1" />
          <div className="flex flex-col gap-0.5">
            <span className="text-xl font-bold tabular-nums" style={{ color: '#4ade80' }}>{matchCount}</span>
            <span className="text-xs text-text-muted capitalize">Search Matches</span>
          </div>
        </>
      )}
    </div>
    <div className="text-[11px] text-text-muted mt-6 leading-relaxed">
      Drag to orbit. Scroll to zoom. Click globe in sidebar to fly.
    </div>
  </div>
  );
}
