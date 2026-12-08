/**
 * Seeds a throwaway arra database for a browser proof: `ARRA_CORE=<arra-oracle-v3 checkout> bun scripts/proof/seed.ts
 * <dataDir> [count]`. Documents of the three types over 14 projects and 30 concepts, created over 120 days, written the
 * way core's own tests seed them (oracle_documents + oracle_fts), so /api/map3d, /api/map, /api/graph, /api/oracles and
 * /api/stats have something to draw. Never touches ~/.arra-oracle-v2.
 */
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const core = resolve(process.env.ARRA_CORE ?? join(import.meta.dir, '../../../arra-oracle-v3'));
const dataDir = resolve(process.argv[2] ?? '');
if (!process.argv[2] || dataDir.includes('.arra-oracle-v2')) throw new Error('give a throwaway data dir');
const count = Number(process.argv[3] ?? 1500);
mkdirSync(dataDir, { recursive: true });
process.env.ORACLE_DATA_DIR = dataDir;
process.env.ORACLE_DB_PATH = join(dataDir, 'oracle.db');

const dbMod = await import(join(core, 'src/db/index.ts'));
dbMod.resetDefaultDatabaseForTests(process.env.ORACLE_DB_PATH);

const types = ['principle', 'learning', 'learning', 'retro'];
const projects = Array.from({ length: 14 }, (_, i) => `github.com/proof-org/repo-${String.fromCharCode(97 + i)}`);
const concepts = Array.from({ length: 30 }, (_, i) => `concept-${i}`);
const now = Date.now();
for (let i = 0; i < count; i++) {
  const id = `proof-${i}`;
  const type = types[i % types.length];
  const project = projects[(i * 7) % projects.length];
  const own = [concepts[i % concepts.length], concepts[(i * 3) % concepts.length]];
  const at = now - ((i * 7919) % (120 * 86_400_000));
  dbMod.db.insert(dbMod.oracleDocuments).values({
    id, tenantId: 'default', type, sourceFile: `ψ/memory/${type}s/2026-12-0${(i % 8) + 1}_note-${i}.md`, concepts: JSON.stringify(own),
    createdAt: at, updatedAt: at, indexedAt: now - i * 1000, project,
  }).run();
  dbMod.sqlite.prepare('INSERT INTO oracle_fts (id, content, concepts) VALUES (?, ?, ?)').run(id, `proof document ${i} about ${own.join(' and ')}`, own.join(' '));
}
dbMod.closeDb();
console.log(`seeded ${count} documents into ${process.env.ORACLE_DB_PATH}`);
