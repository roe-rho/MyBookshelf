/* Real JDKs reached over the network. Both services allow requests from any web page. */
import { findMain } from './source.js';
const LAUNCH = '$JLab';
const launcher = (main) => `\nclass ${LAUNCH} { public static void main(String[] a) throws Throwable { ` +
  `System.setOut(new java.io.PrintStream(new java.io.FileOutputStream(java.io.FileDescriptor.out), true, "UTF-8")); ` +
  `System.setErr(new java.io.PrintStream(new java.io.FileOutputStream(java.io.FileDescriptor.err), true, "UTF-8")); ` +
  `java.util.Locale.setDefault(java.util.Locale.ENGLISH); try { ${main}.main(new String[0]); } finally { System.out.flush(); System.err.flush(); } } }\n`;
const strip = (s) => String(s || '').replace(/\u001b\[[0-9;]*[A-Za-z]/g, '');

export function parseJavac(text) {
  const out = []; let cur = null, body = [];
  const flush = () => { if (!cur) return; const k = body.findIndex((l) => /^\s*\^\s*$/.test(l)); if (k >= 0) { cur.col = body[k].indexOf('^') + 1; body.splice(Math.max(0, k - 1), 2); } cur.message = [cur.message, ...body.filter((l) => l.trim() && !/^\d+ (error|warning)s?$/.test(l.trim()))].join('\n'); out.push(cur); cur = null; body = []; };
  for (const l of strip(text).split('\n')) {
    const m = /^(?:<source>|\S*\.java):(\d+): (?:(error|warning): )?(.*)$/.exec(l);
    if (m) { flush(); cur = { line: +m[1], col: 0, severity: m[2] || 'error', message: m[3] }; } else if (cur && !/^Note: /.test(l)) body.push(l);
  }
  flush(); return out;
}
const cleanErr = (s) => strip(s).split('\n').filter((l) => !l.includes(LAUNCH) && !/^Picked up /.test(l)).join('\n').trim();

async function post(url, body, signal, ms) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(new Error('timeout')), ms);
  const stop = () => c.abort(signal.reason); if (signal) signal.addEventListener('abort', stop);
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal: c.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); if (signal) signal.removeEventListener('abort', stop); }
}

export async function compilerExplorer({ source, mainClass, stdin = '', signal }) {
  const src = source + launcher(mainClass);
  const j = await post('https://godbolt.org/api/compiler/java2402/compile', {
    source: src, lang: 'java', allowStoreCodeDebug: false, bypassCache: 1,
    options: { userArguments: '', executeParameters: { args: '', stdin }, compilerOptions: { executorRequest: true }, filters: { execute: true } }
  }, signal, 45000);
  const text = (a) => (a || []).map((x) => x.text).join('\n');
  const b = j.buildResult;
  if (!b) throw new Error('unexpected answer');
  if (b.code !== 0) { const d = parseJavac(text(b.stderr)); if (!d.length) throw new Error('build: ' + strip(text(b.stderr)).slice(0, 200)); return { status: 'compile', diagnostics: d, out: '', err: '' }; }
  if (!j.didExecute) throw new Error('not executed');
  const raw = strip(text(j.stderr)); const timed = j.timedOut || /Killed - |execution timed out/.test(raw);
  return { status: timed ? 'timeout' : 'ok', diagnostics: parseJavac(text(b.stderr)), out: strip(text(j.stdout)) + (j.stdout && j.stdout.length ? '\n' : ''), err: timed ? '' : cleanErr(raw) };
}

export async function wandbox({ source, mainClass, stdin = '', signal }) {
  const j = await post('https://wandbox.org/api/compile.json', { compiler: 'openjdk-jdk-22+36', code: source + launcher(mainClass), stdin, save: false }, signal, 60000);
  if (j.compiler_error) { const d = parseJavac(j.compiler_error); if (d.some((x) => x.severity === 'error')) return { status: 'compile', diagnostics: d, out: '', err: '' }; }
  if (j.status === undefined && j.signal === undefined) throw new Error('unexpected answer');
  return { status: j.signal ? 'timeout' : 'ok', diagnostics: [], out: j.program_output || '', err: cleanErr(j.program_error) };
}
export { findMain };
