// views: the four Memory views (Map, Planets, Map 3D, Graph 3D) are pages, not routes. Core keeps their data API
// (viz-data: /api/map, /api/map3d, /api/graph), so this plugin has no handler of its own. The loader needs an entry.
export default () => ({ ok: true });
