import { svg, tx, box, line, cells, memory, ref, orchid, muffin, ints, W, keyed, at, fly } from './viz-core.js';
const int = (min, max) => (s) => /^\s*-?\d{1,11}\s*$/.test(s) && +s >= min && +s <= max ? +s : null;
const c = (s) => `<code>${s}</code>`;

const quersumme = {
  inputs: [{ k: 'n', label: { de: 'Zahl n', en: 'Number n' }, def: '4711', parse: int(0, 999999999), hint: { de: 'Bitte eine ganze Zahl von 0 bis 999999999.', en: 'Please enter a whole number from 0 to 999999999.' } }],
  code: 'int q = 0;\nwhile (n > 0) {\n    q += n % 10;\n    n /= 10;\n}\nreturn q;',
  build({ n }, t) {
    const S = []; let q = 0; const start = String(n), gone = [];
    const pic = (n, hot, add) => { const d = n === 0 && gone.length ? [] : [...String(n)]; const w = 38;
      return svg(130, tx(16, 30, 'n', 'vm vbold') + (d.length ? cells(d, 40, 44, { w, idx: false, mark: hot ? { [d.length - 1]: 'hot' } : {} }) : tx(40, 66, '0', 'vm')) + tx(400, 30, 'q', 'vm vbold') + box(400, 44, 120, 34, 'cell hot2') + tx(460, 66, q, 'vm', 'middle') + (add === undefined ? '' : fly(40 + (d.length - 1) * w + 17 - 460, -38, tx(460, 104, '+ ' + add, 'vm vp', 'middle'))) + tx(16, 112, gone.length ? gone.join(' + ') + ' = ' + q : '', 'vm'), `n = ${n}, q = ${q}`); };
    S.push({ l: [1], n: t(`Start: n = ${start}, die Schüssel q ist leer.`, `Start: n = ${start}, the bowl q is empty.`), s: pic(n) });
    while (n > 0) {
      const d = n % 10; q += d; gone.push(d);
      S.push({ l: [2, 3], n: `${c(`${n} % 10 = ${d}`)}. ` + t(`Letzte Ziffer in die Schüssel: q = ${q}.`, `Last digit into the bowl: q = ${q}.`), s: pic(n, true, d) });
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
      { l: [2], n: t('Der <b>Wert</b> wird kopiert.', 'The <b>value</b> is copied.'), s: m([['x', 5], ['y', 5, 1, 'main.x']]) },
      { l: [3], n: t('y ändert sich, x nicht.', 'y changes, x does not.'), s: m([['x', 5], ['y', 9, 1]]) },
      { l: [4], n: t('Das Array ist der Blumentopf im Speicher. In <code>a</code> steht nur, wo er steht.', 'The array is the flower pot in memory. <code>a</code> only holds where it is.'), s: m([['x', 5], ['y', 9], ['a', ref('A'), 1]], [A([1, 2, 3])]) },
      { l: [5], n: t('Die <b>Adresse</b> wird kopiert: ein zweites Schild am selben Topf. <code>a == b</code> ist true.', 'The <b>address</b> is copied: a second tag on the same pot. <code>a == b</code> is true.'), s: m([['x', 5], ['y', 9], ['a', ref('A')], ['b', ref('A'), 1, 'main.a']], [A([1, 2, 3])]) },
      { l: [6], n: t('Über <code>b</code> geändert, über <code>a</code> sichtbar: <code>a[0]</code> ist jetzt 99.', 'Changed through <code>b</code>, visible through <code>a</code>: <code>a[0]</code> is now 99.'), s: m([['x', 5], ['y', 9], ['a', ref('A')], ['b', ref('A')]], [A([99, 2, 3], { 0: 'hot' })]) },
      { l: [7], n: t('Nur das Schild <code>a</code> wird umgehängt. <code>b</code> bleibt am alten Topf, <code>a == b</code> ist false.', 'Only the tag <code>a</code> is re-tied. <code>b</code> stays on the old pot, <code>a == b</code> is false.'), s: m([['x', 5], ['y', 9], ['a', ref('B'), 1], ['b', ref('A')]], [A([99, 2, 3]), B]) }];
  }
};

const arrayshift = {
  inputs: [{ k: 'a', label: { de: 'Blech (0 = verbrannt)', en: 'Tray (0 = burnt)' }, def: '5, 0, 3, 0, 0, 8', w: 24, parse: (s) => ints(s, 0, 99, 10), hint: { de: 'Bitte 1 bis 10 Zahlen von 0 bis 99, mit Komma getrennt.', en: 'Please enter 1 to 10 numbers from 0 to 99, separated by commas.' } }],
  code: 'int schreibe = 0;\nfor (int lese = 0; lese < a.length; lese++) {\n    if (a[lese] != 0) {\n        a[schreibe] = a[lese];\n        schreibe++;\n    }\n}\nwhile (schreibe < a.length) a[schreibe++] = 0;',
  build({ a: src }, t) {
    const a = [...src], S = [], w = 52; let k = 0;
    const pic = (r, hot = {}, wr = k, to = null) => { const below = {}; if (r !== null && r < a.length) (below[r] ||= {})[0] = 'lese'; if (wr < a.length) (below[wr] ||= {})[1] = 'schreibe';
      const mv = to !== null && to !== r;
      return svg(170, a.map((v, i) => mv && i === to ? '' : muffin(20 + i * w + 24, 30, v ? 'm1' : 'm0')).join('') + cells(a.map((v, i) => mv && i === to ? '' : v), 20, 72, { w, mark: hot, below }) + (mv ? fly((r - to) * w, 0, muffin(20 + to * w + 24, 30) + tx(20 + to * w + (w - 3) / 2, 94, a[to], 'vm', 'middle')) : ''), a.join(', ')); };
    S.push({ l: [1], n: t('Graue Muffins (0) sind verbrannt und sollen weg.', 'Grey muffins (0) are burnt and must go.'), s: pic(0) });
    for (let r = 0; r < a.length; r++) {
      if (a[r] === 0) { S.push({ l: [2, 3], n: t(`a[${r}] ist 0: überspringen, <code>schreibe</code> bleibt auf ${k}.`, `a[${r}] is 0: skip it, <code>schreibe</code> stays at ${k}.`), s: pic(r, { [r]: 'bad' }) }); continue; }
      a[k] = a[r]; S.push({ l: [3, 4, 5], n: t(`a[${r}] = ${a[r]} rückt auf Platz ${k}. Danach ist <code>schreibe</code> = ${k + 1}.`, `a[${r}] = ${a[r]} moves to place ${k}. After that <code>schreibe</code> = ${k + 1}.`), s: pic(r, { [r]: 'hot2', [k]: 'hot' }, k, k) }); k++;
    }
    const good = k; for (let i = k; i < a.length; i++) a[i] = 0;
    S.push({ l: [8], n: t(`Der Rest wird mit 0 aufgefüllt. ${good} gute Muffins, ein Durchlauf, kein zweites Array.`, `The rest is filled with 0. ${good} good muffins, one pass, no second array.`), s: pic(null, Object.fromEntries(a.map((_, i) => [i, i < good ? 'ok' : ''])), 99) });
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
      { l: [1, 9], n: t('Der Aufruf. Beide Parameter sind <b>Kopien</b>: n die Kopie der 5, <code>blech</code> die Kopie der Adresse.', 'The call. Both parameters are <b>copies</b>: n is a copy of 5, <code>blech</code> a copy of the address.'), s: m([['n', 5, 1, 'main.x'], ['blech', ref('A'), 1, 'main.a']], [A([1, 2])]) },
      { l: [2], n: t('Nur die Kopie n ändert sich. x bleibt 5.', 'Only the copy n changes. x stays 5.'), s: m([['n', 99, 1], ['blech', ref('A')]], [A([1, 2])]) },
      { l: [3], n: t('Beide zeigen auf dasselbe Blech. Der Aufrufer sieht die 42.', 'Both point to the same tray. The caller sees the 42.'), s: m([['n', 99], ['blech', ref('A')]], [A([42, 2], 1)]) },
      { l: [4], n: t('Nur das eigene Schild <code>blech</code> wird umgehängt. a merkt davon nichts.', 'Only its own tag <code>blech</code> is re-tied. a does not notice.'), s: m([['n', 99], ['blech', ref('B'), 1]], [A([42, 2]), B()]) },
      { l: [5, 10], n: t('Die Methode ist fertig, auf das zweite Blech zeigt keine Referenz mehr. Ausgabe: <b>5 42</b>.', 'The method is done, no reference points to the second tray any more. Output: <b>5 42</b>.'), s: m(null, [A([42, 2]), B(true)]) }];
  }
};

const castbits = {
  inputs: [{ k: 'n', label: { de: 'int-Wert', en: 'int value' }, def: '200', parse: int(-2147483648, 2147483647), hint: { de: 'Bitte eine ganze Zahl im int-Bereich.', en: 'Please enter a whole number in the int range.' } }, { k: 'to', label: { de: 'Ziel', en: 'Target' }, def: 'byte', options: [['byte', 'byte'], ['short', 'short']] }],
  code: (v) => `int n = ${(v.n || '').trim() || 0};\n${v.to} k = (${v.to}) n;`,
  build({ n, to }, t) {
    const N = to === 'byte' ? 8 : 16, res = to === 'byte' ? n << 24 >> 24 : n << 16 >> 16, bits = (n >>> 0).toString(2).padStart(32, '0'), low = bits.slice(32 - N), u = parseInt(low, 2);
    const pic = (k) => { let b = tx(18, 22, 'int', 'vm vbold') + tx(W - 18, 22, n, 'vm vbold', 'end');
      [...bits].forEach((x, i) => { const px = 18 + i * 16 + Math.floor(i / 8) * 4, cut = i < 32 - N; b += at('b' + i, px, k > 0 && cut ? 42 : 32, box(0, 0, 15, 26, 'cell ' + (k > 0 ? cut ? 'vdim' : i === 32 - N && k > 1 ? 'hot' : 'hot2' : ''), 2) + tx(7.5, 18, x, 'vsm' + (k > 0 && cut ? ' vfade' : ''), 'middle')); });
      if (k > 1) b += tx(18, 92, to, 'vm vbold') + tx(18, 114, `${low[0] === '1' ? `${u} - ${2 ** N} = ` : ''}${res}`, 'vm') + tx(W - 18, 92, res, 'vm vbold', 'end');
      return svg(126, b, `${bits} → ${res}`); };
    return [
      { l: [1], n: t(`${n} als int: 32 Bit im Zweierkomplement.`, `${n} as int: 32 bits in two’s complement.`), s: pic(0) },
      { l: [2], n: t(`Der Cast behält nur die unteren ${N} Bit. Die vorderen werden abgeschnitten.`, `The cast keeps only the lower ${N} bits. The ones in front are cut off.`), s: pic(1) },
      { l: [2], n: (low[0] === '1' ? t(`Das vorderste Bit ist jetzt 1 und zählt negativ: ${u} - ${2 ** N} = <b>${res}</b>.`, `The first bit is now 1 and counts as negative: ${u} - ${2 ** N} = <b>${res}</b>.`) : t(`Das vorderste Bit ist 0, der Wert ist <b>${res}</b>.`, `The first bit is 0, the value is <b>${res}</b>.`)) + ' ' + (res === n ? t('Hier geht nichts verloren.', 'Nothing is lost here.') : t('Kein Fehler, keine Warnung.', 'No error, no warning.')), s: pic(2) }];
  }
};

const SORTED = [3, 7, 12, 19, 28, 31, 42, 56, 64, 80];
const binsuche = {
  inputs: [{ k: 'x', label: { de: 'Gesucht', en: 'Search for' }, def: '42', parse: int(-999, 999), hint: { de: 'Bitte eine ganze Zahl von -999 bis 999.', en: 'Please enter a whole number from -999 to 999.' } }],
  code: 'int links = 0, rechts = a.length - 1;\nwhile (links <= rechts) {\n    int mitte = (links + rechts) / 2;\n    if (a[mitte] == x) return mitte;\n    if (a[mitte] < x) links = mitte + 1;\n    else              rechts = mitte - 1;\n}\nreturn -1;',
  build({ x }, t) {
    const S = []; let l = 0, r = SORTED.length - 1, k = 0;
    const pic = (m, cls) => { const mark = {}, below = {}; SORTED.forEach((_, i) => { if (i < l || i > r) mark[i] = 'vdim'; }); if (m !== null) { mark[m] = cls; (below[m] ||= {})[1] = 'mitte'; } if (l < SORTED.length) (below[l] ||= {})[0] = 'links'; if (r >= 0) (below[r] ||= {})[2] = 'rechts'; return svg(206, SORTED.map((v, i) => orchid(35 + i * 54, 78, 34 + v * 0.5, i < l || i > r ? 'o0' : i === m && cls === 'ok' ? 'o2' : 'o1')).join('') + cells(SORTED, 10, 102, { w: 54, mark, below }), `links ${l}, rechts ${r}`); };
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
  code: 'for (int i = 0; i < a.length - 1; i++) {\n    for (int j = 0; j < a.length - 1 - i; j++) {\n        if (a[j] > a[j + 1]) {\n            int h = a[j];\n            a[j] = a[j + 1];\n            a[j + 1] = h;\n        }\n    }\n}',
  build({ a: src }, t) {
    const a = src.map((v, id) => ({ v, id })), S = [], n = a.length, w = Math.min(104, 520 / n), x0 = (W - n * w) / 2, m = (w - 3) / 2; let done = n;
    // every orchid keeps its key (id), so the picture shows it walking to its new place; drawn in id order
    const pic = (j, cls, swap) => svg(222, a.map((o, i) => ({ ...o, i })).sort((p, q) => p.id - q.id).map(({ v, id, i }) => at('o' + id, x0 + i * w, 0, orchid(m, 138, 40 + v * 0.9, i >= done ? 'o2' : 'o1') + box(0, 146, w - 3, 34, 'cell ' + (i >= done ? 'ok' : j !== null && (i === j || i === j + 1) ? cls : ''), 4) + tx(m, 168, v, 'vm', 'middle'), swap && i === j + 1 ? 'data-arc="-22"' : '')).join('') +
      (j === null ? '' : at('j', x0 + j * w, 0, tx(m, 200, '↑ j', 'vp', 'middle') + tx(m + w, 200, '↑ j + 1', 'vp', 'middle'))), a.map((o) => o.v).join(', '));
    S.push({ l: [1], n: t('Die höchste Orchidee wandert in jedem Durchgang ganz nach rechts.', 'In every pass the tallest orchid travels all the way to the right.'), s: pic(null) });
    let cmp = 0, sw = 0;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        const x = a[j].v, y = a[j + 1].v, s = x > y; cmp++;
        S.push({ l: [3], n: t(`i = ${i}, j = ${j}: ${x} &gt; ${y}? ${s ? '<b>Ja</b>, also tauschen.' : 'Nein, stehen lassen.'}`, `i = ${i}, j = ${j}: ${x} &gt; ${y}? ${s ? '<b>Yes</b>, so swap.' : 'No, leave them.'}`), s: pic(j, 'hot2') });
        if (s) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; sw++; S.push({ l: [4, 5, 6], n: t(`Tausch Nr. ${sw}: ${y} steht jetzt vor ${x}. <code>h</code> hat die ${x} so lange aufbewahrt.`, `Swap no. ${sw}: ${y} now stands before ${x}. <code>h</code> kept the ${x} in the meantime.`), s: pic(j, 'hot', true) }); }
      }
      done = n - 1 - i;
    }
    done = 0; S.push({ l: [9], n: t(`Sortiert. ${cmp} Vergleiche, ${sw} Vertauschungen.`, `Sorted. ${cmp} comparisons, ${sw} swaps.`), s: pic(null) });
    return S;
  }
};

const rekursion = {
  inputs: [{ k: 'f', label: { de: 'Methode', en: 'Method' }, def: 'fak', options: [['fak', 'fakultaet'], ['sum', 'summe']] }, { k: 'n', label: 'n', def: '4', w: 5, parse: int(0, 6), hint: { de: 'Bitte eine Zahl von 0 bis 6.', en: 'Please enter a number from 0 to 6.' } }],
  code: (v) => v.f === 'sum' ? 'static int summe(int n) {\n    if (n <= 1) return n;\n    return n + summe(n - 1);\n}' : 'static int fakultaet(int n) {\n    if (n <= 1) return 1;\n    return n * fakultaet(n - 1);\n}',
  build({ f, n }, t) {
    const sum = f === 'sum', m = sum ? 'summe' : 'fakultaet', op = sum ? '+' : '*', S = [], st = [], H = 44 + Math.max(n, 1) * 42;
    const val = (k) => k <= 1 ? sum ? k : 1 : sum ? k + val(k - 1) : k * val(k - 1);
    // a staircase: every call one step further down, a finished call hands its value back up
    const pic = (text, ok, move) => svg(H, st.map((k, i) => { const top = i === st.length - 1, step = box(0, 0, 150, 34, 'vb ' + (top ? ok ? 'vgreen' : 'vhot' : 'vframe'), 8) + tx(75, 22, `${m}(${k})`, 'vm', 'middle'), say = top && text ? tx(164, 22, text, ok ? 'vm vok vbold' : 'vm') : k > 1 ? tx(164, 22, `${k} ${op} ${m}(${k - 1})`, 'vm vfade') : '';
      return at('t' + k, 20 + i * 34, 10 + i * 42, top && move === 'down' ? fly(-34, -42, step) + say : step + (top && move === 'up' ? fly(34, 42, say) : say)); }).join(''), t('Rekursive Aufrufe', 'Recursive calls'));
    const go = (k) => {
      st.push(k); S.push({ l: [1], n: t(`${k === n ? 'Der erste Aufruf' : 'Eine Stufe tiefer: ein neuer Aufruf'} mit eigenem n = ${k}.`, `${k === n ? 'The first call' : 'One step down: a new call'} with its own n = ${k}.`), s: pic('', false, k === n ? '' : 'down') });
      if (k <= 1) { S.push({ l: [2], n: t(`<b>Basisfall:</b> Rückgabe ${val(k)}, ab jetzt wird zurückgerechnet.`, `<b>Base case:</b> return ${val(k)}, from here on the results come back.`), s: pic('→ ' + val(k), true) }); st.pop(); return; }
      go(k - 1); S.push({ l: [3], n: t(`${m}(${k - 1}) ist fertig und liefert ${val(k - 1)}. Jetzt kann ${m}(${k}) rechnen: `, `${m}(${k - 1}) is done and delivers ${val(k - 1)}. Now ${m}(${k}) can calculate: `) + c(`${k} ${op} ${val(k - 1)} = ${val(k)}`) + '.', s: pic(`${k} ${op} ${val(k - 1)} = ${val(k)}`, true, 'up') }); st.pop();
    };
    go(n); S.push({ l: [4], n: t(`Fertig: ${m}(${n}) = <b>${val(n)}</b> nach ${Math.max(n, 1)} ${n > 1 ? 'Aufrufen' : 'Aufruf'}.`, `Done: ${m}(${n}) = <b>${val(n)}</b> after ${Math.max(n, 1)} call${n > 1 ? 's' : ''}.`), s: svg(H, keyed('end', tx(20, 32, `${m}(${n}) = ${val(n)}`, 'vm vbold vok'))) });
    return S;
  }
};
export default { quersumme, shortcircuit, alias, arrayshift, uebergabe, castbits, binsuche, bubble, rekursion };
