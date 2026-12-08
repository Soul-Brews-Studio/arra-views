# PHASE-B: take the four views out of core (after wave 0)

Phase A built this plugin and left core untouched (arra-oracle-v3 #3144). Phase B removes the views from core and migrates saved state.
Do it only when wave 0 is merged (#3132, #3133, #3134, #3135: all in at `43983c53`) and `arra-views` is published and in the index.
Line numbers are arra-oracle-v3 at `43983c53` (branch `feat/split-views-3144`); re-check each with `rg` before editing.
Gates: `bunx tsc --noEmit`, `cd frontend && bun run build && bun test src/plugins shared-ui`, `bun test --isolate tests/build/ tests/http/vector/ tests/http/plugins/ tests/unit/catalog/ tests/http/menu/ tests/unit/menu/ tests/unit/db/ tests/tools/`.

## What phase A decided (Nat away: the lead's reversible choices)

- **One plugin named `views`, four pages.** Not four repos: the installer clones one repo into one folder and reads one manifest name (`src/catalog/install.ts:3,9-10`). The cost is the id migration below.
- **Map is ported, not retired.** It is hidden in the live menu and Memory > Time replaced it, but keeping it costs 31 kB. Retiring later is one entry and one page. If it is retired instead: drop `map.page.*`, the `/map?view=map` page and the `Map` menu row, and give the row in `docs/RETIRED.md` its own line.
- **`viz-data` stays in core** (`/api/map`, `/api/map3d`, `/api/graph`, builtin.ts:40-41, required), with its cache, worker lane and the pre-warm at `server.ts:199`. `Memory.tsx`, `views.ts`, `PluginScene`, `plugins/host` stay: they are the `/map?view=` shell time-travel and brain-view use.
- **Page types.** Map and Planets are prebuilt React bundles (type B), `map3d.mjs` and `graph3d.mjs` scene modules (type A). Measured (`just build`): `map.page.mjs` 31.4 kB (gzip 11.3), `planets.page.mjs` 54.9 kB (20.6), `map.page.css` 14.4 kB, `planets.page.css` 19.5 kB, and one shared chunk `views-three.mjs` 530.0 kB (136 gz: three.js with `EffectComposer`, `RenderPass`, `UnrealBloomPass`). Each page alone with its own three is 553 and 577 kB. **The host lends no `three`**: a lent `three` (and `three/examples/jsm/postprocessing/*`) in `host-modules.ts` would cut the chunk. That is an SDK 0.3 change, not made here. Without it the user pays 530 kB once the first time a React view opens, as the Studio build did.
- **Settings keys change, defaults and ranges do not.** `map3d` and `graph3d` both had `spin`, and a plugin has one flat config object, so the keys are `map3dSpread/Limit/Spin` and `graph3dRadius/Spin` (defaults 8, 5000, 0.0008 and 5, 0.0015; held equal to core's by `tests/manifest.test.ts`). Per-view switches are `mapEnabled`, `planetsEnabled`, `map3dEnabled`, `graph3dEnabled`.
- **Scene modules differ from core's by three things**: the fetch goes through `ctx.api` (the old bare `fetch('/api/...')` ignored `?host=`: the issue asked for it), the option names above, and one `host.title({title})` call (see "Title row" below). `tests/scenes.test.ts` mounts core's file and this one on the same documents and compares positions and colours number for number.
- **Menu paths are unchanged**, so a saved id only swaps its plugin name: `map:/map` becomes `views:/map`, and so on.
- **`knowledge-map-3d` is patched in core** (`patches/...4dfd12d.patch`, 849 lines). Without it Planets opens zoomed in on a nebula (found in the browser proof). The plugin carries the same patch; `tests/planets-patch.test.ts` holds it equal to core's.

## Coordination with arra-canvas (#3137, read its PHASE-B.md)

Both PHASE-B files name the same four ids (`map`, `planets`, `map3d`, `graph3d`). Decision, option (a) of the canvas file: **the four stay as registry rows and as links; nothing is dropped from `packages/canvas-plugins`.**
- [ ] Merge this phase B **before or with** canvas's: `canvas.mjs` shows `graph3d` and `map3d` pills that point at `/map?view=graph3d` and `/map?view=map3d`, which this plugin serves.
- [ ] `frontend/src/pages/Canvas.tsx:6`: drop `map3d` and `graph3d` from `PLUGINS` and `PluginName`, line 67 loads `/plugins/${name}.mjs`. Same PR as deleting `frontend/public/plugins/{map3d,graph3d}.mjs`, or `/canvas?plugin=map3d` breaks. The canvas plugin's own page handles those two ids (an error line with the link).
- [ ] `packages/canvas-plugins/src/index.ts:6,7,69,72,76,77` and `src/workers/canvas/render.ts:109,110,130`: no change. `tests/golden` in arra-canvas stays valid (it records the registry, which does not change).
- [ ] Scene list lives in three places (canvas file, same names): `packages/canvas-plugins`, `Canvas.tsx:6`, `cv-registry.ts`. Only `Canvas.tsx:6` changes here.

## Checklist (arra-oracle-v3)

### Install and prove (before deleting anything)
- [ ] Publish `Soul-Brews-Studio/arra-views`; add the index entry; `maw plugin install Soul-Brews-Studio/arra-views`.
- [ ] Record golden JSON of the three data endpoints on a seeded spare-port server and keep the files: `curl -sL 'localhost:<port>/api/map3d?limit=200'`, `/api/graph?limit=50`, `/api/map`. Seed with `ARRA_CORE=<checkout> bun scripts/proof/seed.ts <dir>` of this repo. Re-record after the removal and `diff`: they must be byte for byte equal (nothing under `src/routes/vector/map*.ts`, `src/routes/files/graph.ts`, `src/db/map3d-*.ts` changes).
- [ ] With the plugin installed and core unchanged, `/map?view=<id>` is still core's (`Memory.tsx:36-45` answers built-in ids first), so phase A proved the plugin at `/views-proof/<id>`. Real URLs are checked after the Memory change below.

### Memory shell (`frontend/src/pages/Memory.tsx`, `views.ts`)
- [ ] `Memory.tsx:3-4` drop the `Map` and `Planets` imports; `:27-38` delete `VIEWS`, `ViewId`, `isViewId`; `:45,47` drop the `!isViewId(raw)` guards (every `?view=` goes to `pluginView`); `:61-70` and `:76-84` delete the built-in branch and the `Map`/`Planets`/`PluginScene` renders; `:15-23` and `views.ts:2-4` reword the comments.
- [ ] **No `?view=`**: `pluginView(catalog, null)` returns nothing today (`views.ts:17`). New rule: the first view on, in menu order, among the enabled plugins' page chains on `/map?view=*`. With zero views installed show the "no view installed" card that links `/plugins/available`, not a hard-coded `'map'` (the empty page of risk 2 in the issue). Test: catalog with no views, with only time-travel, with `views` whose `mapEnabled` is false (Time wins, then Planets).
- [ ] **Per-view switch**: a view is off when its plugin is off, or when the plugin's config has `<id>Enabled === false`. Show `PluginOff` (`PluginGate.tsx`) with the sentence "turn it on in the views settings". Convention, one line in `views.ts`: `options[`${id}Enabled`] === false`.
- [ ] **Title row**: the `added` branch titles a scene with `plugin.menu?.[0]?.label` (`Memory.tsx:56`), which is "Map" for all four views. Pick the menu entry whose path is `/map?view=<id>`. The two scene modules call `host.title` as well, so a `/canvas` mount of them works. Core drew no title row for map3d and graph3d; Brain and Time have one, so the row is accepted (a visible change: one line, say so in the PR).
- [ ] React views at `/map?view=`: `Memory.tsx:52` wraps a bundle in `SCENE_HEIGHT w-full overflow-auto`; the bundles' roots are the same height (`.views-scene-h`), so nothing scrolls. Verified in phase A on a bundle at its own path only; check the real URL here at three sizes with `ego-browser`.
- [ ] `/planets`: the plugin declares a page at `/planets`; `plugins/pages.tsx:8` (import) and `:34` (`PLUGIN_PAGES` row) go, and the generic `*` route serves it. `App.tsx:133-135` (`/map`, `GraphRedirect` for `/graph` and `/graph3d`) stay.

### Removals
- [ ] `src/catalog/builtin.ts:42-62`: the four entries (both `config:` blocks at `:51-55`, `:59-62`); `:11` `VIEW_HOOKS`; reword `:6-7` and `:40` ("for the four map views").
- [ ] `src/menu/frontend.ts:8` (`/planets`): `tests/build/list-pages.test.ts` fails while a static path has no page. `:9` (`/map`) stays: the shell route stays. `menu_items` id 13 (`/map`) stays.
- [ ] `frontend/shared-ui/src/sections.ts:39-42` the four Memory tabs of the baked default nav; `tests/build/studio-nav-default.test.ts` requires it equal `DEFAULT_NAV`. `shared-ui/src/baked-menu.ts:45` and `AppHeader.tsx:29,48-49` are legacy fallbacks: leave.
- [ ] Studio (delete; lines): `pages/Map.tsx` 1,427; `pages/Planets.tsx` 76; `components/planets/` 429 (6 files); `hooks/usePlanetsData.ts` 115, `usePlanetsSearch.ts` 56; `lib/planets/` 440 (6 files) and its `__tests__` 411 (5 files: moved to this repo's `tests/planets/`); `public/plugins/map3d.mjs` 105, `graph3d.mjs` 146. 2,794 lines of Studio plus the moved tests.
- [ ] `tests/build/file-size.test.ts:43` the `Map.tsx: 1427` allowlist row. (`Graph.tsx` and `Graph3D.tsx` and their rows are already gone: `docs/RETIRED.md:16`; the issue's core-prep item is done.)
- [ ] Helpers only these used (rg each symbol before deleting): `api/oracle.ts:206-231` `MapDocument`, `getMap`, `getMap3d`; `api/oracle.ts:219` the `getOracles` re-export and all of `api/oracles.ts` (33); `lib/type-colors.ts` `TYPE_COLORS` export (`getTypeColor` stays: `Badge.tsx`, `Card.tsx`); CSS `.proximity-label` (`index.css:135`), `.animate-search-pulse` and `@keyframes search-pulse` (`:151`), `.hud-slider` (`:156-174`, no user at all). `getStats`, `search`, `lib/cache` stay.
- [ ] Dependencies: `frontend/package.json:26` `knowledge-map-3d`; root `package.json:157-159` `patchedDependencies`; `patches/knowledge-map-3d@...patch`; `bun.lock:50,108,1377` (regenerate, do not hand-edit). `three` and `@types/three` stay (`Canvas.tsx:3`, `PluginScene.tsx:2`); nothing imports `three/examples/jsm` after `Map.tsx`.
- [ ] Words only: `src/tools/plugins.ts:46,69` (example names `map3d`, `planets`: pick another plugin), `src/tools/menu.ts:50`, `src/catalog/extends.ts:2`, `src/catalog/types.ts:65`, `src/middleware/spa.ts:105-106` comment (the serving code at `:102-109` stays: cube, galaxy, solar, torus and wave still ship `.mjs` until canvas moves).
- [ ] `src/catalog/moved.ts:12` `MOVED`: nothing to add, no route or tool moves. A request to `oracle_plugin_set {name:"planets"}` now answers "no plugin named": acceptable, say so in the PR.
- [ ] `extends: "map3d"` / `"graph3d"`: `resolve.ts:36` counts `extends` as a need, so an installed child of a removed builtin turns off. Add a two-entry alias table where `extends` is resolved (`map3d` and `graph3d` mean `views`, matched on the child's page path, which `alterBase` already does per path). None is installed on this machine (rg over `~/.arra/plugins` and `~/.maw/plugins`). A child that overrides `spread`/`limit`/`radius`/`spin` must rename its key: say so in the PR, no code.

## The id migration (written here, not run)

`src/catalog/migrate-views.ts` (new, about 80 lines): a **pure** `migrateViews(state, nav)` returning `{ state, nav, changed }`, and a thin wrapper that does `getSetting`/`setSetting` (`src/db/index.ts:149,154`) and is called from `wireCatalog` (`src/catalog/boot.ts:12-17`, called first at `server.ts:160`; the DB is open there). Tests and `createApp()` skip `wireCatalog`, so the pure half is the tested one. No marker is needed: it is idempotent, because it acts only while an old key or old id exists.

`plugin_state` (settings row, `{ name: { enabled?, config? } }`):
- Old keys `map`, `planets`, `map3d`, `graph3d` are removed and folded into the `views` entry, which is created if absent. An existing `views` value always wins (a user who installed `views` first keeps their settings).
- A view with `enabled: false` becomes `views.config.<id>Enabled = false`. `enabled: true` adds nothing (the default). The `views` entry gets `enabled: false` only when all four old keys had it.
- Config keys are renamed: `map3d.{spread,limit,spin}` to `map3dSpread/Limit/Spin`, `graph3d.{radius,spin}` to `graph3dRadius/Spin`. Unknown keys are dropped into the backup, not the new entry.
- Only `config` is touched, never `enabled` of an existing `views`: `install.ts:76` sets `enabled` on install and `:90` forgets the choice on uninstall, so a migrated config survives neither an uninstall nor is overwritten by an install.

`studio_nav` (`{ v: 2, sections: [{ key, label, tabs: [{ id, label?, path?, also? }] }], hidden: [id] }`; `NAV_SETTING` at `src/menu/nav-store.ts:15`; ids built at `nav-build.ts:46`, unknown non-`custom:` ids are silently dropped at `:115-118`, which is why this must run):
- Rewrite every `tab.id` and every `hidden` entry: `map:/map` to `views:/map`; `planets:/map?view=planets` to `views:/map?view=planets`; `map3d:/map?view=map3d` to `views:/map?view=map3d`; `graph3d:/map?view=graph3d` to `views:/map?view=graph3d`. Keep `label`, `path`, `also`; keep order; drop a duplicate id after the first.
- One plugin shows all four tabs, so for each view the old state had off, add its new id to `hidden` (a tab the layout does not know would otherwise appear marked `new`).
- `custom:` tabs and every other id are untouched.

**Backup, so nothing is deleted**: the first run writes settings row `views_migration_backup` = `{ at, plugin_state: {the four old entries}, studio_nav_ids: [old ids seen] }` and never overwrites it. Rolling core back needs the old keys: restore from it by hand.

Worked example, the live row (`~/.arra-oracle-v2/oracle.db`, read-only on 2026-12-08): `plugin_state` `map` on, `planets` on, `map3d` off, `graph3d` off; `studio_nav` `hidden: ['map:/map']`, Memory tabs `time-travel:/map?view=time`, `brain-view:/map?view=brain`, `brain-wasm:/map?view=brain-wasm`, `canvas:/canvas`, `memory-tiers`, `knowledge:/learn`, `oracle-dig`, `planets:/map?view=planets`.
- Result `plugin_state`: `{ views: { config: { map3dEnabled: false, graph3dEnabled: false } } }` and no old keys.
- Result `studio_nav`: the `planets` tab id becomes `views:/map?view=planets` in place; `hidden: ['views:/map', 'views:/map?view=map3d', 'views:/map?view=graph3d']`. Header: Time, Brain, Brain WASM, Canvas, Tiers, Learn, Dig, Planets: exactly today's.

### Test plan for the migration (`tests/unit/catalog/migrate-views.test.ts`, and a boot test)
1. The live-shaped input above gives the exact output above.
2. Run twice: the second `changed` is false and the output is equal (idempotent).
3. Nothing to migrate (no old keys, no old ids): `changed` false, no write, no backup row.
4. An existing `views` entry with `config.map3dSpread = 12`: kept; old `map3d.config.spread = 6` goes to the backup only.
5. All four off: `views.enabled = false`; all four ids hidden.
6. A nav with a custom tab, a duplicate old id and a tab renamed by the user: label kept, duplicate dropped, custom untouched.
7. `plugin_state` that is not an object, or a nav that fails `asLayout`: left as is, no throw (boot must not stop).
8. Boot wrapper: writes both rows and the backup once; a second boot writes nothing (spy on `setSetting`).
9. Mutation checks: break each rename and each hidden rule once and see a test go red.
10. On a copy of the live DB (`sqlite3 -readonly <live> ".backup <copy>"`, never the live file): run the migration on the copy, start a spare-port server on it, and check `GET /api/menu/nav` and the header.

## Tests to change

Counts and facts about core (must change): `tests/http/plugins/catalog-list.test.ts:69-75` ("one data plugin, four views" becomes `viz-data`); `catalog-set.test.ts:76-93` and `tests/unit/catalog/resolve.test.ts:57-60` and `tests/tools/plugins-tool.test.ts:33-37,44-46,64-66` (they use `spread`/`radius` of the two builtins that had settings: use an installed fixture with `configSchema`); `tests/http/plugins/ui-file.test.ts:22-24,44-46,81-82` (real `map3d` as an `extends` base: use a fixture base); `frontend/shared-ui/src/__tests__/sections.test.ts:20-40` (`section('/map')` finds nothing once the default Memory tabs go); `tests/build/studio-nav-default.test.ts`; `tests/build/file-size.test.ts:43`. Count: builtins drop from 20 to 16, `plugins-tool.test.ts:32` asserts `> 15`: still passes by one.
Samples only (swap the name for another plugin such as `canvas`): `catalog-list.test.ts:66`, `catalog-set.test.ts:41-50`, `catalog-provides.test.ts:36`, `install-uninstall.test.ts:25,75-77,89`, `available-hides-installed.test.ts:14`, `unit/catalog/resolve.test.ts:22-25`, `unit/menu/nav-layout.test.ts:12,37,59`, `unit/catalog/nav-build.test.ts:43,47-48`, `tools/plugins-tool.test.ts:40,50-53,76`, `frontend/src/plugins/__tests__/views.test.ts:15`, `host.test.ts:43-44` (the `map3d` dataset name in `DATASETS` there is a fact and stays). `tests/unit/catalog/extends.test.ts:13-72` defines its own `map3d` base: no change. Unaffected: canvas registry tests, the data-API tests (`tests/http/vector/map3d-*`, `tests/unit/db/map3d-body`, `route-clusters-mounted:59`, `knowledge:132-140`), `menu-reorg`, `plugin-ls-provides`.
Add: a frontend test for the `Memory` rules (no `?view=`, zero views, per-view off, title from the matching menu entry), and the migration tests above.

## Docs
- [ ] `docs/design/everything-is-a-plugin.md:18-19,25,30,39,49-53,67-78,96,101,113,141-142,151,153-155` (`:151` says 7 sections and 40 tabs: 36 after); `docs/design/studio-menu-levels.md:9,29-34,85`; `docs/UNIFIED-PLUGIN.md:85-92` (`extends: "map3d"` becomes `"views"`); `docs/MENU-AUTOLOAD.md:29`; `docs/HOOK-MENU-PACKAGE.md:21`. `docs/design/plugin-sdk.md:133` names the `map3d` dataset, which stays. Add to its "Next": lend `three` (and the postprocessing modules) to bundles.
- [ ] `docs/RETIRED.md` row (table header `| when | what | stopped | record (restore with) | succeeded by | why |`), written in the removal PR:

```
| <date> | the Map, Planets, Map 3D and Graph 3D views: `frontend/src/pages/{Map,Planets}.tsx`, `components/planets/`, `hooks/usePlanets*.ts`, `lib/planets/`, `public/plugins/{map3d,graph3d}.mjs`, the `map`, `planets`, `map3d`, `graph3d` catalog entries, the `knowledge-map-3d` dependency and its patch | stopped: the views are served by the installed plugin `views` (plugin_state and studio_nav ids migrated by `src/catalog/migrate-views.ts`) | `git show <last-commit-with-views>:<path>` per file; settings row `views_migration_backup` holds the old plugin_state entries and nav ids | `Soul-Brews-Studio/arra-views` (same URLs; the data API `viz-data` stays in core) | one owner for the Memory views; core keeps the `/map?view=` shell and the data |
```

## Verify on a live server (spare port, never :47790)
- [ ] `just proof` here, or the same on the migrated copy of the DB; open Time, Brain, Planets, Map, Map 3D, Graph 3D at `/map?view=...` and `/planets`; every tab opens, none is broken; `ego-browser` screenshots at three widths.
- [ ] With `views` removed: `/map` shows the first remaining view (Time) and no tab is broken; with only `time-travel` installed, same.
- [ ] Map 3D and Graph 3D stay off after migration (`map3dEnabled`, `graph3dEnabled` false); Planets on.
- [ ] `/canvas?plugin=map3d` and `?plugin=graph3d` answer (canvas plugin's link, or the page) in the same PR as the `.mjs` deletion.
- [ ] Core drops 2,794 Studio lines, the planets tests (411), about 21 catalog lines, the `knowledge-map-3d` patch (849) and the dependency.

## Risks
- **Saved state is the whole risk.** A wrong id map orphans `plugin_state` and `studio_nav` of every existing install: the backup row and the tests above are the guard.
- **Pre-warm still runs** (`server.ts:199`) with no view installed: a full scan at boot for nothing. Make it lazy in a follow-up (the first `/api/map3d` call), not here.
- **The `views` hook is shared**: `nodeColor` is declared once for the plugin, so a child that extends `views` and fills it colours Map 3D (documents) and Graph 3D (nodes) alike, where `extends: "map3d"` meant only Map 3D. A child names the page path it wraps (`alterBase`), so it can wrap one view only.
- **Two copies of three** in a page that mounts a React view then a scene view (the Studio's and the bundle's chunk): memory, not behaviour.
- **IndexedDB cache lost**: core's `getMap3d` kept the 52 MB answer for an hour in IndexedDB; the views use `host.data` (memory, 60 s), and Planets keeps its own built-scene cache for the tab (`usePlanetsData.ts`, moved unchanged). A second visit after a minute fetches again.
- **`arra-space` localStorage key** is read directly (`src/shared/space.ts`): `@arra/ui` does not lend `getSpace`. If the key changes, `tests/api.test.ts` against core fails.
