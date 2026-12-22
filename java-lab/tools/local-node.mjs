import fs from 'node:fs';
import { createLocal } from '../engine/local.js';
const u = (f) => new URL('../engine/' + f, import.meta.url);
const bin = (f) => new Int8Array(fs.readFileSync(u(f)));
export const local = await createLocal({ wasm: new Uint8Array(fs.readFileSync(u('compiler.wasm'))), sdk: bin('compile-classlib-teavm.bin'), lib: bin('runtime-classlib-teavm.bin'), rt: fs.readFileSync(u('RT.java'), 'utf8'), scanner: fs.readFileSync(u('Scanner.java'), 'utf8') });
export async function runLocal(source, mainClass = 'Main', stdin = '') {
  let out = '', err = ''; const t = Date.now();
  const r = await local({ source, mainClass, stdin, onOut: (s, e) => { if (e) err += s; else out += s; } });
  return { ...r, out, err, ms: Date.now() - t };
}
if (process.argv[2] && import.meta.url.endsWith('local-node.mjs') && process.argv[1].endsWith('local-node.mjs')) {
  const r = await runLocal(fs.readFileSync(process.argv[2], 'utf8'), 'Main', process.argv[3] || '');
  console.log(r.out); console.log('##', JSON.stringify({ ...r, out: undefined }));
}
