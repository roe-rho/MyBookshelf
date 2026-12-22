/* One program per worker. The page terminates it on timeout, cancel or when the program is finished. */
import { createLocal } from './local.js';
const get = async (f, text) => { const r = await fetch(new URL(f, import.meta.url)); if (!r.ok) throw new Error(f + ': HTTP ' + r.status); return text ? r.text() : new Int8Array(await r.arrayBuffer()); };
onmessage = async ({ data }) => {
  try {
    postMessage({ phase: 'load' });
    const [wasm, sdk, lib, rt, scanner] = await Promise.all([get('compiler.wasm'), get('compile-classlib-teavm.bin'), get('runtime-classlib-teavm.bin'), get('RT.java', true), get('Scanner.java', true)]);
    const run = await createLocal({ wasm: new Uint8Array(wasm.buffer), sdk, lib, rt, scanner });
    const r = await run({ ...data, onOut: (text, err) => postMessage({ out: text, err }), onPhase: (phase) => postMessage({ phase }) });
    postMessage({ done: r });
  } catch (e) { postMessage({ fail: String(e && e.message || e) }); }
};
