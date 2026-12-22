import { compilerExplorer, wandbox } from '../js/online.js'; import { normalize, findMain } from '../js/source.js';
const A = `import java.util.*;
public class Main {
  static int[] f(int[] a) { return a; }
  public static void main(String[] args) {
    Scanner s = new Scanner(System.in);
    System.out.println("Grüße, " + s.nextLine() + " äöüß €");
    System.out.printf("%.2f%n", 2.5);
    int[] x = null; x[0] = 1;
  }
}`;
const B = `public class Main {\n  public static void main(String[] a) {\n    int x = "a";\n    String y = 5\n  }\n}`;
const C = `class Aufgabe { public static void main(String[] a) { int x = 3.5; foo(); } }`;
const t = async (n, f, s, i) => { const src = normalize(s), t0 = Date.now(); try { console.log(n, JSON.stringify(await f({ source: src, mainClass: findMain(src), stdin: i })), Date.now() - t0); } catch (e) { console.log(n, 'FAIL', e.message); } };
await Promise.all([t('CE-A', compilerExplorer, A, 'Jörg\n'), t('CE-B', compilerExplorer, B), t('CE-C', compilerExplorer, C), t('WB-A', wandbox, A, 'Jörg\n'), t('WB-C', wandbox, C)]);
