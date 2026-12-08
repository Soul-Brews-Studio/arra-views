# views: the four Memory views (Map, Planets, Map 3D, Graph 3D) as an arra plugin. `just` lists the recipes.
# ARRA_CORE: a checkout of arra-oracle-v3; the tests that compare with core's code run when it exists.
plugins := env_var_or_default("ARRA_PLUGINS", env_var("HOME") + "/.arra/plugins")

default:
    @just --list

# type-check the sources and the tests, parse the two scene modules, check plugin.json is JSON
check:
    bunx tsc --noEmit
    for f in map3d.mjs graph3d.mjs; do node --check "$f" || exit 1; done
    bun -e 'JSON.parse(require("fs").readFileSync("plugin.json","utf8"))' && echo "ok: types, scene modules, plugin.json"

# rebuild map.page.mjs, planets.page.mjs, views-three.mjs and the two stylesheets (commit the result)
build:
    bun scripts/build.ts

# the Map port against core, the manifest, the scenes on real three.js, the data calls, the bundles, hygiene
test:
    bun test --isolate tests/

# a throwaway arra for the browser proof: seed a database, install with proof paths, then start core on a spare port
# (core's `bun src/server.ts` with HOME, ORACLE_DATA_DIR, ORACLE_DB_PATH and ORACLE_PORT pointing at {{proof}}; never :47790)
proof proof="/tmp/views-proof":
    ARRA_CORE="${ARRA_CORE:?set ARRA_CORE to an arra-oracle-v3 checkout}" bun scripts/proof/seed.ts {{proof}}/data
    bun scripts/proof/install.ts {{proof}}/home/.arra/plugins

# copy the files a plugin folder serves into arra's plugin folder (a no-op when this already is that folder)
install:
    #!/usr/bin/env bash
    set -euo pipefail
    dest="{{plugins}}/views"
    if [ "$(cd "$dest" 2>/dev/null && pwd -P)" = "$(pwd -P)" ]; then echo "already installed here: $dest"; exit 0; fi
    mkdir -p "$dest"
    rsync -a --exclude .git --exclude node_modules --exclude tests --exclude scripts --exclude src --exclude patches \
      --exclude package.json --exclude bun.lock --exclude tsconfig.json --exclude justfile --exclude PHASE-B.md ./ "$dest/"
    echo "installed: $dest (arra picks it up without a restart)"

# bump the CalVer version (yy.m.d-alpha.HMM) in plugin.json and package.json; `just calver --check` only prints
calver *ARGS:
    bun scripts/calver.ts {{ARGS}}
