// Schaltplan-Bausteine als SVG-Strings (DIN-Symbole wie in der Vorlesung:
// Spule als gefülltes Rechteck, Spannungsquelle als Kreis mit Strich in Leitungsrichtung).

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Index-Schreibweise X_ab in SVG-Text als tiefgestellter Teil (dy statt baseline-shift, damit Firefox mitmacht)
const SUBRE = /_(\{[^}]*\}|[A-Za-z0-9,.']+)/g;
export function sub(s) {
  const t = esc(s);
  let out = '', last = 0, m;
  SUBRE.lastIndex = 0;
  while ((m = SUBRE.exec(t))) {
    out += (last && out.endsWith('</tspan>') ? `<tspan dy="-0.3em">${t.slice(last, m.index)}</tspan>` : t.slice(last, m.index));
    out += `<tspan dy="0.3em" font-size="74%">${m[1].replace(/^\{|\}$/g, '')}</tspan>`;
    last = SUBRE.lastIndex;
  }
  if (!last) return t;
  return out + `<tspan dy="-0.3em">${t.slice(last) || '\u200b'}</tspan>`;
}
// dasselbe für HTML-Beschriftungen (Legenden)
export const hsub = (s) => esc(s).replace(SUBRE, (_, g) => `<sub>${g.replace(/^\{|\}$/g, '')}</sub>`);

// Formelzeichen mit Index: lab('u','C') -> u_C kursiv mit tiefgestelltem Index
export function lab(x, y, main, sub = '', o = {}) {
  const anchor = o.anchor || 'middle';
  const cls = o.cls || 'lb';
  const it = o.upright ? '' : ' font-style="italic"';
  const subT = sub
    ? `<tspan dy="4" font-size="0.72em"${o.subItalic ? ' font-style="italic"' : ''}>${esc(sub)}</tspan>`
    : '';
  const extra = o.after ? `<tspan dy="${sub ? -4 : 0}">${esc(o.after)}</tspan>` : '';
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}"><tspan${it}>${esc(main)}</tspan>${subT}${extra}</text>`;
}
export const txt = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" class="${o.cls || 'vl'}">${sub(s)}</text>`;

export const W = (...pts) => `<polyline class="w" points="${pts.map((p) => p.join(',')).join(' ')}"/>`;
export const dot = (x, y) => `<circle class="dot" cx="${x}" cy="${y}" r="3"/>`;
export const term = (x, y) => `<circle class="term" cx="${x}" cy="${y}" r="4"/>`;

const isH = (x1, y1, x2, y2) => Math.abs(y2 - y1) < Math.abs(x2 - x1);

// Bauteil zwischen zwei Punkten; body zeichnet das Symbol in lokalen Koordinaten (Achse = x)
function twoPole(x1, y1, x2, y2, len, body, id) {
  const h = isH(x1, y1, x2, y2);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  let s;
  if (h) {
    const a = Math.min(x1, x2);
    const b = Math.max(x1, x2);
    s = W([a, y1], [mx - len / 2, y1]) + W([mx + len / 2, y1], [b, y1]);
  } else {
    const a = Math.min(y1, y2);
    const b = Math.max(y1, y2);
    s = W([x1, a], [x1, my - len / 2]) + W([x1, my + len / 2], [x1, b]);
  }
  const rot = h ? '' : ` transform="rotate(90 ${mx} ${my})"`;
  return `<g class="el"${id ? ` data-el="${id}"` : ''}>${s}<g${rot}>${body(mx, my)}</g></g>`;
}

export const res = (x1, y1, x2, y2, id) =>
  twoPole(x1, y1, x2, y2, 40, (mx, my) => `<rect x="${mx - 20}" y="${my - 7}" width="40" height="14"/>`, id);
export const ind = (x1, y1, x2, y2, id) =>
  twoPole(x1, y1, x2, y2, 40, (mx, my) => `<rect class="full" x="${mx - 20}" y="${my - 6}" width="40" height="12"/>`, id);
export const cap = (x1, y1, x2, y2, id) =>
  twoPole(
    x1, y1, x2, y2, 9,
    (mx, my) =>
      `<path class="plate" d="M${mx - 4.5},${my - 13} v26 M${mx + 4.5},${my - 13} v26"/>`,
    id,
  );
// Impedanzblock (für Drehstrom- und Leitungsskizzen)
export const zbox = (x1, y1, x2, y2, id) =>
  twoPole(x1, y1, x2, y2, 44, (mx, my) => `<rect x="${mx - 22}" y="${my - 9}" width="44" height="18"/>`, id);

// Spannungsquelle (Kreis, Strich in Leitungsrichtung); kind 'dc' | 'ac' | 'i'
export function src(x, y1, y2, kind = 'dc', id = 'src') {
  const my = (y1 + y2) / 2;
  let inner;
  if (kind === 'ac') inner = `<path class="w" d="M${x - 8},${my} q4,-8 8,0 t8,0"/>` + `<path class="w" d="M${x},${my - 15} v30" opacity=".0"/>`;
  else if (kind === 'i') inner = `<path class="w" d="M${x - 15},${my} h30"/>`;
  else inner = `<path class="w" d="M${x},${my - 15} v30"/>`;
  return `<g class="el" data-el="${id}">${W([x, y1], [x, my - 15])}${W([x, my + 15], [x, y2])}<circle cx="${x}" cy="${my}" r="15"/>${inner}</g>`;
}

// Spannungspfeil (gerade, neben dem Bauteil)
export function uArrow(x1, y1, x2, y2, main, sub, o = {}) {
  const h = isH(x1, y1, x2, y2);
  const lx = h ? (x1 + x2) / 2 : x1 + (o.left ? -8 : 8);
  const ly = h ? y1 - 7 : (y1 + y2) / 2 + 5;
  return `<line class="ua" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ah)"/>` +
    lab(lx, ly, main, sub, { anchor: h ? 'middle' : o.left ? 'end' : 'start', cls: 'ul' });
}
// Strompfeil auf einer Leitung (Pfeilspitze) mit Beschriftung
export function iArrow(x, y, dir, main, sub, o = {}) {
  const d = { r: [1, 0], l: [-1, 0], d: [0, 1], u: [0, -1] }[dir];
  const L = 9;
  const p = `M${x - d[0] * L - d[1] * 5},${y - d[1] * L - d[0] * 5} L${x},${y} L${x - d[0] * L + d[1] * 5},${y - d[1] * L + d[0] * 5} Z`;
  const off = o.off || 14;
  const lx = dir === 'r' || dir === 'l' ? x - d[0] * 4 : x + (o.left ? -off + 4 : off - 4);
  const ly = dir === 'r' || dir === 'l' ? y - (o.below ? -20 : 9) : y + 2;
  const anchor = dir === 'r' || dir === 'l' ? 'middle' : o.left ? 'end' : 'start';
  return `<path class="ia-h" d="${p}"/>` + lab(lx, ly, main, sub, { anchor, cls: 'ul' });
}

// Umschalter: Drehpunkt p, Kontakte k (Array), aktive Stellung idx
export function switch2(p, ks, idx, o = {}) {
  const k = ks[idx];
  const dx = k[0] - p[0];
  const dy = k[1] - p[1];
  const len = Math.hypot(dx, dy);
  const ex = p[0] + (dx / len) * (len - 2);
  const ey = p[1] + (dy / len) * (len - 2);
  const xs = [p[0], ...ks.map((q) => q[0])];
  const ys = [p[1], ...ks.map((q) => q[1])];
  const bx = Math.min(...xs) - 14;
  const by = Math.min(...ys) - 16;
  const bw = Math.max(...xs) - bx + 14;
  const bh = Math.max(...ys) - by + 16;
  const label = o.label === undefined ? 'S' : o.label;
  return `<g class="el sw${o.click ? ' click' : ''}" data-el="S"${o.click ? ' role="button" tabindex="0" aria-label="Schalter umlegen"' : ''}>` +
    `<rect class="hit" x="${bx}" y="${by}" width="${bw}" height="${bh}"/>` +
    ks.map((q) => `<circle class="ct" cx="${q[0]}" cy="${q[1]}" r="2.6"/>`).join('') +
    `<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="3"/>` +
    `<line class="blade" x1="${p[0]}" y1="${p[1]}" x2="${ex}" y2="${ey}"/>` +
    (label ? lab(o.lx ?? p[0], o.ly ?? Math.min(...ys) - 8, label, '', {}) : '') +
    (o.tag ? txt(o.lx ?? p[0], (o.ly ?? Math.min(...ys) - 8) - 14, o.tag, { cls: 'swtag' }) : '') +
    `</g>`;
}

export const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" class="ahp"/></marker></defs>`;
export const svg = (w, h, body, cls = 'sch') =>
  `<svg class="${cls}" viewBox="-26 0 ${w + 26} ${h}" role="img" aria-label="Schaltung">${defs}${body}</svg>`;
