/* src/info1 and src/info2 → data/info1.json and data/info2.json. The two courses never share a file. */
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
import Ajv from 'ajv';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const list = (d) => fs.existsSync(d) ? fs.readdirSync(d).filter((x) => /^\d\d/.test(x)).sort() : [];
const schema = JSON.parse(read(path.join(root, 'tests/content.schema.json')));
const check = new Ajv({ allErrors: true, strict: false }).compile(schema);

async function task(dir, id, nr) {
  const m = { ...(await import(pathToFileURL(path.join(dir, 'meta.js')))).default }; const has = (f) => fs.existsSync(path.join(dir, f));
  const t = { id, nr, art: m.art || 'code', ...m };
  if (t.art === 'trace') {
    t.start = read(path.join(dir, 'Programm.java')); const out = read(path.join(dir, 'Ausgabe.txt')).trimEnd().split('\n');
    if (out.length !== t.zeilen.length) throw new Error(`${id}: ${out.length} output lines, ${t.zeilen.length} explanations`);
    t.zeilen = t.zeilen.map((z, i) => ({ antwort: out[i], ...z })); return t;
  }
  t.start = read(path.join(dir, 'Start.java')); t.tests = read(path.join(dir, 'Tests.java'));
  const marks = []; const src = read(path.join(dir, 'Loesung.java')).split('\n').map((l, i) => l.replace(/\s*\/\/@(\d+)\s*$/, (_, n) => { (marks[n - 1] ||= []).push(i + 1); return ''; }));
  t.loesung = src.join('\n');
  if (marks.length !== t.erkl.length || marks.includes(undefined)) throw new Error(`${id}: ${marks.length} markers, ${t.erkl.length} explanations`);
  t.erkl = t.erkl.map((e, i) => ({ zeile: marks[i], ...e }));
  t.anzahlTests = Number((/^\/\/ (\d+)$/m.exec(has('Anzahl.txt') ? '// ' + read(path.join(dir, 'Anzahl.txt')).trim() : '') || [])[1] || 0);
  return t;
}
async function lesson(file, id, nr) {
  const m = (await import(pathToFileURL(file))).default;
  return { id, nr, ...m };
}
for (const info of ['info1', 'info2']) {
  const s = path.join(root, 'src', info), o = { lernen: [], aufgaben: [], klausur: [] };
  for (const f of list(path.join(s, 'lernen'))) o.lernen.push(await lesson(path.join(s, 'lernen', f), `${info}-l${f.slice(0, 2)}`, +f.slice(0, 2)));
  for (const [tab, k] of [['aufgaben', 'a'], ['klausur', 'k']]) for (const d of list(path.join(s, tab))) o[tab].push(await task(path.join(s, tab, d), `${info}-${k}${d}`, +d));
  if (!check(o)) { console.error(info, check.errors.slice(0, 12).map((e) => e.instancePath + ' ' + e.message + ' ' + JSON.stringify(e.params)).join('\n')); process.exit(1); }
  fs.writeFileSync(path.join(root, 'data', info + '.json'), JSON.stringify(o));
  console.log(info, Object.entries(o).map(([k, v]) => `${k}: ${v.length}`).join(', '));
}
