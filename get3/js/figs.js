// Abbildungen für die durchgerechneten Beispiele. Jede Funktion bekommt den Hervorhebungs-Zustand
// des aktuellen Schritts (hl) und liefert einen SVG-String. Keine Zahl wird hier gerechnet,
// die Kurven kommen als Funktionen aus den Beispielen.
import { esc, lab, sub, hsub } from './schem.js';
import { niceTicks } from './plot.js';
import { fmt } from './core.js';

const f1 = (x) => x.toFixed(1);
let uid = 0;
const tx = (x, y, s, cls = 'fl', anchor = 'middle') => `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}">${sub(s)}</text>`;
const arrowDefs = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z"/></marker></defs>`;

// Abtasten einer Funktion; Sprünge werden als senkrechte Kante gezeichnet (die Kurve ist stückweise stetig).
function sample(fn, a, b, n = 900) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; pts.push([t, fn(t)]); }
  return pts;
}
const pathOf = (pts, X, Y) => pts.map(([t, y], i) => `${i ? 'L' : 'M'}${f1(X(t))},${f1(Y(y))}`).join('');
// Fläche zwischen Kurve und Nulllinie, getrennt nach Vorzeichen
function areaPaths(fn, a, b, X, Y) {
  const pts = sample(fn, a, b, 500);
  const pos = pts.map(([t, y]) => [t, Math.max(0, y)]);
  const neg = pts.map(([t, y]) => [t, Math.min(0, y)]);
  const close = (p) => `${pathOf(p, X, Y)}L${f1(X(b))},${f1(Y(0))}L${f1(X(a))},${f1(Y(0))}Z`;
  return `<path class="ar pos" d="${close(pos)}"/><path class="ar neg" d="${close(neg)}"/>`;
}

// ------------------------------------------------------------------ Zeitsignal über Vielfachen von T
// o: {f, T, t0, t1, unit, ylo, yhi, name, partial(N,t), harm(k,t), ticks:[[t,label]]}
// hl: {period:[a,b], area:[a,b], integrand:{g,a,b,label}, limits:[a,b,la,lb], even, odd, half, shift:y,
//      dc:y, sum:N, harm:k, ghost:{fn,label}, mark:[{t,label}], note}
export function sigFig(o, hl = {}) {
  const W = 640, H = o.H || 250, m = { l: 50, r: 16, t: 18, b: 34 };
  const { T } = o;
  const t0 = o.t0 ?? -0.25 * T, t1 = o.t1 ?? 1.5 * T;
  let ylo = o.ylo, yhi = o.yhi;
  const X = (t) => m.l + ((t - t0) / (t1 - t0)) * (W - m.l - m.r);
  const Y = (y) => m.t + ((yhi - y) / (yhi - ylo)) * (H - m.t - m.b);
  const id = `af${++uid}`;
  const g = [arrowDefs(id)];
  g.push(`<rect class="pbg" x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/>`);
  const yt = niceTicks(ylo, yhi, 5);
  for (const v of yt.t) g.push(`<line class="grid${v === 0 ? ' zero' : ''}" x1="${m.l}" x2="${W - m.r}" y1="${f1(Y(v))}" y2="${f1(Y(v))}"/>${tx(m.l - 6, Y(v) + 4, fmt(v, 3), 'tick', 'end')}`);
  const ticks = o.ticks || [[-T / 2, '−T/2'], [-T / 4, '−T/4'], [0, '0'], [T / 4, 'T/4'], [T / 2, 'T/2'], [(3 * T) / 4, '3T/4'], [T, 'T'], [(5 * T) / 4, '5T/4'], [1.5 * T, '3T/2']];
  for (const [t, l] of ticks) if (t >= t0 - 1e-12 && t <= t1 + 1e-12) g.push(`<line class="grid${t === 0 ? ' zero' : ''}" y1="${m.t}" y2="${H - m.b}" x1="${f1(X(t))}" x2="${f1(X(t))}"/>${tx(X(t), H - m.b + 16, l, 'tick')}`);
  g.push(tx(W - m.r, H - 3, 't', 'axl', 'end'), tx(4, 12, o.unit || 'V', 'axl', 'start'));
  const body = [];
  if (hl.period) {
    const [a, b] = hl.period;
    body.push(`<rect class="band" x="${f1(X(a))}" y="${m.t}" width="${f1(X(b) - X(a))}" height="${H - m.t - m.b}"/>`);
    const yb = m.t + 10;
    body.push(`<line class="brk" x1="${f1(X(a) + 2)}" x2="${f1(X(b) - 2)}" y1="${yb}" y2="${yb}" marker-start="url(#${id})" marker-end="url(#${id})"/>${tx((X(a) + X(b)) / 2, yb + 15, hl.periodLabel || 'T', 'flb')}`);
  }
  if (hl.area) body.push(areaPaths(o.f, hl.area[0], hl.area[1], X, Y));
  if (hl.integrand) {
    const q = hl.integrand;
    body.push(areaPaths(q.g, q.a, q.b, X, Y));
    body.push(`<path class="crv c3" d="${pathOf(sample(q.g, t0, t1), X, Y)}"/>`);
  }
  if (hl.limits) {
    const [a, b, la, lb] = hl.limits;
    for (const [t, l] of [[a, la], [b, lb]]) body.push(`<line class="lim" x1="${f1(X(t))}" x2="${f1(X(t))}" y1="${m.t}" y2="${H - m.b}"/>${tx(X(t) + 4, H - m.b - 6, l ?? '', 'flb', 'start')}`);
  }
  if (hl.even) body.push(`<line class="sym" x1="${f1(X(0))}" x2="${f1(X(0))}" y1="${m.t}" y2="${H - m.b}"/>${tx(X(0) + 6, m.t + 28, 'Spiegelachse', 'flb', 'start')}`);
  if (hl.odd) body.push(`<circle class="symc" cx="${f1(X(0))}" cy="${f1(Y(0))}" r="7"/>${tx(X(0) + 10, Y(0) - 10, 'Drehpunkt', 'flb', 'start')}`);
  if (hl.shift !== undefined) {
    body.push(`<line class="dcl" x1="${m.l}" x2="${W - m.r}" y1="${f1(Y(hl.shift))}" y2="${f1(Y(hl.shift))}"/>`);
    body.push(`<path class="crv c2 dash" d="${pathOf(sample((t) => o.f(t) - hl.shift, t0, t1), X, Y)}"/>`);
  }
  if (hl.dc !== undefined) body.push(`<line class="dcl" x1="${m.l}" x2="${W - m.r}" y1="${f1(Y(hl.dc))}" y2="${f1(Y(hl.dc))}"/>${tx(W - m.r - 4, Y(hl.dc) - 5, hl.dcLabel || 'a₀', 'flb', 'end')}`);
  body.push(`<path class="crv c1${hl.sum || hl.harm ? ' faint' : ''}" d="${pathOf(sample(o.f, t0, t1), X, Y)}"/>`);
  if (hl.half) body.push(`<path class="crv c3 dash" d="${pathOf(sample((t) => -o.f(t + T / 2), t0, t1), X, Y)}"/>`);
  if (hl.ghost) body.push(`<path class="crv c3 dash" d="${pathOf(sample(hl.ghost.fn, t0, t1), X, Y)}"/>`);
  if (hl.harm) body.push(`<path class="crv c4" d="${pathOf(sample((t) => o.harm(hl.harm, t), t0, t1), X, Y)}"/>`);
  if (hl.sum) body.push(`<path class="crv c2 psum" d="${pathOf(sample((t) => o.partial(hl.sum, t), t0, t1, 1400), X, Y)}"/>`);
  for (const p of hl.mark || []) body.push(`<circle class="mdot" cx="${f1(X(p.t))}" cy="${f1(Y(p.y ?? o.f(p.t)))}" r="4.5"/>${tx(X(p.t) + 7, Y(p.y ?? o.f(p.t)) - 7, p.label || '', 'flb', 'start')}`);
  const clip = `<clipPath id="c${id}"><rect x="${m.l}" y="${m.t - 4}" width="${W - m.l - m.r}" height="${H - m.t - m.b + 8}"/></clipPath>`;
  const leg = legend([[o.name || 'u(t)', 'c1'], hl.integrand && [hl.integrand.label, 'c3'], hl.half && ['−u(t+T/2)', 'c3'], hl.ghost && [hl.ghost.label, 'c3'],
    hl.shift !== undefined && [hl.shiftLabel || 'verschoben', 'c2'], hl.harm && [`${hl.harm}. Harmonische`, 'c4'], hl.sum && [hl.sumLabel || `Summe bis k = ${hl.sum}`, 'c2']]);
  return `<figure class="xfig">${leg}<svg class="plot xs" viewBox="0 0 ${W} ${H}" role="img" aria-label="Zeitverlauf">${clip}${g.join('')}<g clip-path="url(#c${id})">${body.join('')}</g></svg></figure>`;
}
function legend(items) {
  const it = items.filter(Boolean);
  return `<div class="legend">${it.map(([l, c]) => `<span class="lg ${c}">${hsub(l)}</span>`).join('')}</div>`;
}

// ------------------------------------------------------------------ Linienspektrum (optional mit |G|-Kurve)
// o: {kmax, rows:[{label, cls, A:(k)=>amp}], G:(k)=>|G| (0..1), unit, xl}
// hl: {k:[...], showG, rows:[indices]}
export function specFig(o, hl = {}) {
  const W = 640, H = 220, m = { l: 50, r: o.G ? 46 : 16, t: 16, b: 34 };
  const ks = Array.from({ length: o.kmax + 1 }, (_, k) => k);
  const rows = (hl.rows || o.rows.map((_, i) => i)).map((i) => o.rows[i]);
  let amax = 0;
  for (const r of o.rows) for (const k of ks) amax = Math.max(amax, Math.abs(r.A(k)));
  const yt = niceTicks(0, amax * 1.08, 4);
  const yhi = yt.t[yt.t.length - 1] >= amax ? yt.t[yt.t.length - 1] : amax * 1.1;
  const X = (k) => m.l + ((k + 0.5) / (o.kmax + 1)) * (W - m.l - m.r);
  const Y = (y) => m.t + ((yhi - y) / yhi) * (H - m.t - m.b);
  const g = [`<rect class="pbg" x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/>`];
  for (const v of yt.t) g.push(`<line class="grid${v === 0 ? ' zero' : ''}" x1="${m.l}" x2="${W - m.r}" y1="${f1(Y(v))}" y2="${f1(Y(v))}"/>${tx(m.l - 6, Y(v) + 4, fmt(v, 3), 'tick', 'end')}`);
  for (const k of ks) g.push(tx(X(k), H - m.b + 16, String(k), 'tick'));
  g.push(tx(W - m.r, H - 3, o.xl || 'k', 'axl', 'end'), tx(4, 12, o.unit || 'V', 'axl', 'start'));
  const bw = Math.min(16, (W - m.l - m.r) / (o.kmax + 1) / (rows.length + 1));
  rows.forEach((r, ri) => {
    for (const k of ks) {
      const a = Math.abs(r.A(k));
      if (a < 1e-9) continue;
      const x = X(k) + (ri - (rows.length - 1) / 2) * (bw + 2);
      const on = (hl.k || []).includes(k);
      g.push(`<rect class="sbar ${r.cls}${on ? ' on' : ''}" x="${f1(x - bw / 2)}" y="${f1(Y(a))}" width="${f1(bw)}" height="${f1(Y(0) - Y(a))}"/>`);
      if (on) g.push(tx(x, Y(a) - 5 - 12 * ri, fmt(a, 3), 'flb'));
    }
  });
  if (o.G && hl.showG) {
    const GY = (v) => m.t + (1 - v) * (H - m.t - m.b);
    const pts = sample(o.G, 0, o.kmax + 0.5, 400).map(([k, v]) => `${f1(X(k))},${f1(GY(v))}`).join(' ');
    g.push(`<polyline class="gcurve" points="${pts}"/>`);
    for (const v of [0, 0.5, 1]) g.push(tx(W - m.r + 4, GY(v) + 4, fmt(v, 2), 'tick', 'start'));
    g.push(tx(W - 4, m.t + 4, '|G|', 'axl', 'end'));
    for (const k of hl.k || []) g.push(`<circle class="mdot" cx="${f1(X(k))}" cy="${f1(GY(o.G(k)))}" r="4"/>`);
  }
  const leg = legend([...rows.map((r) => [r.label, r.cls]), o.G && hl.showG && [o.Glabel || '|G(jkω)| (rechte Achse)', 'c3']]);
  return `<figure class="xfig">${leg}<svg class="plot xs" viewBox="0 0 ${W} ${H}" role="img" aria-label="Spektrum">${g.join('')}</svg></figure>`;
}

// ------------------------------------------------------------------ Komplexe Ebene (Zeiger, Ortskurve, Pole)
// o: {R (Halbbreite), unit, curve:[[re,im],...], items:[{id, z:{re,im}, from?, label, cls, kind:'vec'|'pole'|'pt'}]}
// hl: {on:[ids], show:[ids] (nur diese zeigen; sonst alle), curve:true}
export function planeFig(o, hl = {}) {
  const W = o.W || 420, H = o.H || 400, cx = o.cx ?? W / 2, cy = o.cy ?? H / 2;
  const sc = (Math.min(W, H) / 2 - 24) / o.R;
  const sx = o.sx ?? sc, sy = o.sy ?? sc;
  const X = (re) => cx + re * sx, Y = (im) => cy - im * sy;
  const id = `pf${++uid}`;
  const g = [`<defs>${['k', 'a', 'b', 'c', 'd'].map((c) => `<marker id="${id}${c}" class="mk${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z"/></marker>`).join('')}</defs>`];
  g.push(`<rect class="pbg" x="0" y="0" width="${W}" height="${H}"/>`);
  const tk = niceTicks(-o.R, o.R, 4);
  for (const v of tk.t) {
    g.push(`<line class="grid" x1="${f1(X(v))}" x2="${f1(X(v))}" y1="0" y2="${H}"/><line class="grid" y1="${f1(Y(v))}" y2="${f1(Y(v))}" x1="0" x2="${W}"/>`);
  }
  g.push(`<line class="grid zero" x1="0" x2="${W}" y1="${f1(Y(0))}" y2="${f1(Y(0))}"/><line class="grid zero" y1="0" y2="${H}" x1="${f1(X(0))}" x2="${f1(X(0))}"/>`);
  g.push(tx(W - 6, Y(0) - 6, o.reLabel || 'Re', 'axl', 'end'), tx(X(0) + 6, 14, o.imLabel || 'Im', 'axl', 'start'));
  if (o.tickLabel) g.push(tx(X(tk.t[tk.t.length - 1]), Y(0) + 15, `${fmt(tk.t[tk.t.length - 1], 3)} ${o.unit || ''}`, 'tick'));
  if (o.curve && hl.curve) g.push(`<polyline class="gcurve" points="${o.curve.map(([a, b]) => `${f1(X(a))},${f1(Y(b))}`).join(' ')}"/>`);
  for (const it of o.items) {
    if (hl.show && !hl.show.includes(it.id)) continue;
    const on = (hl.on || []).includes(it.id);
    const cls = `${it.cls || 'k'}${on ? ' on' : ''}${hl.on && hl.on.length && !on ? ' dim' : ''}`;
    const z = it.z, fr = it.from || { re: 0, im: 0 };
    const lx = X(z.re) + (it.dx ?? 6), ly = Y(z.im) + (it.dy ?? -6);
    if (it.kind === 'pole') g.push(`<path class="pole ${cls}" d="M${f1(X(z.re) - 6)},${f1(Y(z.im) - 6)}l12,12m0,-12l-12,12"/>`);
    else if (it.kind === 'pt') g.push(`<circle class="pt ${cls}" cx="${f1(X(z.re))}" cy="${f1(Y(z.im))}" r="4.5"/>`);
    else g.push(`<line class="vec ${cls}" x1="${f1(X(fr.re))}" y1="${f1(Y(fr.im))}" x2="${f1(X(z.re))}" y2="${f1(Y(z.im))}" marker-end="url(#${id}${(it.cls || 'k')[0]})"/>`);
    if (it.label) g.push(`<text class="vlab ${cls}" x="${f1(lx)}" y="${f1(ly)}" text-anchor="${it.anchor || 'start'}">${sub(it.label)}</text>`);
  }
  return `<figure class="xfig plane"><svg class="plot xs pl" viewBox="0 0 ${W} ${H}" role="img" aria-label="Komplexe Ebene">${g.join('')}</svg></figure>`;
}

// ------------------------------------------------------------------ Zahlenstrahl (Grenzwerte vergleichen)
// o: {lo, hi, unit, items:[{id, v, label, cls}], zones:[{a,b,cls,label}]}; hl: {on:[ids], show:[ids]}
export function lineFig(o, hl = {}) {
  const W = 640, H = 120, m = { l: 24, r: 24 };
  const X = (v) => m.l + ((v - o.lo) / (o.hi - o.lo)) * (W - m.l - m.r);
  const y0 = 70;
  const g = [`<rect class="pbg" x="0" y="0" width="${W}" height="${H}"/>`];
  for (const z of o.zones || []) {
    if (hl.show && z.id && !hl.show.includes(z.id)) continue;
    g.push(`<rect class="zone ${z.cls}" x="${f1(X(z.a))}" y="${y0 - 14}" width="${f1(X(z.b) - X(z.a))}" height="28"/>${tx((X(z.a) + X(z.b)) / 2, y0 + 30, z.label || '', 'flb')}`);
  }
  g.push(`<line class="axis" x1="${m.l}" x2="${W - m.r}" y1="${y0}" y2="${y0}"/>`);
  const tk = niceTicks(o.lo, o.hi, 6);
  for (const v of tk.t) g.push(`<line class="grid" x1="${f1(X(v))}" x2="${f1(X(v))}" y1="${y0 - 4}" y2="${y0 + 4}"/>${tx(X(v), y0 + 48, fmt(v, 3), 'tick')}`);
  g.push(tx(W - 4, H - 4, o.unit || '', 'axl', 'end'));
  for (const it of o.items) {
    if (hl.show && !hl.show.includes(it.id)) continue;
    const on = (hl.on || []).includes(it.id);
    g.push(`<line class="tickm ${it.cls || 'c2'}${on ? ' on' : ''}" x1="${f1(X(it.v))}" x2="${f1(X(it.v))}" y1="${y0 - 22}" y2="${y0 + 14}"/>${tx(X(it.v), y0 - (it.up ? 40 : 28), it.label, `flb ${it.cls || 'c2'}${on ? ' on' : ''}`)}`);
  }
  return `<figure class="xfig"><svg class="plot xs nl" viewBox="0 0 ${W} ${H}" role="img" aria-label="Zahlenstrahl">${g.join('')}</svg></figure>`;
}

// ------------------------------------------------------------------ Hervorhebung in Schaltplänen
// Schaltplan-Teile, deren id in hl.els steht, werden farbig und dicker gezeichnet; andere bei hl.dim blass.
export const part = (hl, id, s) => `<g class="pp${(hl.els || []).includes(id) ? ' hl' : hl.els && hl.els.length && hl.dimOthers ? ' dim' : ''}">${s}</g>`;
// Umlauf (Masche/Fehlerschleife) als gestrichelte Bahn mit Pfeil
export const loop = (pts, label, lx, ly, cls = '') => `<polyline class="loop ${cls}" points="${pts.map((p) => p.join(',')).join(' ')}"/>${label ? lab(lx, ly, label, '', { cls: 'lpl', upright: true }) : ''}`;
