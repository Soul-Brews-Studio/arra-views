/** Map's constants and small helpers, moved unchanged from core's pages/Map.tsx. */
import * as THREE from 'three';
import type { MapDocument } from '../shared/types';

export const TYPE_COLORS: Record<string, string> = {
  principle: '#60a5fa',
  learning: '#a78bfa',
  retro: '#fbbf24',
  unknown: '#666666',
};

export const TYPE_COLORS_NUM: Record<string, number> = {
  principle: 0x60a5fa,
  learning: 0xa78bfa,
  retro: 0xfbbf24,
  unknown: 0x666666,
};

// Globe colors — unique tint per engine
export const GLOBE_COLORS: Record<string, number> = {
  'bge-m3': 0x6a5acd,   // slate indigo (original)
  'nomic': 0x2dd4bf,     // teal
  'qwen3': 0xfb923c,     // orange
};

// Positions for globes (first is center/origin, rest spread out)
export const GLOBE_POSITIONS: THREE.Vector3[] = [
  new THREE.Vector3(0, 0, 0),        // center (default)
  new THREE.Vector3(-22, 14, 0),     // top left
  new THREE.Vector3(22, 14, 0),      // top right
  new THREE.Vector3(0, -18, 0),      // bottom center
];

// Damped spring tween
export function cdsTween(state: { x: number; v: number }, target: number, speed: number, dt: number) {
  const n1 = state.v - (state.x - target) * (speed * speed * dt);
  const n2 = 1 + speed * dt;
  const nv = n1 / (n2 * n2);
  return { x: state.x + nv * dt, v: nv };
}

export function xxhash(seed: number, data: number): number {
  let h = ((seed + 374761393) >>> 0);
  h = ((h + (data * 3266489917 >>> 0)) >>> 0);
  h = ((((h << 17) | (h >>> 15)) * 668265263) >>> 0);
  h ^= h >>> 15;
  h = ((h * 2246822519) >>> 0);
  h ^= h >>> 13;
  h = ((h * 3266489917) >>> 0);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function ageScale(createdAt: string | null): number {
  if (!createdAt) return 0.7;
  const ageMs = Date.now() - new Date(createdAt).getTime();
  const ageDays = ageMs / (1000 * 60 * 60 * 24);
  if (ageDays < 7) return 1.3;
  if (ageDays < 30) return 1.0;
  return 0.7;
}

/** How the document cloud is drawn: sphere instances, or a GPU point cloud. */
export type RenderMode = 'spheres' | 'points';

export interface GlobeData {
  key: string;
  model: string;
  count: number;
  documents: MapDocument[];
  center: THREE.Vector3;
}

export function extractTitle(sourceFile: string): string {
  const parts = sourceFile.split('/');
  const filename = parts[parts.length - 1] || sourceFile;
  return filename.replace(/\.md$/, '').replace(/_/g, ' ');
}
