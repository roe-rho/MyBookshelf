/* Rewrites compiled .class files so that the built-in engine reports the same runtime errors as a real JVM.
 * TeaVM skips some checks (ClassCastException, NegativeArraySizeException, StackOverflowError) and leaves
 * messages empty. Each affected instruction is replaced by a call into jlab.RT with the same stack effect. */
const RT = 'jlab/RT';
// fixed instruction lengths; 0 = handled separately
const LEN = new Uint8Array(256).fill(1);
[16, 18, 21, 22, 23, 24, 25, 54, 55, 56, 57, 58, 169, 188].forEach((o) => { LEN[o] = 2; });
[17, 19, 20, 132, 178, 179, 180, 181, 182, 183, 184, 187, 189, 192, 193, 198, 199].forEach((o) => { LEN[o] = 3; });
for (let o = 153; o <= 168; o++) LEN[o] = 3;
LEN[197] = 4; LEN[185] = LEN[186] = LEN[200] = LEN[201] = 5; LEN[170] = LEN[171] = LEN[196] = 0;

const REPLACE = {
  46: ['iaload', '([II)I'], 47: ['laload', '([JI)J'], 48: ['faload', '([FI)F'], 49: ['daload', '([DI)D'],
  51: ['baload', '(Ljava/lang/Object;I)I'], 52: ['caload', '([CI)C'], 53: ['saload', '([SI)S'],
  79: ['iastore', '([III)V'], 80: ['lastore', '([JIJ)V'], 81: ['fastore', '([FIF)V'], 82: ['dastore', '([DID)V'],
  83: ['aastore', '([Ljava/lang/Object;ILjava/lang/Object;)V'], 84: ['bastore', '(Ljava/lang/Object;II)V'],
  85: ['castore', '([CIC)V'], 86: ['sastore', '([SIS)V'],
  108: ['idiv', '(II)I'], 109: ['ldiv', '(JJ)J'], 112: ['irem', '(II)I'], 113: ['lrem', '(JJ)J']
};

export function instrument(bytes) {
  const src = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.length);
  const dv = new DataView(src.buffer, src.byteOffset, src.length);
  const u2 = (p) => dv.getUint16(p), u4 = (p) => dv.getUint32(p), s2 = (p) => dv.getInt16(p), s4 = (p) => dv.getInt32(p);
  const td = new TextDecoder();
  // ---- constant pool ----
  const n = u2(8); const cp = [null]; let p = 10;
  for (let i = 1; i < n; i++) {
    const t = src[p]; cp[i] = { t, p };
    if (t === 1) { const l = u2(p + 1); cp[i].s = td.decode(src.subarray(p + 3, p + 3 + l)); p += 3 + l; }
    else if (t === 5 || t === 6) { p += 9; cp[++i] = null; }
    else if (t === 7 || t === 8 || t === 16 || t === 19 || t === 20) p += 3;
    else if (t === 15) p += 4;
    else p += 5;
  }
  const cpEnd = p; const extra = []; let cpCount = n; const memo = new Map();
  const add = (key, arr) => { if (memo.has(key)) return memo.get(key); extra.push(...arr); memo.set(key, cpCount); return cpCount++; };
  const hi = (v) => (v >> 8) & 255, lo = (v) => v & 255;
  const utf = (s) => { const b = new TextEncoder().encode(s); return add('u' + s, [1, hi(b.length), lo(b.length), ...b]); };
  const cls = (s) => { const u = utf(s); return add('c' + s, [7, hi(u), lo(u)]); };
  const nat = (a, d) => { const x = utf(a), y = utf(d); return add('n' + a + d, [12, hi(x), lo(x), hi(y), lo(y)]); };
  const mref = (a, d) => { const c = cls(RT), m = nat(a, d); return add('m' + a + d, [10, hi(c), lo(c), hi(m), lo(m)]); };
  const call = (a, d) => { const m = mref(a, d); return [184, hi(m), lo(m)]; };
  const fref = (a, d) => { const c = cls(RT), m = nat(a, d); return add('f' + a + d, [9, hi(c), lo(c), hi(m), lo(m)]); };
  const refName = (i) => { const c = cp[u2(cp[i].p + 1)], nt = cp[u2(cp[i].p + 3)];
    return cp[u2(c.p + 1)].s + '.' + cp[u2(nt.p + 1)].s + cp[u2(nt.p + 3)].s; };
  const CALLS = {
    'java/lang/Integer.parseInt(Ljava/lang/String;)I': ['parseInt', '(Ljava/lang/String;)I'],
    'java/lang/Double.parseDouble(Ljava/lang/String;)D': ['parseDouble', '(Ljava/lang/String;)D'],
    'java/lang/String.charAt(I)C': ['charAt', '(Ljava/lang/String;I)C'],
    'java/lang/String.substring(II)Ljava/lang/String;': ['substring', '(Ljava/lang/String;II)Ljava/lang/String;'],
    'java/lang/String.substring(I)Ljava/lang/String;': ['substring', '(Ljava/lang/String;I)Ljava/lang/String;'],
    'java/lang/String.formatted([Ljava/lang/Object;)Ljava/lang/String;': ['format', '(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;'],
    'java/lang/String.format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;': ['format', '(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;'],
    'java/lang/String.format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;': ['format', '(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;'],
    'java/io/PrintStream.println(Ljava/lang/Object;)V': ['println', '(Ljava/io/PrintStream;Ljava/lang/Object;)V'],
    'java/io/PrintStream.print(Ljava/lang/Object;)V': ['print', '(Ljava/io/PrintStream;Ljava/lang/Object;)V'],
    'java/io/PrintStream.printf(Ljava/lang/String;[Ljava/lang/Object;)Ljava/io/PrintStream;': ['printf', '(Ljava/io/PrintStream;Ljava/lang/String;[Ljava/lang/Object;)Ljava/io/PrintStream;'],
    'java/io/PrintStream.printf(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/io/PrintStream;': ['printf', '(Ljava/io/PrintStream;Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/io/PrintStream;']
  };

  function code(at, len, name) {               // at = start of Code attribute body
    const maxStack = u2(at), maxLocals = u2(at + 2), cl = u4(at + 4), c0 = at + 8;
    const tracked = name !== '<clinit>';
    const slot = maxLocals;
    const istore = slot < 256 ? [54, slot] : [196, 54, hi(slot), lo(slot)];
    const iload = slot < 256 ? [21, slot] : [196, 21, hi(slot), lo(slot)];
    // exception table
    let q = c0 + cl; const et = []; const en = u2(q); q += 2;
    for (let i = 0; i < en; i++, q += 8) et.push([u2(q), u2(q + 2), u2(q + 4), u2(q + 6)]);
    const handlers = new Set(et.map((e) => e[2]));
    // decode into items
    const items = []; let i = 0;
    while (i < cl) {
      const o = src[c0 + i]; let l = LEN[o];
      if (o === 196) l = src[c0 + i + 1] === 132 ? 6 : 4;
      else if (o === 170) { const a = (i + 4) & ~3; l = a - i + 12 + 4 * (s4(c0 + a + 8) - s4(c0 + a + 4) + 1); }
      else if (o === 171) { const a = (i + 4) & ~3; l = a - i + 8 + 8 * s4(c0 + a + 4); }
      const it = { off: i, o, pre: [], raw: null, l };
      if (REPLACE[o]) it.raw = call(...REPLACE[o]);
      else if (o === 50) it.pre = [92, ...call('chk', '([Ljava/lang/Object;I)V')];
      else if (o === 188 || o === 189) it.pre = call('len', '(I)I');
      else if (o === 192) { const x = c0 + i; it.pre = [19, src[x + 1], src[x + 2], ...call('cast', '(Ljava/lang/Object;Ljava/lang/Class;)Ljava/lang/Object;')]; }
      else if ((o === 184 || o === 182) && CALLS[refName(u2(c0 + i + 1))]) it.raw = call(...CALLS[refName(u2(c0 + i + 1))]);
      else if (o === 178 && refName(u2(c0 + i + 1)) === 'java/lang/System.inLjava/io/InputStream;') { const f = fref('in', 'Ljava/io/InputStream;'); it.raw = [178, hi(f), lo(f)]; }
      else if (tracked && o >= 172 && o <= 177) it.pre = [...iload, ...call('leave', '(I)V')];
      if (tracked && handlers.has(i)) it.pre = [...iload, ...call('back', '(I)V'), ...it.pre];
      items.push(it); i += l;
    }
    const head = tracked ? [...call('enter', '()I'), ...istore] : [];
    // layout: jumps go to the start of an item including its prefix
    const start = new Map(); let pos = head.length;
    for (const it of items) {
      start.set(it.off, pos); it.at = pos + it.pre.length;
      if (it.raw) it.nl = it.raw.length;
      else if (it.o === 170 || it.o === 171) { const pad0 = ((it.off + 4) & ~3) - it.off, pad1 = ((it.at + 4) & ~3) - it.at; it.nl = it.l - pad0 + pad1; }
      else it.nl = it.l;
      pos = it.at + it.nl;
    }
    start.set(cl, pos);
    if (pos > 60000) return null;              // method too large to rewrite; keep it unchanged
    const out = new Uint8Array(pos); const od = new DataView(out.buffer); out.set(head, 0);
    for (const it of items) {
      const x = c0 + it.off; out.set(it.pre, start.get(it.off));
      if (it.raw) { out.set(it.raw, it.at); continue; }
      const o = it.o;
      if (o === 170 || o === 171) {
        out[it.at] = o; let a = c0 + ((it.off + 4) & ~3), b = (it.at + 4) & ~3;
        const jump = () => { od.setInt32(b, start.get(it.off + s4(a)) - it.at); a += 4; b += 4; };
        const copy = () => { od.setInt32(b, s4(a)); a += 4; b += 4; };
        jump();
        if (o === 170) { const cnt = s4(a + 4) - s4(a) + 1; copy(); copy(); for (let k = 0; k < cnt; k++) jump(); }
        else { const cnt = s4(a); copy(); for (let k = 0; k < cnt; k++) { copy(); jump(); } }
        continue;
      }
      out.set(src.subarray(x, x + it.l), it.at);
      if ((o >= 153 && o <= 168) || o === 198 || o === 199) {
        const d = start.get(it.off + s2(x + 1)) - it.at; if (d > 32767 || d < -32768) return null; od.setInt16(it.at + 1, d);
      } else if (o === 200 || o === 201) od.setInt32(it.at + 1, start.get(it.off + s4(x + 1)) - it.at);
    }
    // keep LineNumberTable only (StackMapTable is not needed by the wasm generator)
    const attrs = []; const an = u2(q); q += 2; let cnt = 0;
    for (let k = 0; k < an; k++) {
      const nm = cp[u2(q)].s, al = u4(q + 2);
      if (nm === 'LineNumberTable') {
        cnt++; const m = u2(q + 6); attrs.push(src[q], src[q + 1], ...src.subarray(q + 2, q + 8));
        for (let e = 0; e < m; e++) { const r = q + 8 + e * 4, s = start.get(u2(r)); attrs.push(hi(s), lo(s), src[r + 2], src[r + 3]); }
      }
      q += 6 + al;
    }
    const body = [hi(maxStack + 4), lo(maxStack + 4), hi(maxLocals + 1), lo(maxLocals + 1), pos >>> 24, (pos >> 16) & 255, hi(pos), lo(pos)];
    const ex = [hi(et.length), lo(et.length)];
    for (const e of et) for (const v of [start.get(e[0]), start.get(e[1]), start.get(e[2]), e[3]]) ex.push(hi(v), lo(v));
    return Uint8Array.from([...body, ...out, ...ex, hi(cnt), lo(cnt), ...attrs]);
  }

  // ---- walk the members, replacing Code attributes ----
  const chunks = []; let mark = cpEnd;
  p = cpEnd + 6; p += 2 + 2 * u2(p);
  const attrsAt = (at, onCode) => { let k = u2(at); at += 2; while (k--) { const al = u4(at + 2); if (onCode && cp[u2(at)].s === 'Code') onCode(at, al); at += 6 + al; } return at; };
  let m = u2(p); p += 2; while (m--) p = attrsAt(p + 6);
  m = u2(p); p += 2;
  while (m--) {
    const nm = cp[u2(p + 2)].s;
    p = attrsAt(p + 6, (at, al) => {
      const r = code(at + 6, al, nm); if (!r) return;
      chunks.push(src.subarray(mark, at + 2), Uint8Array.of(r.length >>> 24, (r.length >> 16) & 255, hi(r.length), lo(r.length)), r);
      mark = at + 6 + al;
    });
  }
  chunks.push(src.subarray(mark));
  const headBytes = src.slice(0, cpEnd); headBytes[8] = hi(cpCount); headBytes[9] = lo(cpCount);
  const all = [headBytes, Uint8Array.from(extra), ...chunks];
  const res = new Int8Array(all.reduce((a, b) => a + b.length, 0)); let w = 0;
  for (const b of all) { res.set(b, w); w += b.length; }
  return res;
}
