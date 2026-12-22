/* Picks an engine: Compiler Explorer → Wandbox → built-in. Same result shape for all three. */
import { compilerExplorer, wandbox } from './online.js';
const MAX_OUT = 200000, RUN_MS = 10000, BUILD_MS = 90000;
export const ENGINES = { ce: 'Compiler Explorer, JDK 24', wb: 'Wandbox, JDK 22', local: { de: 'Eingebauter Compiler', en: 'Built-in compiler' } };

export function runLocal({ source, mainClass, stdin, signal, onPhase = () => {} }) {
  return new Promise((ok, bad) => {
    const w = new Worker(new URL('../engine/worker.js', import.meta.url), { type: 'module' });
    let out = '', err = '', timer = setTimeout(() => end(null, new Error('built-in compiler did not answer')), BUILD_MS);
    const end = (r, e) => { clearTimeout(timer); w.terminate(); signal?.removeEventListener('abort', stop); e ? bad(e) : ok({ out, err, diagnostics: [], ...r, engine: 'local' }); };
    const stop = () => end(null, signal.reason);
    if (signal?.aborted) return stop(); signal?.addEventListener('abort', stop);
    w.onerror = (e) => end(null, new Error(e.message || 'worker failed'));
    w.onmessage = ({ data: m }) => {
      if (m.phase) { onPhase(m.phase); if (m.phase === 'run') { clearTimeout(timer); timer = setTimeout(() => end({ status: 'timeout' }), RUN_MS); } }
      if (m.out !== undefined) { if (m.err) err += m.out; else out += m.out; if (out.length + err.length > MAX_OUT) end({ status: 'flood' }); }
      if (m.fail) end(null, new Error(m.fail));
      if (m.done) m.done.status === 'crash' && !out && !err ? end(null, new Error(m.done.message)) : end({ status: m.done.status, diagnostics: m.done.diagnostics || [], message: m.done.message });
    };
    w.postMessage({ source, mainClass, stdin });
  });
}
/** mode: 'auto' | 'online' | 'local' */
export async function run(job, mode) {
  const list = mode === 'local' ? ['local'] : mode === 'online' ? ['ce', 'wb'] : navigator.onLine === false ? ['local'] : ['ce', 'wb', 'local'], errors = [];
  for (const e of list) {
    job.onPhase?.(e);
    try {
      if (e === 'local') return await runLocal(job);
      const r = await (e === 'ce' ? compilerExplorer : wandbox)(job);
      if (r.out.length > MAX_OUT) r.out = r.out.slice(0, MAX_OUT);
      return { ...r, engine: e };
    } catch (x) { if (job.signal?.aborted) throw job.signal.reason; errors.push(`${e}: ${x && x.message || x}`); }
  }
  throw new Error(errors.join('\n'));
}
