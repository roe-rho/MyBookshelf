/* Step engine and SVG building blocks shared by both courses. The pictures themselves live in viz-info1.js / viz-info2.js. */
import { esc, highlight } from './highlight.js';
export const W = 560;
let uid = 0;
export const svg = (h, body, label = '') => { const id = 'ah' + ++uid; return `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ahead"/></marker></defs>${body.replaceAll('url(#AH)', `url(#${id})`)}</svg>`; };
export const tx = (x, y, s, c = '', a = 'start') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${esc(s)}</text>`;
export const box = (x, y, w, h, c = 'vb', r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
export const arrow = (x1, y1, x2, y2, c = '') => { const k = Math.max(30, Math.abs(x2 - x1) / 2); return `<path d="M${x1} ${y1}C${x1 + k} ${y1} ${x2 - k} ${y2} ${x2} ${y2}" class="va ${c}" marker-end="url(#AH)"/>`; };
export const line = (x1, y1, x2, y2, c = 'va', head = true) => `<path d="M${x1} ${y1}L${x2} ${y2}" class="${c}" ${head ? 'marker-end="url(#AH)"' : ''}/>`;
/** Orchid in a pot. (x, y) is the middle of the pot's bottom edge, h the full height. */
export function orchid(x, y, h = 60, tone = 'o1') {
  const f = y - h + 10, p = [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-6" rx="4.6" ry="6.4" transform="rotate(${a})"/>`).join('');
  return `<g class="orch ${tone}"><path d="M${x} ${y - 12}Q${x + 7} ${(y + f) / 2} ${x} ${f}" class="stem"/><path d="M${x} ${y - 13}q-15 -11 -20 0q10 6 20 0q15 -11 20 0q-10 6 -20 0" class="leaf"/><path d="M${x - 11} ${y - 14}h22l-4 14h-14z" class="pot"/><g transform="translate(${x} ${f})">${p}<circle r="3" class="eye"/></g></g>`;
}
export const muffin = (x, y, tone = 'm1') => `<g class="muf ${tone}" transform="translate(${x} ${y})"><path d="M-10 0h20l-3 13h-14z" class="cup"/><path d="M-13 1q-1 -9 6 -9q2 -8 8 -7q8 -1 7 7q6 1 5 9z" class="top"/></g>`;
/** Row of array cells. mark: {index: class}, below: {index: {row: label}}, one row per name so that neighbours never overlap. */
export function cells(a, x, y, { w = 44, h = 34, mark = {}, below = {}, idx = true } = {}) {
  return a.map((v, i) => box(x + i * w, y, w - 3, h, 'cell ' + (mark[i] || ''), 4) + tx(x + i * w + (w - 3) / 2, y + h / 2 + 5, v, 'vm', 'middle') + (idx ? tx(x + i * w + (w - 3) / 2, y - 6, i, 'vs', 'middle') : '') +
    Object.entries(below[i] || {}).map(([k, s]) => tx(x + i * w + (w - 3) / 2, y + h + 16 + k * 15, '↑ ' + s, 'vp', 'middle')).join('')).join('');
}
export const ref = (id) => ({ ref: id });
const val = (v) => v === null ? 'null' : v && v.ref ? '●' : String(v);
/**
 * Stack and heap. frames: [{name, vars: [[name, value | ref(id) | null, hot]]}] with main first (drawn at the bottom).
 * objs: [{id, title, rows: [[name, value, hot]] | cells: [...], mark, icon, dim}]
 */
export function memory(frames, objs, t) {
  const RH = 25, ends = [], pos = {}; let b = '', y = 34;
  const fr = [...frames].reverse();
  const fh = fr.reduce((s, f) => s + 30 + f.vars.length * RH + 10, 0), oh = objs.reduce((s, o) => s + 32 + (o.cells ? 46 : o.rows.length * RH) + 14, 0);
  const H = Math.max(fh, oh, 60) + 46;
  b += tx(10, 20, 'Stack', 'vh') + tx(290, 20, 'Heap', 'vh') + line(262, 10, 262, H - 6, 'vdiv', false);
  y = 34 + Math.max(0, Math.max(fh, oh, 60) - fh);
  for (const f of fr) {
    const h = 30 + f.vars.length * RH; b += box(10, y, 230, h, f.dim ? 'vb vdim' : 'vb vframe') + tx(20, y + 19, f.name, 'vm vbold');
    f.vars.forEach(([n, v, hot], i) => { const yy = y + 28 + i * RH; b += box(110, yy, 120, RH - 4, 'cell ' + (hot ? 'hot' : ''), 4) + tx(102, yy + 15, n, 'vm', 'end') + tx(170, yy + 15, val(v), v === null ? 'vm vnull' : 'vm', 'middle'); if (v && v.ref) ends.push([230, yy + 10, v.ref, hot]); });
    y += h + 10;
  }
  y = 34;
  for (const o of objs) {
    const h = o.cells ? 66 : 30 + o.rows.length * RH, w = o.cells ? Math.max(130, o.cells.length * 44 + 14) : 200;
    b += box(300, y, w, h, 'vb vobj ' + (o.dim ? 'vdim' : '')) + tx(310, y + 18, o.title, 'vm vbold'); pos[o.id] = [300, y + 14];
    if (o.cells) b += cells(o.cells, 308, y + 26, { mark: o.mark, idx: false });
    else o.rows.forEach(([n, v, hot], i) => { const yy = y + 27 + i * RH; b += box(400, yy, 92, RH - 4, 'cell ' + (hot ? 'hot' : ''), 4) + tx(392, yy + 15, n, 'vm', 'end') + tx(446, yy + 15, val(v), v === null ? 'vm vnull' : 'vm', 'middle'); });
    if (o.icon) b += o.icon(530, y + Math.min(h, 62));
    if (o.dim) b += tx(300 + w - 8, y + 18, t('unerreichbar', 'unreachable'), 'vs', 'end');
    y += h + 14;
  }
  for (const [x, yy, id, hot] of ends) if (pos[id]) b += arrow(x - 4, yy, pos[id][0], pos[id][1], hot ? 'hot' : '');
  return svg(H, b, t('Stack und Heap', 'Stack and heap'));
}
/** "3, 1, 2" → [3, 1, 2] or null */
export function ints(s, min, max, n) { const p = s.split(/[\s,;]+/).filter(Boolean); if (!p.length || p.length > n || !p.every((x) => /^-?\d+$/.test(x))) return null; const a = p.map(Number); return a.every((x) => x >= min && x <= max) ? a : null; }

/** Builds one visualizer. def: {code, inputs: [{k, label, type, def, options, parse, hint}], build(values, t) → [{l: [lines], n: note, s: svg}]} */
export function mount(root, def, lang, state) {
  const t = (de, en) => lang === 'de' ? de : en, pick = (o) => typeof o === 'string' ? o : o[lang];
  state.v ||= Object.fromEntries((def.inputs || []).map((i) => [i.k, i.def])); state.i ||= 0;
  const id = 'v' + ++uid; let steps = [], timer = null;
  root.className = 'viz';
  root.innerHTML = `${def.inputs ? `<form class="vin">${def.inputs.map((i) => `<label for="${id}${i.k}"><span>${esc(pick(i.label))}</span>${i.options ? `<select id="${id}${i.k}" data-k="${i.k}">${i.options.map(([v, l]) => `<option value="${esc(v)}">${esc(pick(l))}</option>`).join('')}</select>` : `<input id="${id}${i.k}" data-k="${i.k}" autocomplete="off" spellcheck="false" maxlength="80" style="width:${i.w || 12}ch" aria-describedby="${id}e">`}</label>`).join('')}<p class="verr" id="${id}e" role="alert"></p></form>` : ''}
    <div class="vpic"></div>${def.code ? '<pre class="vcode"></pre>' : ''}<p class="vnote" aria-live="polite"></p>
    <div class="vctl"><button type="button" class="btn" data-a="back">${t('Zurück', 'Back')}</button><button type="button" class="btn pri" data-a="next">${t('Weiter', 'Next')}</button><button type="button" class="btn" data-a="play"></button><span class="vcount"></span></div>`;
  const q = (s) => root.querySelector(s);
  const stop = () => { clearInterval(timer); timer = null; q('[data-a=play]').textContent = t('Abspielen', 'Play'); };
  function draw() {
    const s = steps[state.i];
    q('.vpic').innerHTML = s.s; q('.vnote').innerHTML = s.n;
    if (def.code) { const src = (typeof def.code === 'function' ? def.code(state.v) : def.code).split('\n'); q('.vcode').innerHTML = src.map((l, i) => `<span class="${(s.l || []).includes(i + 1) ? 'on' : ''}">${highlight(l) || ' '}</span>`).join(''); }
    q('[data-a=back]').disabled = state.i === 0; q('[data-a=next]').disabled = state.i === steps.length - 1; q('[data-a=play]').hidden = steps.length < 3;
    q('.vcount').textContent = `${state.i + 1} / ${steps.length}`; q('.vctl').hidden = steps.length === 1;
  }
  function rebuild(keep) {
    const v = {}; let bad = '';
    for (const i of def.inputs || []) { const raw = state.v[i.k]; v[i.k] = i.parse ? i.parse(raw) : raw; const el = q(`[data-k=${i.k}]`); el.removeAttribute('aria-invalid'); if (v[i.k] === null) { bad ||= pick(i.hint); el.setAttribute('aria-invalid', 'true'); } }
    if (q('.verr')) q('.verr').textContent = bad; if (bad && steps.length) return;
    if (bad) { state.v = Object.fromEntries(def.inputs.map((i) => [i.k, i.def])); return rebuild(false); }
    steps = def.build(v, t); state.i = keep ? Math.min(state.i, steps.length - 1) : 0; draw();
  }
  for (const i of def.inputs || []) { const el = q(`[data-k=${i.k}]`); el.value = state.v[i.k]; el.addEventListener('input', () => { stop(); state.v[i.k] = el.value; rebuild(false); }); }
  q('.vin')?.addEventListener('submit', (e) => { e.preventDefault(); });
  q('.vctl').addEventListener('click', (e) => {
    const a = e.target.dataset?.a; if (!a) return;
    if (a === 'play' && !timer) { if (state.i === steps.length - 1) state.i = 0; q('[data-a=play]').textContent = t('Pause', 'Pause'); draw(); timer = setInterval(() => { if (!root.isConnected) return clearInterval(timer); if (state.i >= steps.length - 1) return stop(); state.i++; draw(); }, 1400); return; }
    stop(); if (a === 'back') state.i--; if (a === 'next') state.i++; state.i = Math.max(0, Math.min(steps.length - 1, state.i)); if (a !== 'play') draw();
  });
  stop(); rebuild(true);
}
