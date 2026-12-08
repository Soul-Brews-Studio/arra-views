import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

export const root = join(import.meta.dir, '..');
export const manifest = JSON.parse(readFileSync(join(root, 'plugin.json'), 'utf8'));
export const read = (rel: string) => readFileSync(join(root, rel), 'utf8');

/**
 * The originals the views were ported from: arra-oracle-v3 at CORE_SHA, the last commit before core dropped them
 * (#3144 phase B). They are read from git, so the port tests keep holding after the removal; a checkout at that commit
 * works too. ARRA_CORE=<any arra-oracle-v3 worktree> (default: the sibling folder); the tests skip without one.
 */
export const core = process.env.ARRA_CORE ?? join(root, '../arra-oracle-v3');
export const CORE_SHA = 'afa7a08c6b3a32a402fdac1c301ccba0cf29069b';

function git(...args: string[]): string | null {
  try { return execFileSync('git', ['-C', core, ...args], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; }
}
/** A file of core at CORE_SHA; a checkout that still has it is the fallback when git cannot answer. */
export function coreText(rel: string): string {
  const text = git('show', `${CORE_SHA}:${rel}`);
  if (text !== null) return text;
  return readFileSync(join(core, rel), 'utf8');
}
/** The file names of a core folder at CORE_SHA. */
export const coreList = (dir: string): string[] => (git('ls-tree', '--name-only', CORE_SHA, `${dir}/`) ?? '').split('\n').filter(Boolean).map((n) => n.slice(dir.length + 1));
export const hasCore = (() => { try { return coreText('frontend/src/pages/Map.tsx').length > 0 && coreText('src/catalog/builtin.ts').length > 0; } catch { return false; } })();
/** A path to a core file at CORE_SHA that can be imported (written once to a temp folder; only for files with no imports of their own). */
export function corePath(rel: string): string {
  const dir = join(tmpdir(), `views-core-${CORE_SHA.slice(0, 8)}`);
  const path = join(dir, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, coreText(rel));
  return path;
}
/** A checkout of core as it is now, for the tests of how core reads this plugin (not for the originals). */
export const hasCoreTree = existsSync(join(core, 'src/catalog/installed.ts'));

/** Lines of `text` that carry code: trimmed, not blank, comment, import or export lines. */
export function codeLines(text: string): string[] {
  return text.split('\n').map((l) => l.trim()).filter((l) => l.length > 12 && !/^(\/\/|\*|\/\*|import |export )/.test(l));
}

/** The share of `file`'s code lines that appear, trimmed, in `original` (what a port keeps verbatim). */
export function keptShare(file: string, original: string): { share: number; novel: string[] } {
  const have = new Set(original.split('\n').map((l) => l.trim()));
  const lines = codeLines(file);
  const novel = lines.filter((l) => !have.has(l));
  return { share: 1 - novel.length / lines.length, novel };
}
