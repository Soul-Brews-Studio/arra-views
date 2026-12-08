/**
 * The Map's camera and pointer state, and what the React side tells the scene (search matches, visible types, projec
 * filter). Core kept these as a dozen useRefs in the component; they are one object each so the scene module and the
 * buttons share them. The camera state outlives a scene rebuild (render mode, new globe), as the refs did.
 */
import * as THREE from 'three';

export interface Spring { x: number; v: number }

export interface Cam {
  angleX: Spring;
  angleY: Spring;
  dist: Spring;
  targetAngleX: number;
  targetAngleY: number;
  targetDist: number;
  /** Where the camera looks now, and where it is flying to. */
  target: THREE.Vector3;
  targetCenter: THREE.Vector3;
  dragging: boolean;
  dragStart: { x: number; y: number };
  mouseNDC: THREE.Vector2;
}

export function createCam(): Cam {
  return {
    angleX: { x: 0, v: 0 },
    angleY: { x: 0.3, v: 0 },
    dist: { x: 28, v: 0 },
    targetAngleX: 0,
    targetAngleY: 0.3,
    targetDist: 28,
    target: new THREE.Vector3(0, 0, 0),
    targetCenter: new THREE.Vector3(0, 0, 0),
    dragging: false,
    dragStart: { x: 0, y: 0 },
    mouseNDC: new THREE.Vector2(10, 10),
  };
}

/** Read by the scene on every rebuild and hover pass; written by the component's effects. */
export interface Live {
  matchIds: Set<string>;
  visibleTypes: Set<string>;
  selectedProject: string | null;
}

export function createLive(): Live {
  return { matchIds: new Set(), visibleTypes: new Set(['principle', 'learning', 'retro']), selectedProject: null };
}
