import { svg, tx, box, line, cells, memory, ref, orchid, muffin, ints, W } from './viz-core.js';
const int = (min, max) => (s) => /^\s*-?\d{1,11}\s*$/.test(s) && +s >= min && +s <= max ? +s : null;
const c = (s) => `<code>${s}</code>`;

const quersumme = {
  inputs: [{ k: 'n', label: { de: 'Zahl n', en: 'Number n' }, def: '4711', parse: int(0, 999999999), hint: { de: 'Bitte eine ganze Zahl von 0 bis 999999999.', en: 'Please enter a whole number from 0 to 999999999.' } }],
  code: 'int q = 0;\nwhile (n > 0) {\n    q += n % 10;\n    n /= 10;\n}\nreturn q;',
  build({ n }, t) {
    const S = []; let q = 0; const start = String(n), gone = [];
    const pic = (n, hot) => { const d = n === 0 && gone.length ? [] : [...String(n)]; const w = 38;
      return svg(130, tx(16, 30, 'n', 'vm vbold') + (d.length ? cells(d, 40, 44, { w, idx: false, mark: hot ? { [d.length - 1]: 'hot' } : {} }) : tx(40, 66, '0', 'vm')) + tx(400, 30, 'q', 'vm vbold') + box(400, 44, 120, 34, 'cell hot2') + tx(460, 66, q, 'vm', 'middle') + tx(16, 112, gone.length ? gone.join(' + ') + ' = ' + q : '', 'vm'), `n = ${n}, q = ${q}`); };
    S.push({ l: [1], n: t(`Start: n = ${start}, die Schüssel q ist leer.`, `Start: n = ${start}, the bowl q is empty.`), s: pic(n) });
    while (n > 0) {
      const d = n % 10; q += d; gone.push(d);
      S.push({ l: [2, 3], n: `${c(`${n} % 10 = ${d}`)}. ` + t(`Letzte Ziffer in die Schüssel: q = ${q}.`, `Last digit into the bowl: q = ${q}.`), s: pic(n, true) });
      const m = Math.trunc(n / 10); S.push({ l: [4], n: `${c(`${n} / 10 = ${m}`)}. ` + t('Die letzte Ziffer fällt weg.', 'The last digit drops off.'), s: pic(m) }); n = m;
    }
    S.push({ l: [2, 6], n: t(`n ist 0, die Schleife endet. Ergebnis: <b>${q}</b>.`, `n is 0, the loop ends. Result: <b>${q}</b>.`), s: pic(0) });
    return S;
  }
};

const shortcircuit = {
  inputs: [
    { k: 'a', label: { de: 'Array a', en: 'Array a' }, def: 'null', options: [['null', 'null'], ['leer', { de: 'leer {}', en: 'empty {}' }], ['voll', '{5, 8}']] },
    { k: 'op', label: { de: 'Operator', en: 'Operator' }, def: '&&', options: [['&&', '&&'], ['&', '&']] }],
  code: (v) => `if (a != null ${v.op} a.length > 0) {\n    System.out.println(a[0]);\n}`,
  build({ a, op }, t) {
    const L = a !== 'null', len = { null: 0, leer: 0, voll: 2 }[a], R = len > 0, skip = !L && op === '&&', boom = !L && op === '&';
    const pic = (k) => { const st = (x) => x === null ? '?' : String(x);
      const l = k > 0 ? L : null, r = k > 1 ? (skip ? null : R) : null;
      return svg(150, box(20, 40, 170, 50, 'vb ' + (k === 1 ? 'vhot' : '')) + tx(105, 70, 'a != null', 'vm', 'middle') + tx(230, 71, op, 'vm vbold', 'middle') +
        box(270, 40, 190, 50, 'vb ' + (k > 1 && skip ? 'vdim' : k === 2 ? 'vhot' : '')) + tx(365, 70, 'a.length > 0', 'vm', 'middle') + tx(105, 116, st(l), l === false ? 'vm vbad' : 'vm vok', 'middle') +
        tx(365, 116, k > 1 ? skip ? t('nicht ausgewertet', 'not evaluated') : boom ? 'NullPointerException' : st(r) : '?', k > 1 && (boom || r === false) ? 'vm vbad' : 'vm vok', 'middle') + tx(20, 24, 'a = ' + { null: 'null', leer: '{}', voll: '{5, 8}' }[a], 'vm'), 'a != null ' + op + ' a.length > 0'); };
    return [
      { l: [1], n: t('Java wertet von links nach rechts aus.', 'Java evaluates from left to right.'), s: pic(0) },
      { l: [1], n: t(`Linke Seite: ${c('a != null')} ist <b>${L}</b>.`, `Left side: ${c('a != null')} is <b>${L}</b>.`), s: pic(1) },
      { l: [1], n: skip ? t('Links ist false, also steht das Ergebnis fest. <code>&amp;&amp;</code> schaut rechts gar nicht mehr nach: kein Absturz.', 'Left is false, so the result is settled. <code>&amp;&amp;</code> never looks right: no crash.')
        : boom ? t('<code>&amp;</code> wertet immer beide Seiten aus. <code>null.length</code> gibt es nicht: <b>NullPointerException</b>.', '<code>&amp;</code> always evaluates both sides. <code>null.length</code> does not exist: <b>NullPointerException</b>.')
        : t(`Rechte Seite: ${c(`${len} &gt; 0`)} ist <b>${R}</b>. Ergebnis: <b>${R}</b>${R ? ', ausgegeben wird 5' : ', es wird nichts ausgegeben'}.`, `Right side: ${c(`${len} &gt; 0`)} is <b>${R}</b>. Result: <b>${R}</b>${R ? ', 5 is printed' : ', nothing is printed'}.`), s: pic(2) }];
  }
};

const pot = (tone) => (x, y) => orchid(x, y, 56, tone);
const alias = {
  code: 'int x = 5;\nint y = x;\ny = 9;\nint[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 99;\na = new int[] {7, 7};',
  build(_, t) {
    const A = (v, m) => ({ id: 'A', title: 'int[3]', cells: v, mark: m, icon: pot('o1') }), B = { id: 'B', title: 'int[2]', cells: [7, 7], icon: pot('o2') };
    const m = (vars, o = []) => memory([{ name: 'main', vars }], o, t);
    return [
      { l: [1], n: t('<code>int</code> ist primitiv: Der Wert 5 liegt direkt in der Variablen.', '<code>int</code> is primitive: the value 5 sits directly in the variable.'), s: m([['x', 5, 1]]) },
      { l: [2], n: t('Der <b>Wert</b> wird kopiert.', 'The <b>value</b> is copied.'), s: m([['x', 5], ['y', 5, 1]]) },
      { l: [3], n: t('y ändert sich, x nicht.', 'y changes, x does not.'), s: m([['x', 5], ['y', 9, 1]]) },
      { l: [4], n: t('Das Array ist der Blumentopf im Heap. In <code>a</code> steht nur, wo er steht.', 'The array is the flower pot on the heap. <code>a</code> only holds where it is.'), s: m([['x', 5], ['y', 9], ['a', ref('A'), 1]], [A([1, 2, 3])]) },
      { l: [5], n: t('Die <b>Adresse</b> wird kopiert: ein zweites Schild am selben Topf. <code>a == b</code> ist true.', 'The <b>address</b> is copied: a second tag on the same pot. <code>a == b</code> is true.'), s: m([['x', 5], ['y', 9], ['a', ref('A')], ['b', ref('A'), 1]], [A([1, 2, 3])]) },
      { l: [6], n: t('Über <code>b</code> geändert, über <code>a</code> sichtbar: <code>a[0]</code> ist jetzt 99.', 'Changed through <code>b</code>, visible through <code>a</code>: <code>a[0]</code> is now 99.'), s: m([['x', 5], ['y', 9], ['a', ref('A')], ['b', ref('A')]], [A([99, 2, 3], { 0: 'hot' })]) },
      { l: [7], n: t('Nur das Schild <code>a</code> wird umgehängt. <code>b</code> bleibt am alten Topf, <code>a == b</code> ist false.', 'Only the tag <code>a</code> is re-tied. <code>b</code> stays on the old pot, <code>a == b</code> is false.'), s: m([['x', 5], ['y', 9], ['a', ref('B'), 1], ['b', ref('A')]], [A([99, 2, 3]), B]) }];
  }
};

const arrayshift = {
  inputs: [{ k: 'a', label: { de: 'Blech (0 = verbrannt)', en: 'Tray (0 = burnt)' }, def: '5, 0, 3, 0, 0, 8', w: 24, parse: (s) => ints(s, 0, 99, 10), hint: { de: 'Bitte 1 bis 10 Zahlen von 0 bis 99, mit Komma getrennt.', en: 'Please enter 1 to 10 numbers from 0 to 99, separated by commas.' } }],
  code: 'int schreibe = 0;\nfor (int lese = 0; lese < a.length; lese++) {\n    if (a[lese] != 0) {\n        a[schreibe] = a[lese];\n        schreibe++;\n    }\n}\nwhile (schreibe < a.length) a[schreibe++] = 0;',
  build({ a: src }, t) {
    const a = [...src], S = [], w = 52; let k = 0;
    const pic = (r, hot = {}, wr = k) => { const below = {}; if (r !== null && r < a.length) (below[r] ||= {})[0] = 'lese'; if (wr < a.length) (below[wr] ||= {})[1] = 'schreibe';
      return svg(170, a.map((v, i) => muffin(20 + i * w + 24, 30, v ? 'm1' : 'm0')).join('') + cells(a, 20, 72, { w, mark: hot, below }), a.join(', ')); };
    S.push({ l: [1], n: t('Graue Muffins (0) sind verbrannt und sollen weg.', 'Grey muffins (0) are burnt and must go.'), s: pic(0) });
    for (let r = 0; r < a.length; r++) {
      if (a[r] === 0) { S.push({ l: [2, 3], n: t(`a[${r}] ist 0: überspringen, <code>schreibe</code> bleibt auf ${k}.`, `a[${r}] is 0: skip it, <code>schreibe</code> stays at ${k}.`), s: pic(r, { [r]: 'bad' }) }); continue; }
      a[k] = a[r]; S.push({ l: [3, 4, 5], n: t(`a[${r}] = ${a[r]} rückt auf Platz ${k}. Danach ist <code>schreibe</code> = ${k + 1}.`, `a[${r}] = ${a[r]} moves to place ${k}. After that <code>schreibe</code> = ${k + 1}.`), s: pic(r, { [r]: 'hot2', [k]: 'hot' }) }); k++;
    }
    const good = k; for (let i = k; i < a.length; i++) a[i] = 0;
    S.push({ l: [8], n: t(`Der Rest wird mit 0 aufgefüllt. ${good} gute Muffins, ein Durchlauf, kein zweites Array: O(n).`, `The rest is filled with 0. ${good} good muffins, one pass, no second array: O(n).`), s: pic(null, Object.fromEntries(a.map((_, i) => [i, i < good ? 'ok' : ''])), 99) });
    return S;
  }
};

const uebergabe = {
  code: 'static void backe(int n, int[] blech) {\n    n = 99;\n    blech[0] = 42;\n    blech = new int[] {0, 0};\n}\n\nint x = 5;\nint[] a = {1, 2};\nbacke(x, a);\nSystem.out.println(x + " " + a[0]);',
  build(_, t) {
    const A = (v, h) => ({ id: 'A', title: 'int[2]', cells: v, mark: h ? { 0: 'hot' } : {}, icon: (x, y) => muffin(x, y - 22) }), B = (dim) => ({ id: 'B', title: 'int[2]', cells: [0, 0], dim });
    const main = { name: 'main', vars: [['x', 5], ['a', ref('A')]] }, m = (v, o) => memory(v ? [main, { name: 'backe', vars: v }] : [main], o, t);
    return [
      { l: [7, 8], n: t('Vor dem Aufruf: x enthält 5, a zeigt auf das Blech.', 'Before the call: x holds 5, a points to the tray.'), s: m(null, [A([1, 2])]) },
      { l: [1, 9], n: t('Neuer Rahmen. Beide Parameter sind <b>Kopien</b>: n die Kopie der 5, <code>blech</code> die Kopie der Adresse.', 'New frame. Both parameters are <b>copies</b>: n is a copy of 5, <code>blech</code> a copy of the address.'), s: m([['n', 5, 1], ['blech', ref('A'), 1]], [A([1, 2])]) },
      { l: [2], n: t('Nur die Kopie n ändert sich. x bleibt 5.', 'Only the copy n changes. x stays 5.'), s: m([['n', 99, 1], ['blech', ref('A')]], [A([1, 2])]) },
      { l: [3], n: t('Beide zeigen auf dasselbe Blech. Der Aufrufer sieht die 42.', 'Both point to the same tray. The caller sees the 42.'), s: m([['n', 99], ['blech', ref('A')]], [A([42, 2], 1)]) },
      { l: [4], n: t('Nur das eigene Schild <code>blech</code> wird umgehängt. a merkt davon nichts.', 'Only its own tag <code>blech</code> is re-tied. a does not notice.'), s: m([['n', 99], ['blech', ref('B'), 1]], [A([42, 2]), B()]) },
      { l: [5, 10], n: t('Der Rahmen ist weg, das zweite Blech unerreichbar (Garbage Collector). Ausgabe: <b>5 42</b>.', 'The frame is gone, the second tray unreachable (garbage collector). Output: <b>5 42</b>.'), s: m(null, [A([42, 2]), B(true)]) }];
  }
};

const castbits = {
  inputs: [{ k: 'n', label: { de: 'int-Wert', en: 'int value' }, def: '200', parse: int(-2147483648, 2147483647), hint: { de: 'Bitte eine ganze Zahl im int-Bereich.', en: 'Please enter a whole number in the int range.' } }, { k: 'to', label: { de: 'Ziel', en: 'Target' }, def: 'byte', options: [['byte', 'byte'], ['short', 'short']] }],
  code: (v) => `int n = ${(v.n || '').trim() || 0};\n${v.to} k = (${v.to}) n;`,
  build({ n, to }, t) {
    const N = to === 'byte' ? 8 : 16, res = to === 'byte' ? n << 24 >> 24 : n << 16 >> 16, bits = (n >>> 0).toString(2).padStart(32, '0'), low = bits.slice(32 - N), u = parseInt(low, 2);
    const pic = (k) => { let b = tx(18, 22, 'int', 'vm vbold') + tx(W - 18, 22, n, 'vm vbold', 'end');
      [...bits].forEach((x, i) => { const px = 18 + i * 16 + Math.floor(i / 8) * 4, cut = i < 32 - N; b += box(px, 32, 15, 26, 'cell ' + (k > 0 ? cut ? 'vdim' : i === 32 - N && k > 1 ? 'hot' : 'hot2' : ''), 2) + tx(px + 7.5, 50, x, 'vsm' + (k > 0 && cut ? ' vfade' : ''), 'middle'); });
      if (k > 1) b += tx(18, 92, to, 'vm vbold') + tx(18, 114, `${low[0] === '1' ? `${u} - ${2 ** N} = ` : ''}${res}`, 'vm') + tx(W - 18, 92, res, 'vm vbold', 'end');
      return svg(126, b, `${bits} → ${res}`); };
    return [
      { l: [1], n: t(`${n} als int: 32 Bit im Zweierkomplement.`, `${n} as int: 32 bits in two’s complement.`), s: pic(0) },
      { l: [2], n: t(`Der Cast behält nur die unteren ${N} Bit. Der Rest läuft über.`, `The cast keeps only the lower ${N} bits. The rest spills over.`), s: pic(1) },
      { l: [2], n: (low[0] === '1' ? t(`Das vorderste Bit ist jetzt 1 und zählt negativ: ${u} - ${2 ** N} = <b>${res}</b>.`, `The first bit is now 1 and counts as negative: ${u} - ${2 ** N} = <b>${res}</b>.`) : t(`Das vorderste Bit ist 0, der Wert ist <b>${res}</b>.`, `The first bit is 0, the value is <b>${res}</b>.`)) + ' ' + (res === n ? t('Hier geht nichts verloren.', 'Nothing is lost here.') : t('Kein Fehler, keine Warnung.', 'No error, no warning.')), s: pic(2) }];
  }
};

const SORTED = [3, 7, 12, 19, 28, 31, 42, 56, 64, 80];
const binsuche = {
  inputs: [{ k: 'x', label: { de: 'Gesucht', en: 'Search for' }, def: '42', parse: int(-999, 999), hint: { de: 'Bitte eine ganze Zahl von -999 bis 999.', en: 'Please enter a whole number from -999 to 999.' } }],
  code: 'int links = 0, rechts = a.length - 1;\nwhile (links <= rechts) {\n    int mitte = links + (rechts - links) / 2;\n    if (a[mitte] == x) return mitte;\n    if (a[mitte] < x) links = mitte + 1;\n    else              rechts = mitte - 1;\n}\nreturn -1;',
  build({ x }, t) {
    const S = []; let l = 0, r = SORTED.length - 1, k = 0;
    const pic = (m, cls) => { const mark = {}, below = {}; SORTED.forEach((_, i) => { if (i < l || i > r) mark[i] = 'vdim'; }); if (m !== null) { mark[m] = cls; (below[m] ||= {})[1] = 'mitte'; } if (l < SORTED.length) (below[l] ||= {})[0] = 'links'; if (r >= 0) (below[r] ||= {})[2] = 'rechts'; return svg(130, cells(SORTED, 10, 28, { w: 54, mark, below }), `links ${l}, rechts ${r}`); };
    S.push({ l: [1], n: t(`Zehn Orchideen, nach Höhe sortiert. Gesucht: ${x}.`, `Ten orchids sorted by height. Searching for ${x}.`), s: pic(null) });
    while (l <= r) {
      const m = l + Math.trunc((r - l) / 2); k++;
      if (SORTED[m] === x) { S.push({ l: [3, 4], n: t(`mitte = ${m}, a[${m}] = ${x}: <b>gefunden</b> nach ${k} Vergleich${k > 1 ? 'en' : ''}.`, `mitte = ${m}, a[${m}] = ${x}: <b>found</b> after ${k} comparison${k > 1 ? 's' : ''}.`), s: pic(m, 'ok') }); return S; }
      const less = SORTED[m] < x; S.push({ l: [3, less ? 5 : 6], n: t(`mitte = ${m}, a[${m}] = ${SORTED[m]} ist zu ${less ? 'klein' : 'groß'}: ${less ? `links = ${m + 1}` : `rechts = ${m - 1}`}.`, `mitte = ${m}, a[${m}] = ${SORTED[m]} is too ${less ? 'small' : 'large'}: ${less ? `links = ${m + 1}` : `rechts = ${m - 1}`}.`), s: pic(m, 'hot') });
      if (less) l = m + 1; else r = m - 1;
    }
    S.push({ l: [2, 8], n: t(`links = ${l} und rechts = ${r} haben sich überkreuzt: ${x} ist nicht dabei, Rückgabe <b>-1</b>.`, `links = ${l} and rechts = ${r} have crossed: ${x} is not there, return <b>-1</b>.`), s: pic(null) });
    return S;
  }
};

const bubble = {
  inputs: [{ k: 'a', label: { de: 'Höhen in cm', en: 'Heights in cm' }, def: '40, 25, 60, 15, 35', w: 24, parse: (s) => ints(s, 1, 99, 7), hint: { de: 'Bitte 1 bis 7 Zahlen von 1 bis 99, mit Komma getrennt.', en: 'Please enter 1 to 7 numbers from 1 to 99, separated by commas.' } }],
  code: 'for (int i = 0; i < a.length - 1; i++) {\n    for (int j = 0; j < a.length - 1 - i; j++) {\n        if (a[j] > a[j + 1]) {\n            int h = a[j]; a[j] = a[j + 1]; a[j + 1] = h;\n        }\n    }\n}',
  build({ a: src }, t) {
    const a = [...src], S = [], w = 74, n = a.length; let done = n;
    const pic = (j, cls) => { const mark = {}; a.forEach((_, i) => { if (i >= done) mark[i] = 'ok'; }); if (j !== null) mark[j] = mark[j + 1] = cls; return svg(200, a.map((v, i) => orchid(24 + i * w + 35, 138, 40 + v * 0.9, i >= done ? 'o2' : 'o1')).join('') + cells(a, 24, 146, { w, idx: false, mark }), a.join(', ')); };
    S.push({ l: [1], n: t('Die höchste Orchidee wandert in jedem Durchgang ganz nach rechts.', 'In every pass the tallest orchid travels all the way to the right.'), s: pic(null) });
    let cmp = 0, sw = 0;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        cmp++; const s = a[j] > a[j + 1], x = a[j], y = a[j + 1];
        if (s) { [a[j], a[j + 1]] = [y, x]; sw++; }
        S.push({ l: s ? [3, 4] : [3], n: t(`i = ${i}, j = ${j}: ${x} &gt; ${y}? ${s ? '<b>Ja, tauschen.</b>' : 'Nein, stehen lassen.'}`, `i = ${i}, j = ${j}: ${x} &gt; ${y}? ${s ? '<b>Yes, swap.</b>' : 'No, leave them.'}`), s: pic(j, s ? 'hot' : 'hot2') });
      }
      done = n - 1 - i;
    }
    done = 0; S.push({ l: [7], n: t(`Sortiert. ${cmp} Vergleiche, ${sw} Vertauschungen.`, `Sorted. ${cmp} comparisons, ${sw} swaps.`), s: pic(null) });
    return S;
  }
};

const rekursion = {
  inputs: [{ k: 'f', label: { de: 'Methode', en: 'Method' }, def: 'fak', options: [['fak', { de: 'fakultaet (Stapel)', en: 'fakultaet (stack)' }], ['fib', { de: 'fib (Aufrufbaum)', en: 'fib (call tree)' }]] }, { k: 'n', label: 'n', def: '4', w: 5, parse: int(0, 5), hint: { de: 'Bitte eine Zahl von 0 bis 5, damit der Baum lesbar bleibt.', en: 'Please enter a number from 0 to 5 so the tree stays readable.' } }],
  code: (v) => v.f === 'fib' ? 'static int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}' : 'static int fakultaet(int n) {\n    if (n <= 1) return 1;\n    return n * fakultaet(n - 1);\n}',
  build({ f, n }, t) { return f === 'fib' ? fibTree(n, t) : factorial(n, t); }
};
function factorial(n, t) {
  const S = [], st = [], H = 44 + Math.max(n, 1) * 42, fact = (k) => k <= 1 ? 1 : k * fact(k - 1);
  const pic = (ret) => svg(H, st.map((k, i) => { const w = 300 - i * 34, x = 150 - w / 2 + 10, y = H - 46 - i * 42, top = i === st.length - 1; return box(x, y, w, 36, 'vb ' + (top ? ret !== undefined ? 'vgreen' : 'vhot' : 'vframe'), 8) + tx(160, y + 23, `fakultaet(${k})`, 'vm', 'middle') + tx(340, y + 23, top && ret !== undefined ? '→ ' + ret : k > 1 ? t(`wartet auf fakultaet(${k - 1})`, `waiting for fakultaet(${k - 1})`) : '', top && ret !== undefined ? 'vm vok vbold' : 'vs'); }).join('') || '', t('Aufrufstapel', 'Call stack'));
  const go = (k) => {
    st.push(k); S.push({ l: [1], n: t(`Neuer Boden auf der Torte: Rahmen mit n = ${k}.`, `A new tier on the cake: a frame with n = ${k}.`), s: pic() });
    if (k <= 1) { S.push({ l: [2], n: t('<b>Basisfall:</b> Rückgabe 1, ab jetzt geht es wieder abwärts.', '<b>Base case:</b> return 1, from here on the stack shrinks.'), s: pic(1) }); st.pop(); return; }
    go(k - 1); S.push({ l: [3], n: `${c(`${k} * ${fact(k - 1)} = ${fact(k)}`)}. ` + t('Der oberste Rahmen kommt herunter.', 'The top frame comes off.'), s: pic(fact(k)) }); st.pop();
  };
  go(n); S.push({ l: [4], n: t(`Fertig: fakultaet(${n}) = <b>${fact(n)}</b>. Größte Stapelhöhe: ${Math.max(n, 1)}.`, `Done: fakultaet(${n}) = <b>${fact(n)}</b>. Greatest stack depth: ${Math.max(n, 1)}.`), s: svg(80, tx(160, 46, `fakultaet(${n}) = ${fact(n)}`, 'vm vbold vok', 'middle')) });
  return S;
}
function fibTree(n, t) {
  const nodes = [], S = []; let leaf = 0;
  const make = (k, d, p) => { const v = { k, d, p, val: k <= 1 ? k : 0, st: 0 }; nodes.push(v); if (k <= 1) v.x = leaf++; else { const a = make(k - 1, d + 1, v), b = make(k - 2, d + 1, v); v.x = (a.x + b.x) / 2; v.val = a.val + b.val; v.ch = [a, b]; } return v; };
  const root = make(n, 0, null), gap = Math.min(110, (W - 60) / Math.max(1, leaf)), X = (v) => W / 2 + (v.x - (leaf - 1) / 2) * gap, Y = (v) => 26 + v.d * 54, H = 60 + Math.max(...nodes.map((v) => v.d)) * 54;
  const pic = () => svg(H, nodes.filter((v) => v.p && v.st).map((v) => line(X(v.p), Y(v.p) + 14, X(v), Y(v) - 14, 'vtree', false)).join('') + nodes.filter((v) => v.st).map((v) => box(X(v) - 27, Y(v) - 14, 54, 28, 'vb ' + ['', 'vhot', 'vgreen'][v.st], 14) + tx(X(v), Y(v) + 5, v.st === 2 ? `${v.k} → ${v.val}` : `fib ${v.k}`, 'vsm', 'middle')).join(''), t('Aufrufbaum', 'Call tree'));
  const go = (v) => {
    v.st = 1; const depth = nodes.filter((x) => x.st === 1).length;
    S.push({ l: v.k <= 1 ? [2] : [3], n: t(`fib(${v.k}) wird aufgerufen, Stapelhöhe ${depth}.`, `fib(${v.k}) is called, stack depth ${depth}.`) + (v.k <= 1 ? t(` Basisfall: ${v.k}.`, ` Base case: ${v.k}.`) : ''), s: pic() });
    if (v.ch) v.ch.forEach(go); v.st = 2;
    if (v.ch) S.push({ l: [3], n: `${c(`fib(${v.k}) = ${v.ch[0].val} + ${v.ch[1].val} = ${v.val}`)}`, s: pic() });
  };
  go(root); const count = nodes.filter((v) => v.k === 1).length;
  S.push({ l: [4], n: t(`${nodes.length} Aufrufe für fib(${n}) = ${root.val}, allein fib(1) lief ${count}-mal. Das wächst exponentiell.`, `${nodes.length} calls for fib(${n}) = ${root.val}; fib(1) alone ran ${count} time${count === 1 ? '' : 's'}. This grows exponentially.`), s: pic() });
  return S;
}
export default { quersumme, shortcircuit, alias, arrayshift, uebergabe, castbits, binsuche, bubble, rekursion };
