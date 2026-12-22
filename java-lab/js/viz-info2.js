import { svg, tx, box, line, arrow, cells, memory, ref, orchid, muffin, ints, W, keyed, at, fly } from './viz-core.js';
const pot = (tone) => (x, y) => orchid(x, y, 56, tone);
const objekte = {
  code: 'Rechteck r1 = new Rechteck();\nr1.a = 2.0;\nr1.b = 3.0;\nRechteck r2 = new Rechteck();\nRechteck r3 = r1;\nr3.a = 10.0;',
  build(_, t) {
    const R = (id, a, b, h, tone) => ({ id, title: 'Rechteck', rows: [['a', a, h === 'a'], ['b', b, h === 'b']], icon: (x, y) => muffin(x, y - 22, tone) }), m = (v, o) => memory([{ name: 'main', vars: v }], o, t);
    return [
      { l: [1], n: t('<code>new</code> backt ein Objekt im Speicher. Attribute starten mit 0.0, <code>r1</code> merkt sich die Adresse.', '<code>new</code> bakes an object in memory. Attributes start at 0.0, <code>r1</code> remembers the address.'), s: m([['r1', ref('A'), 1]], [R('A', '0.0', '0.0')]) },
      { l: [2], n: t('Der Punkt folgt dem Pfeil und ändert das Attribut.', 'The dot follows the arrow and changes the attribute.'), s: m([['r1', ref('A')]], [R('A', '2.0', '0.0', 'a')]) },
      { l: [3], n: t('Jetzt ist es 2 x 3.', 'Now it is 2 x 3.'), s: m([['r1', ref('A')]], [R('A', '2.0', '3.0', 'b')]) },
      { l: [4], n: t('Zweites <code>new</code>, zweites Objekt mit eigenen Attributen.', 'Second <code>new</code>, second object with its own attributes.'), s: m([['r1', ref('A')], ['r2', ref('B'), 1]], [R('A', '2.0', '3.0'), R('B', '0.0', '0.0', '', 'm2')]) },
      { l: [5], n: t('Kein <code>new</code>, also kein neues Objekt: r3 und r1 zeigen auf dasselbe.', 'No <code>new</code>, so no new object: r3 and r1 point to the same one.'), s: m([['r1', ref('A')], ['r2', ref('B')], ['r3', ref('A'), 1, 'main.r1']], [R('A', '2.0', '3.0'), R('B', '0.0', '0.0', '', 'm2')]) },
      { l: [6], n: t('Über r3 geändert, auch über r1 sichtbar. r2 bleibt unberührt.', 'Changed through r3, visible through r1 as well. r2 is untouched.'), s: m([['r1', ref('A')], ['r2', ref('B')], ['r3', ref('A')]], [R('A', '10.0', '3.0', 'a'), R('B', '0.0', '0.0', '', 'm2')]) }];
  }
};
const konstruktor = {
  code: 'Orchidee(String name) {\n    this(name, 1);\n}\nOrchidee(String name, int blueten) {\n    this.name = name;\n    this.blueten = blueten;\n}\n\nOrchidee v = new Orchidee("Vanda");',
  build(_, t) {
    const O = (n, b, h) => [{ id: 'A', title: 'Orchidee', rows: [['name', n, h === 'n'], ['blueten', b, h === 'b']], icon: pot('o1') }];
    const main = (v) => ({ name: 'main', vars: v === undefined ? [] : [['v', v, 1]] }), K1 = { name: 'Orchidee(String)', vars: [['this', ref('A')], ['name', '"Vanda"']] }, K2 = { name: 'Orchidee(String, int)', vars: [['this', ref('A')], ['name', '"Vanda"'], ['blueten', 1]] };
    return [
      { l: [9], n: t('<code>new</code> reserviert das Objekt: <code>name = null</code>, <code>blueten = 0</code>. Der Konstruktor mit einem String passt.', '<code>new</code> reserves the object: <code>name = null</code>, <code>blueten = 0</code>. The constructor with one String fits.'), s: memory([main(), K1], O(null, 0), t) },
      { l: [2], n: t('<code>this(name, 1)</code> ruft den zweiten Konstruktor <b>für dasselbe Objekt</b> auf.', '<code>this(name, 1)</code> calls the second constructor <b>for the same object</b>.'), s: memory([main(), K1, K2], O(null, 0), t) },
      { l: [5], n: t('Links das Attribut des Objekts, rechts der Parameter.', 'On the left the object’s attribute, on the right the parameter.'), s: memory([main(), K1, K2], O('"Vanda"', 0, 'n'), t) },
      { l: [6], n: t('Die eine Blüte aus <code>this(name, 1)</code> kommt an.', 'The one bloom from <code>this(name, 1)</code> arrives.'), s: memory([main(), K1, K2], O('"Vanda"', 1, 'b'), t) },
      { l: [9], n: t('Beide Konstruktoren sind fertig. Erst jetzt bekommt <code>v</code> die Adresse.', 'Both constructors are done. Only now does <code>v</code> get the address.'), s: memory([main(ref('A'))], O('"Vanda"', 1), t) }];
  }
};
const zugriff = {
  inputs: [{ k: 'm', label: { de: 'Modifizierer', en: 'Modifier' }, def: 'private', options: [['private', 'private'], ['default', { de: '(ohne Angabe)', en: '(nothing written)' }], ['protected', 'protected'], ['public', 'public']] }],
  code: (v) => `class Ofen {\n    ${v.m === 'default' ? '' : v.m + ' '}int grad;\n}`,
  build({ m }, t) {
    const lvl = { private: 1, default: 2, protected: 3, public: 4 }[m];
    const R = [[t('Klasse Ofen selbst', 'Class Ofen itself'), t('Backstube', 'back room')], [t('andere Klasse, gleiches Paket', 'other class, same package'), t('Kollegen im Haus', 'colleagues in the house')], [t('Unterklasse, anderes Paket', 'subclass, other package'), t('Filiale', 'branch shop')], [t('beliebige Klasse', 'any class'), t('Kundschaft', 'customers')]];
    const s = svg(196, R.map(([a, b], i) => { const ok = i < lvl, y = 8 + i * 46; return box(10, y, W - 20, 40, 'vb ' + (ok ? 'vgreen' : 'vdim')) + tx(24, y + 25, a, 'vm') + tx(330, y + 25, b, 'vs') + tx(W - 26, y + 26, ok ? t('✓ sieht grad', '✓ sees grad') : t('✗ Compilerfehler', '✗ compile error'), ok ? 'vm vok' : 'vm vbad', 'end'); }).join(''), t('Zugriffsrechte', 'Access rights'));
    return [{ l: [2], n: { private: t('Nur die eigene Klasse. Das ist der Normalfall für Attribute.', 'Only the class itself. This is the normal case for attributes.'), default: t('Ohne Angabe gilt: alle Klassen im selben Paket.', 'With nothing written: all classes in the same package.'), protected: t('Paket und zusätzlich Unterklassen.', 'Package plus subclasses.'), public: t('Jeder. Für Methoden an der Theke, nicht für Attribute.', 'Everyone. For methods at the counter, not for attributes.') }[m], s }];
  }
};
const dispatch = {
  inputs: [
    { k: 'd', label: { de: 'deklarierter Typ', en: 'declared type' }, def: 'Orchidee', options: [['Orchidee', 'Orchidee'], ['Vanda', 'Vanda']] },
    { k: 'o', label: { de: 'Objekt', en: 'object' }, def: 'Vanda', options: [['Vanda', 'new Vanda()'], ['Orchidee', 'new Orchidee()']] },
    { k: 'c', label: { de: 'Zugriff', en: 'access' }, def: 'bluete()', options: [['bluete()', { de: 'bluete()  überschrieben', en: 'bluete()  overridden' }], ['duftet()', { de: 'duftet()  nur in Vanda', en: 'duftet()  only in Vanda' }], ['name', { de: 'name  Attribut', en: 'name  attribute' }], ['familie()', { de: 'familie()  static', en: 'familie()  static' }]] }],
  code: (v) => `class Orchidee {\n    String name = "Orchidee";\n    String bluete() { return "weiss"; }\n    static String familie() { return "Orchidaceae"; }\n}\nclass Vanda extends Orchidee {\n    String name = "Vanda";\n    @Override String bluete() { return "blau"; }\n    boolean duftet() { return true; }\n}\n\n${v.d} x = new ${v.o}();\nSystem.out.println(x.${v.c});`,
  build({ d, o, c }, t) {
    const own = { Orchidee: { 'bluete()': ['"weiss"', 3], name: ['"Orchidee"', 2], 'familie()': ['"Orchidaceae"', 4] }, Vanda: { 'bluete()': ['"blau"', 8], name: ['"Vanda"', 7], 'duftet()': ['true', 9] } };
    const find = (cl) => own[cl][c] ? [cl, ...own[cl][c]] : cl === 'Vanda' && own.Orchidee[c] ? ['Orchidee', ...own.Orchidee[c]] : null;
    const members = ['bluete()', 'duftet()', 'name', 'familie()'];
    const pic = (mk = {}) => { let b = ''; ['Orchidee', 'Vanda'].forEach((cl, i) => { const x = 130 + i * 160; b += box(x, 8, 150, 26, 'vb vframe') + tx(x + 75, 26, cl, 'vm vbold', 'middle'); members.forEach((m, r) => { const y = 40 + r * 30, v = own[cl][m], inh = cl === 'Vanda' && !v && own.Orchidee[m]; b += box(x, y, 150, 26, 'cell ' + (mk[cl] && m === c ? mk[cl] : ''), 4) + tx(x + 75, y + 18, v ? v[0] : inh ? t('geerbt', 'inherited') : t('gibt es nicht', 'does not exist'), v ? 'vm' : 'vs', 'middle'); }); });
      members.forEach((m, r) => { b += tx(120, 58 + r * 30, m, m === c ? 'vm vbold' : 'vm', 'end'); });
      b += orchid(505, 130, 90, o === 'Vanda' ? 'o3' : 'o0') + box(455, 134, 100, 24, 'vb') + tx(505, 150, d + ' x', 'vsm', 'middle'); return svg(168, b, t('Methodentabelle', 'Method table')); };
    if (d === 'Vanda' && o === 'Orchidee') return [{ l: [12], n: t('<b>Compilerfehler:</b> Nicht jede Orchidee ist eine Vanda. Eine Oberklasse passt nicht in eine Variable der Unterklasse.', '<b>Compile error:</b> not every orchid is a Vanda. A superclass object does not fit into a subclass variable.'), s: pic() }];
    const S = [], f = find(d);
    S.push({ l: [12], n: d === o ? t(`Schild und Pflanze stimmen überein: ${o}.`, `Tag and plant agree: ${o}.`) : t('Auf dem Schild steht „Orchidee“, im Topf wächst eine Vanda. Erlaubt, denn jede Vanda ist eine Orchidee.', 'The tag says “Orchidee”, a Vanda grows in the pot. Allowed, because every Vanda is an orchid.'), s: pic() });
    if (!f) { S.push({ l: [13], n: t(`<b>Compiler</b> prüft das Schild: <code>${d}</code> kennt kein <code>${c}</code>. <b>Compilerfehler</b>, obwohl die Pflanze es könnte. Abhilfe: <code>((Vanda) x).${c}</code>.`, `The <b>compiler</b> checks the tag: <code>${d}</code> has no <code>${c}</code>. <b>Compile error</b>, although the plant could do it. Remedy: <code>((Vanda) x).${c}</code>.`), s: pic({ [d]: 'bad' }) }); return S; }
    S.push({ l: [13], n: t(`<b>Compiler:</b> Kennt <code>${d}</code> den Zugriff <code>${c}</code>? Ja${f[0] !== d ? `, geerbt von ${f[0]}` : ''}.`, `<b>Compiler:</b> does <code>${d}</code> know <code>${c}</code>? Yes${f[0] !== d ? `, inherited from ${f[0]}` : ''}.`), s: pic({ [d]: 'hot2' }) });
    if (c === 'name' || c === 'familie()') S.push({ l: [13, f[2]], n: t(`${c === 'name' ? 'Attribute' : 'Statische Methoden'} werden nicht dynamisch gebunden: Das <b>Schild</b> (${d}) entscheidet. Ausgabe: <b>${f[1].replaceAll('"', '')}</b>.`, `${c === 'name' ? 'Attributes' : 'Static methods'} are not bound dynamically: the <b>tag</b> (${d}) decides. Output: <b>${f[1].replaceAll('"', '')}</b>.`), s: pic({ [f[0]]: 'ok' }) });
    else { const g = find(o); S.push({ l: [13, g[2]], n: t(`<b>Laufzeit:</b> Das Objekt ist eine ${o}, also läuft deren Version. Ausgabe: <b>${g[1].replaceAll('"', '')}</b>.`, `<b>Runtime:</b> the object is ${o === 'Vanda' ? 'a Vanda' : 'an Orchidee'}, so its version runs. Output: <b>${g[1].replaceAll('"', '')}</b>.`), s: pic({ [g[0]]: 'ok' }) }); }
    return S;
  }
};
const statisch = {
  code: 'class Kuchen {\n    static int anzahl = 0;\n    int nummer;\n    Kuchen() { anzahl++; nummer = anzahl; }\n}\n\nKuchen a = new Kuchen();\nKuchen b = new Kuchen();\nKuchen c = a;\nnew Kuchen();',
  build(_, t) {
    const pic = (n, vars, hot) => { let b = box(20, 14, 200, 62, 'vb vframe') + tx(32, 34, t('Klasse Kuchen', 'class Kuchen'), 'vm vbold') + tx(120, 61, 'static anzahl', 'vm', 'end') + box(130, 44, 76, 24, 'cell ' + (hot ? 'hot' : ''), 4) + tx(168, 61, n, 'vm', 'middle');
      for (let i = 0; i < n; i++) { const x = 30 + i * 175; b += at('k' + i, 0, 0, box(x, 130, 150, 58, 'vb vobj ' + (i === 2 ? 'vdim' : '')) + tx(x + 10, 149, 'Kuchen', 'vm vbold') + tx(x + 72, 174, 'nummer', 'vm', 'end') + box(x + 80, 158, 40, 22, 'cell ' + (hot && i === n - 1 ? 'hot' : ''), 4) + tx(x + 100, 174, i + 1, 'vm', 'middle') + muffin(x + 134, 148, ['m1', 'm2', 'm3'][i])); }
      vars.forEach(([v, i], k) => { const x = 30 + i * 175 + 30 + k * 26 * (v === 'c' ? 1 : 0); b += at('v' + v, x, 0, tx(0, 108, v, 'vm vbold', 'middle') + line(0, 112, 0, 128)); });
      return svg(200, b, `anzahl = ${n}`); };
    return [
      { l: [2], n: t('<code>anzahl</code> gehört der Klasse und existiert, bevor es einen einzigen Kuchen gibt.', '<code>anzahl</code> belongs to the class and exists before there is a single cake.'), s: pic(0, []) },
      { l: [4, 7], n: t('Der Konstruktor zählt die gemeinsame Kasse hoch und notiert die eigene Nummer.', 'The constructor increases the shared till and notes its own number.'), s: pic(1, [['a', 0]], 1) },
      { l: [4, 8], n: t('Zweiter Kuchen, <b>derselbe</b> Zähler, eigene Nummer.', 'Second cake, <b>the same</b> counter, its own number.'), s: pic(2, [['a', 0], ['b', 1]], 1) },
      { l: [9], n: t('Kein <code>new</code>, kein Konstruktor: anzahl bleibt 2.', 'No <code>new</code>, no constructor: anzahl stays 2.'), s: pic(2, [['a', 0], ['b', 1], ['c', 0]]) },
      { l: [4, 10], n: t('Gezählt wird auch ohne Variable. Der dritte Kuchen ist danach unerreichbar.', 'It counts even without a variable. The third cake is unreachable afterwards.'), s: pic(3, [['a', 0], ['b', 1], ['c', 0]], 1) }];
  }
};
const liste = {
  inputs: [{ k: 'm', label: { de: 'Vorgang', en: 'Operation' }, def: 'ok', options: [['ok', { de: 'einfügen, richtige Reihenfolge', en: 'insert, right order' }], ['bad', { de: 'einfügen, falsche Reihenfolge', en: 'insert, wrong order' }], ['del', { de: 'löschen', en: 'delete' }]] }],
  code: (v) => v.m === 'ok' ? 'Knoten neu = new Knoten(99, null);\nneu.naechster = k.naechster;\nk.naechster = neu;' : v.m === 'bad' ? 'Knoten neu = new Knoten(99, null);\nk.naechster = neu;\nneu.naechster = k.naechster;' : '// 4711 loeschen: k ist der Vorgaenger\nk.naechster = k.naechster.naechster;',
  build({ m }, t) {
    const P = { A: [90, 42, 'o1'], B: [270, 4711, 'o1'], C: [450, 7, 'o1'], N: [180, 99, 'o2'] };
    const pic = (links, hot = [], lost = [], withN = m !== 'del') => { const node = (k) => { const [x, v, o] = P[k], y = k === 'N' ? 150 : 30; return orchid(x - 34, y + 52, 50, lost.includes(k) ? 'o0' : o) + box(x - 18, y + 14, 72, 32, 'vb ' + (lost.includes(k) ? 'vdim' : k === 'N' ? 'vhot' : 'vobj')) + tx(x + 18, y + 35, v, lost.includes(k) ? 'vm vfade' : 'vm', 'middle'); };
      let b = tx(90 + 18, 20, 'k', 'vm vbold', 'middle') + line(108, 24, 108, 42);
      const mid = (k) => [P[k][0], k === 'N' ? 180 : 60];
      for (const [a, z] of Object.entries(links)) { const [x, y] = mid(a), h = hot.includes(a) ? 'va hot' : 'va';
        const old = b; b = ''; if (z === null) b += line(x + 54, y, x + 76, y, h) + tx(x + 80, y + 5, 'null', 'vs');
        else if (z === a) b += `<path d="M${x + 54} ${y - 4}c44 -34 44 50 0 14" class="${h}" marker-end="url(#AH)"/>`;
        else if (a === 'A' && z === 'C') b += `<path d="M${x + 50} ${y - 14}C${x + 110} -4 ${P.C[0] - 90} -4 ${P.C[0] - 18} ${y - 6}" class="${h}" marker-end="url(#AH)"/>`;
        else if (y !== mid(z)[1]) b += a === 'A' ? `<path d="M${x + 36} ${y + 16}L${x + 74} ${mid(z)[1] - 18}" class="${h}" marker-end="url(#AH)"/>` : `<path d="M${x + 54} ${y - 8}L${mid(z)[0] + 6} ${mid(z)[1] + 18}" class="${h}" marker-end="url(#AH)"/>`;
        else b += line(x + 54, y, mid(z)[0] - 20, y, h);
        b = old + (z === null ? b : keyed('l' + a, b)); }
      return svg(withN ? 210 : 100, b + ['A', 'B', 'C'].map(node).join('') + (withN ? node('N') : ''), t('Verkettete Liste', 'Linked list')); };
    if (m === 'del') return [
      { l: [1], n: t('k steht auf dem Vorgänger. Auf 4711 selbst zu stehen hilft nicht: Der Topf kennt seinen Vorgänger nicht.', 'k is on the predecessor. Standing on 4711 itself does not help: a pot does not know its predecessor.'), s: pic({ A: 'B', B: 'C', C: null }) },
      { l: [2], n: t('Der Zettel an 42 zeigt jetzt auf 7. Auf 4711 zeigt keine Referenz mehr, Java löscht das Objekt automatisch.', 'The note on 42 now points to 7. No reference points to 4711 any more, Java deletes the object automatically.'), s: pic({ A: 'C', B: 'C', C: null }, ['A'], ['B']) }];
    const s0 = { l: [1], n: t('Der neue Topf 99 soll zwischen 42 und 4711.', 'The new pot 99 should go between 42 and 4711.'), s: pic({ A: 'B', B: 'C', C: null, N: null }) };
    if (m === 'ok') return [s0,
      { l: [2], n: t('Zuerst schreibt 99 den Zettel von 42 ab. Beide kennen jetzt 4711.', 'First 99 copies the note from 42. Both know 4711 now.'), s: pic({ A: 'B', B: 'C', C: null, N: 'B' }, ['N']) },
      { l: [3], n: t('Dann darf 42 umgehängt werden: 42 → 99 → 4711 → 7.', 'Then 42 may be rewired: 42 → 99 → 4711 → 7.'), s: pic({ A: 'N', B: 'C', C: null, N: 'B' }, ['A']) }];
    return [s0,
      { l: [2], n: t('Zu früh überschrieben: Der einzige Zettel mit dem Ort von 4711 ist weg.', 'Overwritten too early: the only note with the location of 4711 is gone.'), s: pic({ A: 'N', B: 'C', C: null, N: null }, ['A'], ['B', 'C']) },
      { l: [3], n: t('<code>k.naechster</code> ist jetzt 99 selbst: 99 zeigt auf sich, die Liste läuft im Kreis, 4711 und 7 sind verloren.', '<code>k.naechster</code> is now 99 itself: 99 points to itself, the list loops, 4711 and 7 are lost.'), s: pic({ A: 'N', B: 'C', C: null, N: 'N' }, ['N'], ['B', 'C']) }];
  }
};
const names = (n) => (s) => { const a = s.split(',').map((x) => x.trim()).filter(Boolean); return a.length && a.length <= n && a.every((x) => x.length <= 10) ? a : null; };
const stapel = {
  inputs: [{ k: 'a', label: { de: 'Reihenfolge der Ankunft', en: 'Order of arrival' }, def: 'Boden, Creme, Kirsche', w: 28, parse: names(5), hint: { de: 'Bitte 1 bis 5 Wörter (höchstens 10 Zeichen), mit Komma getrennt.', en: 'Please enter 1 to 5 words (up to 10 characters), separated by commas.' } }],
  code: (v) => 'ArrayDeque<String> stack = new ArrayDeque<>(), queue = new ArrayDeque<>();\nstack.offerLast(x);   queue.offerLast(x);\nstack.pollLast();     queue.pollFirst();',
  build({ a }, t) {
    const S = [], st = [], qu = [], os = [], oq = [];
    const pic = (mode) => { const H = 236; let b = tx(110, 20, 'Stack (LIFO)', 'vh', 'middle') + tx(390, 20, 'Queue (FIFO)', 'vh', 'middle') + line(230, 8, 230, H - 6, 'vdiv', false);
      st.forEach(([x, id], i) => { const nu = mode === 'in' && i === st.length - 1, g = box(0, 0, 120, 27, 'cell ' + (nu ? 'hot' : ''), 4) + tx(60, 18, x, 'vm', 'middle'); b += at('s' + id, 50, 162 - i * 30, nu ? fly(0, -60, g) : g); });
      b += line(40, 191, 180, 191, 'vline', false); if (st.length) b += tx(182, 180 - (st.length - 1) * 30, t('← oben', '← top'), 'vs');
      qu.forEach(([x, id], i) => { const nu = mode === 'in' && i === qu.length - 1, g = box(0, 0, 57, 30, 'cell ' + (nu ? 'hot' : ''), 4) + tx(28, 19, x.length > 7 ? x.slice(0, 6) + '.' : x, 'vsm', 'middle'); b += at('q' + id, 250 + i * 60, 90, nu ? fly(90, 0, g) : g); });
      if (qu.length) b += tx(250, 80, t('↓ vorne', '↓ front'), 'vs');
      b += tx(12, 222, t('heraus: ', 'out: ') + os.join(', '), 'vs') + tx(250, 222, t('heraus: ', 'out: ') + oq.join(', '), 'vs'); return svg(H, b, 'Stack / Queue'); };
    S.push({ l: [1], n: t('Links ein Stapel Tortenschichten, rechts die Schlange an der Theke.', 'On the left a pile of cake layers, on the right the line at the counter.'), s: pic() });
    for (const [id, x] of a.entries()) { st.push([x, id]); qu.push([x, id]); S.push({ l: [2], n: t(`<b>${escN(x)}</b> kommt an: oben auf den Stapel, hinten in die Schlange.`, `<b>${escN(x)}</b> arrives: on top of the pile, at the end of the line.`), s: pic('in') }); }
    while (st.length) { const p = st.pop()[0], q = qu.shift()[0]; os.push(p); oq.push(q); S.push({ l: [3], n: t(`Stack gibt den Letzten (<b>${escN(p)}</b>), Queue den Ersten (<b>${escN(q)}</b>).`, `The stack returns the last (<b>${escN(p)}</b>), the queue the first (<b>${escN(q)}</b>).`), s: pic() }); }
    return S;
  }
};
const escN = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
export const javaHash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0; return h; };
const hash = {
  inputs: [{ k: 'a', label: { de: 'Gewürze', en: 'Spices' }, def: 'Zimt, Anis, Vanille, Mohn, Nelke, Zimt', w: 38, parse: names(8), hint: { de: 'Bitte 1 bis 8 Wörter (höchstens 10 Zeichen), mit Komma getrennt.', en: 'Please enter 1 to 8 words (up to 10 characters), separated by commas.' } }],
  code: 'int schublade = Math.floorMod(name.hashCode(), 8);\nfor (String s : schrank[schublade]) {\n    if (s.equals(name)) return false;   // schon da\n}\nschrank[schublade].add(name);',
  build({ a }, t) {
    const S = [], D = Array.from({ length: 8 }, () => []);
    const pic = (h, cls, w) => { let b = ''; const H = 8 * 27 + 12; D.forEach((d, i) => { const y = 6 + i * 27; b += box(150, y, W - 160, 24, 'vb ' + (i === h ? 'vhot' : ''), 4) + tx(140, y + 17, i, 'vm vbold', 'end'); d.forEach((x, k) => { const nu = i === h && x === w, g = box(156 + k * 88, y + 3, 84, 18, 'cell ' + (nu ? cls : ''), 3) + tx(198 + k * 88, y + 16, x, 'vsm', 'middle'); b += nu && cls === 'hot' ? fly(-146 - k * 88, 0, g) : g; }); }); if (h !== undefined) b += tx(10, 6 + h * 27 + 17, w, 'vsm') + line(82, 6 + h * 27 + 12, 122, 6 + h * 27 + 12); return svg(H, b, t('Schubladen', 'Drawers')); };
    S.push({ l: [1], n: t('Acht leere Schubladen. Vereinfacht: Eine echte HashMap startet mit 16 und wächst mit.', 'Eight empty drawers. Simplified: a real HashMap starts with 16 and grows.'), s: pic() });
    for (const w of a) { const h = javaHash(w), i = ((h % 8) + 8) % 8, d = D[i], calc = `<code>"${escN(w)}".hashCode()</code> = ${h}, ` + t('Rest bei Division durch 8:', 'remainder when divided by 8:') + ` <b>${i}</b>. `;
      if (d.includes(w)) S.push({ l: [1, 2, 3], n: calc + t('<code>equals</code> findet es schon: kein Duplikat.', '<code>equals</code> finds it already: no duplicate.'), s: pic(i, 'bad', w) });
      else { const col = d.length; d.push(w); S.push({ l: col ? [1, 2, 5] : [1, 5], n: calc + (col ? t(`<b>Kollision</b> mit ${escN(d.slice(0, -1).join(', '))}. <code>equals</code> sagt: verschieden, also dazulegen.`, `<b>Collision</b> with ${escN(d.slice(0, -1).join(', '))}. <code>equals</code> says: different, so add it.`) : t('Schublade leer, direkt hinein.', 'Drawer empty, straight in.')), s: pic(i, 'hot', w) }); } }
    return S;
  }
};
const baum = {
  inputs: [{ k: 'a', label: { de: 'Einfügen', en: 'Insert' }, def: '50, 30, 70, 20, 40, 60, 80', w: 28, parse: (s) => ints(s, 0, 999, 10), hint: { de: 'Bitte 1 bis 10 Zahlen von 0 bis 999, mit Komma getrennt. Sortiert eingeben zeigt die Entartung.', en: 'Please enter 1 to 10 numbers from 0 to 999, separated by commas. Enter them sorted to see the tree degenerate.' } }, { k: 'x', label: { de: 'Suchen', en: 'Search' }, def: '60', w: 6, parse: (s) => /^\s*\d{1,3}\s*$/.test(s) ? +s : null, hint: { de: 'Bitte eine Zahl von 0 bis 999 suchen.', en: 'Please search for a number from 0 to 999.' } }],
  code: 'while (k != null) {\n    if (x == k.wert) return true;\n    k = x < k.wert ? k.links : k.rechts;\n}\nreturn false;',
  build({ a, x }, t) {
    const S = [], N = []; let root = null; const uniq = [...new Set(a)].sort((p, q) => p - q), gap = Math.min(70, (W - 60) / Math.max(1, uniq.length - 1)), X = (n) => W / 2 + (uniq.indexOf(n.v) - (uniq.length - 1) / 2) * gap;
    let D = 0; { let r = null; const ins = (n, v, d) => { D = Math.max(D, d); if (!n) return { v }; if (v < n.v) n.l = ins(n.l, v, d + 1); else if (v > n.v) n.r = ins(n.r, v, d + 1); return n; }; for (const v of a) r = ins(r, v, 0); }
    const Y = (n) => 24 + n.d * 44, pic = (path = [], cls = 'vhot', nu = null) => svg(50 + D * 44, N.filter((n) => n.p).map((n) => line(X(n.p), Y(n.p) + 14, X(n), Y(n) - 14, 'vtree' + (path.includes(n) ? ' on' : ''), false)).join('') + N.map((n) => { const g = box(-19, -14, 38, 28, 'vb ' + (n === path.at(-1) ? cls : path.includes(n) ? 'vpath' : 'vobj'), 14) + tx(0, 5, n.v, 'vm', 'middle'); return at('n' + n.v, X(n), Y(n), n === nu && n.p ? fly(X(n.p) - X(n), Y(n.p) - Y(n), g) : g); }).join(''), t('Suchbaum', 'Search tree'));
    for (const v of a) { const path = []; let n = root, dup = false; while (n) { path.push(n); if (n.v === v) { dup = true; break; } const nx = v < n.v ? n.l : n.r; if (!nx) break; n = nx; }
      if (dup) { S.push({ n: t(`${v} ist schon im Baum.`, `${v} is already in the tree.`), s: pic(path) }); continue; }
      const m = { v, d: path.length, p: path.at(-1) || null }; if (m.p) m.p[v < m.p.v ? 'l' : 'r'] = m; else root = m; N.push(m);
      const way = path.map((q) => `${v} ${v < q.v ? '&lt;' : '&gt;'} ${q.v}`).join(', '); path.push(m);
      S.push({ n: t(`${v} einfügen: `, `Insert ${v}: `) + (way ? way + '.' : t('wird die Wurzel.', 'becomes the root.')), s: pic(path, 'vhot', m) }); }
    const path = []; let n = root, k = 0; while (n) { path.push(n); k++; if (n.v === x) { S.push({ l: [2], n: t(`Suche ${x}: gefunden nach ${k} Vergleich${k > 1 ? 'en' : ''}.`, `Search ${x}: found after ${k} comparison${k > 1 ? 's' : ''}.`), s: pic([...path], 'vgreen') }); return S; }
      S.push({ l: [3], n: t(`Suche ${x}: ${x} ${x < n.v ? '&lt;' : '&gt;'} ${n.v}, also ${x < n.v ? 'links' : 'rechts'} weiter.`, `Search ${x}: ${x} ${x < n.v ? '&lt;' : '&gt;'} ${n.v}, so go ${x < n.v ? 'left' : 'right'}.`), s: pic([...path]) }); n = x < n.v ? n.l : n.r; }
    S.push({ l: [5], n: t(`Hier hört der Ast auf: ${x} ist nicht im Baum. ${k} Vergleiche statt ${N.length}.`, `The branch ends here: ${x} is not in the tree. ${k} comparisons for ${N.length} values.`).replace(` statt ${N.length}`, ` bei ${N.length} Werten`), s: pic([...path], 'vbadb') });
    return S;
  }
};
const ausnahme = {
  inputs: [{ k: 'g', label: { de: 'Temperatur g', en: 'Temperature g' }, def: '300', options: [['180', { de: '180  (geht gut)', en: '180  (fine)' }], ['300', { de: '300  (ZuHeissException)', en: '300  (ZuHeissException)' }], ['-5', { de: '-5  (IllegalArgumentException)', en: '-5  (IllegalArgumentException)' }]] }],
  code: (v) => `try {\n    Ofen.heize(${v.g});\n    System.out.println("ok");\n} catch (ZuHeissException e) {\n    System.out.println("Warnung");\n} finally {\n    System.out.println("Ofen aus");\n}\nSystem.out.println("weiter");`,
  build({ g }, t) {
    const out = []; const pic = (on, bad) => { const B = [['try', 20], ['catch', 155], ['finally', 290], [t('danach', 'after'), 425]]; let b = ''; B.forEach(([n, x], i) => { b += box(x, 26, 112, 44, 'vb ' + (on === i ? bad ? 'vbadb' : 'vhot' : '')) + tx(x + 56, 53, n, 'vm vbold', 'middle'); if (i) b += line(x - 21, 48, x - 3, 48); }); b += at('cur', B[on][1] + 56, 18, tx(0, 0, '▼', bad ? 'vbad' : 'vp', 'middle'));
      b += box(20, 92, W - 40, 30, 'vb vcons') + tx(32, 112, '> ' + (out.join('  |  ') || ''), 'vm'); return svg(134, b, 'try catch finally'); };
    const S = [{ l: [2], n: t('Der Ofen wird eingeschaltet.', 'The oven is switched on.'), s: pic(0) }]; const say = (l, x, n, k) => { out.push(x); S.push({ l, n, s: pic(k) }); };
    if (g === '180') { say([3], 'ok', t('Keine Exception: Der try-Block läuft zu Ende, <code>catch</code> wird übersprungen.', 'No exception: the try block runs to the end, <code>catch</code> is skipped.'), 0); say([7], 'Ofen aus', t('<code>finally</code> läuft immer.', '<code>finally</code> always runs.'), 2); say([9], 'weiter', t('Das Programm geht normal weiter.', 'The program continues normally.'), 3); }
    if (g === '300') { S.push({ l: [2], n: t('<b>Rauchmelder:</b> <code>heize</code> wirft eine ZuHeissException. „ok“ wird nie ausgegeben.', '<b>Smoke alarm:</b> <code>heize</code> throws a ZuHeissException. “ok” is never printed.'), s: pic(0, 1) }); say([4, 5], 'Warnung', t('Der Typ passt, dieser Block ist zuständig.', 'The type matches, this block is responsible.'), 1); say([7], 'Ofen aus', t('<code>finally</code> läuft immer.', '<code>finally</code> always runs.'), 2); say([9], 'weiter', t('Der Fehler ist behandelt, es geht normal weiter.', 'The error is handled, things continue normally.'), 3); }
    if (g === '-5') { S.push({ l: [2], n: t('<code>heize</code> wirft eine IllegalArgumentException.', '<code>heize</code> throws an IllegalArgumentException.'), s: pic(0, 1) }); S.push({ l: [4], n: t('Der Typ passt nicht: <code>catch (ZuHeissException e)</code> ist nicht zuständig.', 'The type does not match: <code>catch (ZuHeissException e)</code> is not responsible.'), s: pic(1, 1) }); say([7], 'Ofen aus', t('<code>finally</code> läuft trotzdem.', '<code>finally</code> runs anyway.'), 2); S.push({ l: [8], n: t('Danach fliegt die Exception weiter zum Aufrufer. „weiter“ erscheint nicht.', 'Then the exception flies on to the caller. “weiter” does not appear.'), s: pic(3, 1) }); }
    return S;
  }
};
export default { objekte, konstruktor, zugriff, dispatch, statisch, liste, stapel, hash, baum, ausnahme };
