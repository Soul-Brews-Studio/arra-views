# arra-views

The four Memory views of arra Studio as one plugin: **Map** (a globe per embedding engine), **Planets** (documents orbit their project star), **Map 3D** (every document a point) and **Graph 3D** (documents around their first concept). They sit on the `/map?view=` shell and read core's `/api/map`, `/api/map3d` and `/api/graph`.

## Install

```
maw plugin install Soul-Brews-Studio/arra-views
```

Update: `maw plugin update views`

## Quick start

1. Install it (above); arra picks it up without a restart.
2. Open Studio > Memory: the Map, Planets, Map 3D and Graph 3D tabs appear.
3. Settings are on the Plugins page, or `oracle_plugin_set` with the plugin name `views`.

| view | URL | page |
|---|---|---|
| Map | `/map` or `/map?view=map` | React bundle `map.page.mjs` |
| Planets | `/map?view=planets`, `/planets` | React bundle `planets.page.mjs` |
| Map 3D | `/map?view=map3d` | scene module `map3d.mjs` |
| Graph 3D | `/map?view=graph3d` | scene module `graph3d.mjs` |

## Configuration

| key | default | what |
|---|---|---|
| `mapEnabled`, `planetsEnabled`, `map3dEnabled`, `graph3dEnabled` | `true` | show that view |
| `map3dSpread` | `8` (1 to 40) | Map 3D: how far apart the points sit |
| `map3dLimit` | `5000` (100 to 20000) | Map 3D: documents to draw |
| `map3dSpin` | `0.0008` (0 to 0.02) | Map 3D: turn per frame |
| `graph3dRadius` | `5` (1 to 30) | Graph 3D: size of the concept sphere |
| `graph3dSpin` | `0.0015` (0 to 0.02) | Graph 3D: turn per frame |

A plugin that `extends: "views"` can fill `nodeColor(item, earlier)` on the Map 3D and Graph 3D pages (the hook point is `nodeColor`; it wraps the page of the path it names).

## Notes

- The data API is core's (`viz-data`); with it off the views draw a fallback or nothing.
- The two React views are prebuilt ESM bundles (`bun scripts/build.ts`), committed: React, the router and `@arra/ui` come from the Studio, three.js is bundled once into `views-three.mjs` (530 kB, shared by both). Sizes: Map 31 kB, Planets 55 kB (gzip 11 and 21 kB), stylesheets 14 and 20 kB.
- Planets draws with `knowledge-map-3d`, patched exactly as core patches it (`patches/`): without the patch the scene opens zoomed in.
- Core dropped its own copies of these views in #3144 (phase B) and rewrites the saved `plugin_state` and `studio_nav` ids of the four old plugins (`map`, `planets`, `map3d`, `graph3d`) to `views` once, at server start (`src/catalog/migrate-views.ts`; backup row `views_migration_backup`). A child plugin with `"extends": "map3d"` or `"graph3d"` now extends `views`.
- Each view has a switch in the settings (`mapEnabled`, `planetsEnabled`, `map3dEnabled`, `graph3dEnabled`); `/map` opens the first view that is on.

## Development

```
git clone https://github.com/Soul-Brews-Studio/arra-views && cd arra-views
bun install
just check        # types, scene modules, plugin.json
just build        # rebuild the committed bundles
bun test --isolate tests/                       # the repo's own tests
ARRA_CORE=<arra-oracle-v3 checkout> just test   # plus the comparisons with core's code (read from git at the commit the views were ported from)
```

`just proof` seeds a throwaway database and installs the plugin at its real URLs for a browser check on a spare port (see `scripts/proof/`; `--proof-paths` moves the pages to `/views-proof/*` for a core that still has the views built in).

Versioning: CalVer `yy.m.d-alpha.HMM`, `just calver` to bump.
