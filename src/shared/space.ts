/**
 * The chosen space (#3110): "all", "self" or "hub:<name>". Studio keeps it in localStorage under this key (shared-ui
 * `space.ts`), which `@arra/ui` does not lend, so the views read the same key. Search and stats pass it as `?space=`.
 */
const KEY = 'arra-space';

export function getSpace(): string {
  try { return localStorage.getItem(KEY) || 'all'; } catch { return 'all'; }
}
