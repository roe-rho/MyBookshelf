import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { findMain } from '../js/source.js'; import { combine, results } from '../js/harness.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const harness = fs.readFileSync(path.join(root, 'engine/Harness.java'), 'utf8');
export const withTests = (src, tests) => combine(src, harness, tests);
/** jobs: {name: {src, main?, stdin?}} → {name: {status, info, out}} on the locally installed JDK */
export async function jvm(jobs, tag = 'jobs') {
  const w = path.join(root, '.work', tag); fs.rmSync(w, { recursive: true, force: true }); const N = 4, at = {};
  Object.entries(jobs).forEach(([n, j], i) => { const d = at[n] = path.join(w, 'p' + i % N, n); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'Main.java'), j.src); fs.writeFileSync(path.join(d, 'main.txt'), j.main || findMain(j.src) || 'Main'); if (j.stdin) fs.writeFileSync(path.join(d, 'in.txt'), j.stdin); });
  await Promise.all(fs.readdirSync(w).map((p) => new Promise((ok, bad) => { let e = ''; const c = spawn('java', ['-Duser.language=en', '-Duser.language.format=en', '-Dfile.encoding=UTF-8', path.join(root, 'tools/Jvm.java'), path.join(w, p)]); c.stderr.on('data', (x) => { e += x; }); c.on('close', (s) => s ? bad(new Error(e)) : ok()); })));
  const res = {};
  for (const n of Object.keys(jobs)) { const d = at[n], [status, ...info] = fs.readFileSync(path.join(d, 'result.txt'), 'utf8').split('\n'); res[n] = { status, info: info.join('\n').trim(), out: fs.existsSync(path.join(d, 'out.txt')) ? fs.readFileSync(path.join(d, 'out.txt'), 'utf8').replace(/\r\n/g, '\n') : '' }; }
  return res;
}
export { results };
