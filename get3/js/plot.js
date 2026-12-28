// Zeitdiagramm als SVG: Raster, Kurven, Marker (τ, Tangente, 63 %, Endwert), Cursor.
import { fmt } from './core.js';
import { esc, sub } from './schem.js';

export function niceTicks(lo, hi, n = 5) {
  if (!(hi > lo)) { hi = lo + 1; }
  const raw = (hi - lo) / n;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  const step = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  const t = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) t.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return { t, step };
}

// Zeiteinheit passend zur Spanne
export function timeUnit(span) {
  if (span < 2e-3) return { f: 1e-6, u: 'µs' };
  if (span < 2) return { f: 1e-3, u: 'ms' };
  return { f: 1, u: 's' };
}
const prefixFor = (m) => {
  if (m === 0) return { f: 1, p: '' };
  const e = Math.floor(Math.log10(m) / 3) * 3;
  const c = Math.max(-9, Math.min(3, e));
  return { f: 10 ** c, p: { '-9': 'n', '-6': 'µ', '-3': 'm', 0: '', 3: 'k' }[c] };
};

// series: [{k, label(html), cls, pts:[[t,y],...] (NaN = Lücke), dash?}]
// marks: {vlines:[{t,label}], hlines:[{y,label,t0,t1}], lines:[{t0,y0,t1,y1,cls}], dots:[{t,y,label}]}
export function plot({ W = 640, H = 230, t0, t1, series, marks = {}, unit, cursor = null, reveal = null, xu = null, xl = null, ylo: ylo0 = null, yhi: yhi0 = null }) {
  const m = { l: 54, r: 14, t: 14, b: 30 };
  let ylo = Infinity, yhi = -Infinity;
  for (const s of series) for (const [, y] of s.pts) if (Number.isFinite(y)) { ylo = Math.min(ylo, y); yhi = Math.max(yhi, y); }
  for (const h of marks.hlines || []) { ylo = Math.min(ylo, h.y); yhi = Math.max(yhi, h.y); }
  if (!Number.isFinite(ylo)) { ylo = -1; yhi = 1; }
  if (ylo0 !== null) ylo = Math.min(ylo, ylo0);
  if (yhi0 !== null) yhi = Math.max(yhi, yhi0);
  if (ylo > 0) ylo = 0;
  if (yhi < 0) yhi = 0;
  const pad = (yhi - ylo || Math.abs(yhi) || 1) * 0.08;
  ylo -= ylo < 0 ? pad : 0; yhi += pad;
  const big = Math.max(Math.abs(ylo), Math.abs(yhi));
  const yp = prefixFor(big);
  const tu = xu || timeUnit(t1 - t0);
  const X = (t) => m.l + ((t - t0) / (t1 - t0)) * (W - m.l - m.r);
  const Y = (y) => m.t + ((yhi - y) / (yhi - ylo)) * (H - m.t - m.b);
  const g = [];
  const yt = niceTicks(ylo, yhi, 5);
  const tt = niceTicks(t0 / tu.f, t1 / tu.f, Math.max(3, Math.round(W / 110)));
  // feines Raster
  g.push(`<rect class="pbg" x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/>`);
  for (const v of yt.t) g.push(`<line class="grid${v === 0 ? ' zero' : ''}" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/>` +
    `<text class="tick" x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${fmt(v / yp.f, 3)}</text>`);
  for (const v of tt.t) g.push(`<line class="grid${v === 0 ? ' zero' : ''}" y1="${m.t}" y2="${H - m.b}" x1="${X(v * tu.f)}" x2="${X(v * tu.f)}"/>` +
    `<text class="tick" x="${X(v * tu.f)}" y="${H - m.b + 16}" text-anchor="middle">${fmt(v, 3)}</text>`);
  g.push(`<text class="axl" x="${W - m.r}" y="${H - 3}" text-anchor="end">${esc(xl || 't / ' + tu.u)}</text>`);
  g.push(`<text class="axl" x="4" y="10" text-anchor="start">${esc(yp.p + unit)}</text>`);
  const clip = `<clipPath id="pc${(plot.n = (plot.n || 0) + 1)}"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath>`;
  const body = [];
  for (const h of marks.hlines || []) {
    const a = X(Math.max(t0, h.t0 ?? t0)), b = X(Math.min(t1, h.t1 ?? t1));
    if (b > a) body.push(`<line class="asym" x1="${a}" x2="${b}" y1="${Y(h.y)}" y2="${Y(h.y)}"/>` +
      (h.label ? `<text class="mk" x="${b - 4}" y="${Y(h.y) - 5}" text-anchor="end">${sub(h.label)}</text>` : ''));
  }
  for (const v of marks.vlines || []) {
    if (v.t < t0 || v.t > t1) continue;
    body.push(`<line class="${v.cls || 'tau'}" x1="${X(v.t)}" x2="${X(v.t)}" y1="${m.t}" y2="${H - m.b}"/>` +
      (v.label ? `<text class="mk${v.cls === 'evl' ? ' ev' : ''}" x="${X(v.t) + 4}" y="${v.cls === 'evl' ? H - m.b - 5 : m.t + 12}">${sub(v.label)}</text>` : ''));
  }
  for (const l of marks.lines || []) body.push(`<line class="${l.cls || 'tang'}" x1="${X(l.t0)}" y1="${Y(l.y0)}" x2="${X(l.t1)}" y2="${Y(l.y1)}"/>`);
  for (const s of series) {
    let d = '';
    let pen = false;
    for (const [t, y] of s.pts) {
      if (reveal !== null && t > reveal) break;
      if (!Number.isFinite(y)) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${X(t).toFixed(1)},${Y(y).toFixed(1)}`;
      pen = true;
    }
    body.push(`<path class="crv ${s.cls}${s.dash ? ' dash' : ''}" d="${d}"/>`);
  }
  for (const p of marks.dots || []) {
    if (p.t < t0 || p.t > t1) continue;
    body.push(`<circle class="mdot" cx="${X(p.t)}" cy="${Y(p.y)}" r="4"/>` +
      (p.label ? `<text class="mk" x="${X(p.t) + 7}" y="${Y(p.y) + 14}">${sub(p.label)}</text>` : ''));
  }
  if (cursor !== null && cursor >= t0 && cursor <= t1) body.push(`<line class="cur" x1="${X(cursor)}" x2="${X(cursor)}" y1="${m.t}" y2="${H - m.b}"/>`);
  const svgStr = `<svg class="plot" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${clip}${g.join('')}<g clip-path="url(#pc${plot.n})">${body.join('')}</g></svg>`;
  return { svg: svgStr, X, Y, tOf: (px) => t0 + ((px - m.l) / (W - m.l - m.r)) * (t1 - t0), m, W, H, tu };
}
