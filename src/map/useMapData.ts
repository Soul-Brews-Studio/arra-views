/**
 * Loads what the Map shows: the bge-m3 globe first (map3d, falling back to the 2D map, then to nothing), plus the
 * stats and the oracle list for the sidebar; `addGlobe` loads another embedding engine's globe. Moved from core's
 * pages/Map.tsx with the data calls on `host` (shared/api.ts).
 */
import { useEffect, useState } from 'react';
import * as THREE from 'three';
import type { ViewsApi } from '../shared/api';
import type { OracleProject, Stats } from '../shared/types';
import type { Cam } from './cam';
import { GLOBE_POSITIONS, type GlobeData } from './constants';

export function useMapData(api: ViewsApi, cam: Cam) {
  const [globes, setGlobes] = useState<GlobeData[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [oracleProjects, setOracleProjects] = useState<OracleProject[]>([]);
  const [totalOracles, setTotalOracles] = useState(0);
  const [loadingModel, setLoadingModel] = useState<string | null>(null);

  // Load data — bge-m3 as initial globe
  useEffect(() => {
    Promise.all([
      api.getMap3d('bge-m3').catch(() => api.getMap().then(d => ({ ...d, pca_info: undefined }))).catch(() => ({ documents: [], total: 0 })),
      api.getStats().catch(() => null),
      api.getOracles().catch(() => ({ projects: [], total_projects: 0, identities: [], total_identities: 0 })),
    ]).then(([mapData, statsData, oraclesData]) => {
      setStats(statsData);
      setOracleProjects(oraclesData.projects);
      setTotalOracles(oraclesData.total_projects);
      setGlobes([{
        key: 'bge-m3',
        model: 'BAAI/bge-m3',
        count: mapData.documents.length,
        documents: mapData.documents,
        center: new THREE.Vector3(0, 0, 0),
      }]);
      setLoading(false);
    }).catch(e => {
      setError(e.message);
      setLoading(false);
    });
  }, [api]);

  // Add a new globe for a specific engine
  async function addGlobe(key: string, model: string) {
    if (globes.some(g => g.key === key) || loadingModel) return;
    setLoadingModel(key);
    try {
      const data = await api.getMap3d(key);
      if (data.documents.length === 0) return;
      // Position: use next available slot in triangle
      const idx = globes.length;
      const center = GLOBE_POSITIONS[idx % GLOBE_POSITIONS.length].clone();
      setGlobes(prev => [...prev, { key, model, count: data.documents.length, documents: data.documents, center }]);
      // Zoom out to see all globes
      cam.targetDist = 55;
    } catch (e: unknown) {
      console.error('Failed to load globe:', e);
    } finally {
      setLoadingModel(null);
    }
  }

  return { globes, stats, loading, error, oracleProjects, totalOracles, loadingModel, addGlobe };
}
