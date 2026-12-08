/**
 * Memory > Map: one wireframe globe per embedding engine with every document as a dot, bloom, search highlight, type
 * and project filters, and a point-cloud mode for large corpora. The page core carried as frontend/src/pages/Map.tsx,
 * now a plugin bundle: the same scene (scene.ts and its siblings), data through the host (shared/api.ts).
 */
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useNavTo } from '@arra/ui';
import { createApi } from '../shared/api';
import type { PageProps } from '../shared/host';
import { createCam, createLive, type Cam, type Live } from './cam';
import type { RenderMode } from './constants';
import { MapControls } from './MapControls';
import { MapPanel } from './MapPanel';
import { mountMapScene, type MapScene } from './scene';
import { useMapData } from './useMapData';

export function MapPage({ host }: PageProps) {
  const navigate = useNavTo();
  const api = useMemo(() => createApi(host), [host]);
  const containerRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<MapScene | null>(null);
  const camRef = useRef<Cam | null>(null);
  const liveRef = useRef<Live | null>(null);
  camRef.current ??= createCam();
  liveRef.current ??= createLive();
  const cam = camRef.current;
  const live = liveRef.current;

  const { globes, stats, loading, error, oracleProjects, totalOracles, loadingModel, addGlobe } = useMapData(api, cam);
  const [searchQuery, setSearchQuery] = useState('');
  const [matchIds, setMatchIds] = useState<Set<string>>(new Set());
  const [searching, setSearching] = useState(false);
  const [visibleTypes, setVisibleTypes] = useState<Set<string>>(new Set(['principle', 'learning', 'retro']));
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  // --- Render mode: sphere instances vs point cloud -------------------------
  // Spheres are an InstancedMesh over a 10x10 SphereGeometry (~80 triangles per doc, so 35k docs is ~2.8M triangles a
  // frame); the point cloud draws 1 vertex per doc (~80x less GPU work) with a soft round mask in the fragment shader.
  // Above the threshold we pick points automatically; the user can pin either mode and that choice wins and persists.
  const AUTO_POINTS_THRESHOLD = 20000;
  const [modeOverride, setModeOverride] = useState<RenderMode | null>(() => {
    const v = localStorage.getItem('map:renderMode');
    return v === 'points' || v === 'spheres' ? v : null;
  });
  const totalDocs = globes.reduce((sum, g) => sum + g.documents.length, 0);
  const autoMode: RenderMode = totalDocs > AUTO_POINTS_THRESHOLD ? 'points' : 'spheres';
  const renderMode: RenderMode = modeOverride ?? autoMode;
  const toggleRenderMode = () => {
    const next: RenderMode = renderMode === 'points' ? 'spheres' : 'points';
    // Pinning back to whatever auto would have chosen clears the override, so the map follows the doc count again.
    if (next === autoMode) {
      localStorage.removeItem('map:renderMode');
      setModeOverride(null);
    } else {
      localStorage.setItem('map:renderMode', next);
      setModeOverride(next);
    }
  };

  // Search, type and project state reach the scene through `live`; any change rebuilds the static instance buffers
  // once (not per frame, and not on hover: the GPU magnify glow already highlights the dot under the cursor).
  useEffect(() => {
    live.matchIds = matchIds;
    live.visibleTypes = visibleTypes;
    live.selectedProject = selectedProject;
    sceneRef.current?.rebuild();
  }, [live, matchIds, visibleTypes, selectedProject]);

  // Three.js scene setup — multi-globe. renderMode is a dependency: switching sphere <-> point cloud swaps the scene
  // objects and their materials, so the whole scene is rebuilt (user-initiated and rare).
  useEffect(() => {
    const container = containerRef.current;
    if (!container || globes.length === 0) return;
    const scene = mountMapScene({ container, labelsContainer: labelsRef.current, globes, renderMode, cam, live, navigate });
    sceneRef.current = scene;
    return () => scene.dispose();
  }, [globes, navigate, renderMode, cam, live]);

  async function handleSearch(e: FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setMatchIds(new Set());
      return;
    }
    setSearching(true);
    try {
      const data = await api.search(searchQuery, 'all', 50, 'hybrid');
      setMatchIds(new Set(data.results.map(r => r.id)));
    } finally {
      setSearching(false);
    }
  }

  // Fly to a specific globe
  function flyToGlobe(index: number) {
    if (index < globes.length) {
      const center = globes[index].center;
      cam.targetCenter.set(center.x, center.y, center.z);
      cam.targetDist = 18;
    }
  }

  // Type counts across all globes
  const typeCounts = globes.reduce((acc, g) => {
    g.documents.forEach(d => { acc[d.type] = (acc[d.type] || 0) + 1; });
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center views-scene-h gap-3">
        <div className="text-lg text-text-primary">Loading knowledge map...</div>
        <div className="text-[13px] text-text-muted">Fetching embeddings from all engines...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center views-scene-h gap-3">
        <div className="text-base text-[#ef4444]">Failed to load map: {error}</div>
      </div>
    );
  }

  return (
    <div className="flex views-scene-h overflow-hidden">
      <div className="flex-1 relative overflow-hidden">
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" style={{ background: '#05050a' }} />
        <div ref={labelsRef} className="absolute inset-0 pointer-events-none z-[5] overflow-hidden" />
        <MapControls
          cam={cam} live={live} globes={globes} nodes={() => sceneRef.current?.nodes ?? []}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery} searching={searching} onSearch={handleSearch}
          onClear={() => { setSearchQuery(''); setMatchIds(new Set()); }}
          visibleTypes={visibleTypes} setVisibleTypes={setVisibleTypes} totalDocs={totalDocs}
          renderMode={renderMode} modeOverride={modeOverride} toggleRenderMode={toggleRenderMode}
        />
      </div>
      <MapPanel
        globes={globes} stats={stats} totalDocs={totalDocs} typeCounts={typeCounts} loadingModel={loadingModel}
        addGlobe={addGlobe} flyToGlobe={flyToGlobe} totalOracles={totalOracles} oracleProjects={oracleProjects}
        selectedProject={selectedProject} setSelectedProject={setSelectedProject} matchCount={matchIds.size}
      />
    </div>
  );
}
