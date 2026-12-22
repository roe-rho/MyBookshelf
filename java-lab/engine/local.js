/* Built-in engine: real javac (compiled to WebAssembly by the TeaVM project), then bytecode → wasm → run. */
import { load } from './teavm-runtime.js';
import { instrument } from './instrument.js';

export const usesScanner = (s) => /\b(Scanner|InputMismatchException)\b/.test(s) && !/\b(class|record|interface)\s+Scanner\b/.test(s);
export function mapScanner(src) {
  if (!usesScanner(src)) return src;
  let s = src.replace(/\bjava\.util\.(Scanner|InputMismatchException)\b/g, 'jlab.$1');
  // keep line numbers: the extra import goes on the same line as an existing one
  if (!/import\s+jlab\.Scanner\s*;/.test(s)) s = s.replace(/import\s+java\.util\.\*\s*;/, '$& import jlab.Scanner; import jlab.InputMismatchException;');
  return s;
}
const jstr = (s) => '"' + s.replace(/[\\"]/g, '\\$&').replace(/\r/g, '\\r').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(/[^\x20-\x7e]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')) + '"';

export async function createLocal(files) {           // files: { wasm, sdk, lib, rt, scanner }
  /* V8's optimising tier miscompiles the TeaVM compiler ("array element access out of bounds" from the second
     program on; fine with --liftoff-only). V8 shares optimised code between modules with identical bytes, even
     across workers. A custom section with a new number makes the bytes unique, so every run starts unoptimised. */
  const unique = () => {
    const n = crypto.getRandomValues(new Uint8Array(8)), b = new Uint8Array(files.wasm.length + 12);
    b.set(files.wasm); b.set([0, 10, 1, 120, ...n], files.wasm.length);   // section 0, 10 bytes, name "x"
    return b;
  };
  const take = () => load(unique(), {});
  const make = (team) => { const c = team.exports.createCompiler(); c.setSdk(files.sdk); c.setTeaVMClasslib(files.lib); return c; };

  /** Compile and run. onOut(text, isErr) receives output while the program runs. */
  return async function run({ source, mainClass, stdin = '', onOut = () => {}, onPhase = () => {} }) {
    onPhase('compile');
    const team = await take(), fresh = () => make(team); const c = fresh(); const diagnostics = [];
    c.onDiagnostic((d) => diagnostics.push({ severity: d.severity, file: d.fileName, line: d.lineNumber, col: d.columnNumber, message: d.message }));
    const src = mapScanner(source);
    c.addSourceFile('Main.java', src);
    c.addSourceFile('jlab/RT.java', files.rt);
    if (src !== source) {
      c.addSourceFile('jlab/Scanner.java', files.scanner);
      c.addSourceFile('jlab/InputMismatchException.java', 'package jlab; public class InputMismatchException extends java.util.NoSuchElementException { public InputMismatchException() { } public InputMismatchException(String m) { super(m); } public String toString() { return "java.util.InputMismatchException" + (getMessage() == null ? "" : ": " + getMessage()); } }');
    }
    const parts = []; for (let i = 0; i < stdin.length; i += 8000) parts.push(jstr(stdin.slice(i, i + 8000)));
    c.addSourceFile('jlab/Entry.java', `package jlab;
public final class Entry {
  public static void main(String[] args) throws Exception {
    java.util.Locale.setDefault(java.util.Locale.ENGLISH);
    StringBuilder sb = new StringBuilder();
    ${parts.map((x) => `sb.append(${x});`).join('\n    ')}
    RT.in = (new java.io.ByteArrayInputStream(sb.toString().getBytes("UTF-8")));
    Start.go();
  }
}`);
    // The user's classes live in the unnamed package, so the launcher does too.
    c.addSourceFile('JLabLaunch$.java'.replace('$', ''), `class JLabLaunch { public static void main(String[] a) throws Exception { jlab.Start.r = () -> ${mainClass}.main(new String[0]); jlab.Entry.main(a); } }`);
    c.addSourceFile('jlab/Start.java', `package jlab;
public final class Start {
  public interface Body { void run() throws Throwable; }
  public static Body r;
  static void go() {
    try { r.run(); }
    catch (Throwable t) { System.out.flush(); System.err.println("Exception in thread \\"main\\" " + t); Throwable k = t.getCause(); if (k != null) System.err.println("Caused by: " + k); }
  }
}`);
    let ok; try { ok = c.compile(); } catch (e) { return { status: 'crash', message: String(e && e.message || e), diagnostics }; }
    if (!ok) return { status: 'compile', diagnostics };
    onPhase('link');
    const g = fresh();
    g.onDiagnostic((d) => { if (d.severity === 'error') diagnostics.push({ severity: 'error', file: d.fileName, line: d.lineNumber, col: d.columnNumber, message: d.message }); });
    for (const f of c.listOutputFiles()) {
      if (!f.endsWith('.class')) continue;
      const b = c.getOutputFile(f); g.addClassFile(f, f.startsWith('jlab/') ? b : instrument(b));
    }
    let w;
    try { g.generateWebAssembly({ outputName: 'app', mainClass: 'JLabLaunch' }); w = g.getWebAssemblyOutputFile('app.wasm'); }
    catch (e) { return { status: 'crash', message: String(e && e.message || e), diagnostics }; }
    if (!w) return { status: 'crash', message: 'no output', diagnostics };
    onPhase('run');
    const io = [];
    const app = await load(new Int8Array(w), { installImports(o) {
      const sink = (err) => { let buf = ''; const f = (x) => { buf += String.fromCharCode(x); if (x === 10 || buf.length > 400) { onOut(buf, err); buf = ''; } }; io.push(() => { if (buf) onOut(buf, err); buf = ''; }); return f; };
      o.teavmConsole.putcharStdout = sink(false); o.teavmConsole.putcharStderr = sink(true);
    } });
    let message = '';
    try { app.exports.main([]); } catch (e) { message = String(e && e.message || e); }
    io.forEach((f) => f());
    return message ? { status: 'crash', message, diagnostics } : { status: 'ok', diagnostics };
  };
}
