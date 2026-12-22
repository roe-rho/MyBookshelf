/* Moves pictures from one step to the next. Elements with the same data-k glide from their old place to the new one,
   new ones fade in, removed ones fade out, data-fly="dx dy" starts an element at that offset, data-arc lifts it on the way. */
const NUM = /-?\d+(?:\.\d+)?/g, ATTR = ['x', 'y', 'width', 'height', 'd', 'transform'];
/** Function p (0 to 1) → text between a and b, or null if the two differ in more than their numbers. */
export function between(a, b) {
  if (a.replace(NUM, '#') !== b.replace(NUM, '#')) return null;
  const A = a.match(NUM) || [], B = b.match(NUM) || [];
  return (p) => { let i = 0; return b.replace(NUM, () => { const k = i++; return String(+(+A[k] + (B[k] - A[k]) * p).toFixed(2)); }); };
}
export const ease = (p) => p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
export const keyed = (key, s) => s.replace(/^<([a-z]+)/, (_, n) => `<${n} data-k="${String(key).replace(/[&"<]/g, '_')}"`);
export const at = (key, x, y, inner, extra = '') => `<g data-k="${String(key).replace(/[&"<]/g, '_')}" transform="translate(${x} ${y})" ${extra}>${inner}</g>`;
export const fly = (dx, dy, inner) => `<g data-fly="${dx} ${dy}">${inner}</g>`;

/** Replaces the picture in el. ms = 0: no motion. forward: one step ahead, only then things fly in. */
export function show(el, html, ms, forward) {
  el.motionEnd?.();
  const old = new Map([...el.querySelectorAll('[data-k]')].map((e) => [e.dataset.k, e]));
  el.innerHTML = html; if (!ms || !old.size || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const run = [], root = el.querySelector('svg'), fade = (e) => run.push((p) => p < 1 ? e.setAttribute('opacity', p.toFixed(2)) : e.removeAttribute('opacity'));
  for (const e of el.querySelectorAll('[data-k]')) {
    const o = old.get(e.dataset.k); old.delete(e.dataset.k);
    if (!o) { if (!e.querySelector('[data-fly]') && !e.closest('[data-fly]')) fade(e); continue; }
    for (const n of ATTR) { const b = e.getAttribute(n), a = o.getAttribute(n); if (a === null || b === null || a === b) continue;
      const f = between(a, b); if (!f) { fade(e); continue; }
      const arc = n === 'transform' ? Number(e.dataset.arc || 0) : 0; run.push((p) => e.setAttribute(n, p < 1 ? f(p) + (arc ? ` translate(0 ${(arc * Math.sin(Math.PI * p)).toFixed(2)})` : '') : b)); }
  }
  if (forward) for (const e of el.querySelectorAll('[data-fly]')) { const f = between(`translate(${e.dataset.fly})`, 'translate(0 0)'); run.push((p) => p < 1 ? e.setAttribute('transform', f(p)) : e.removeAttribute('transform')); }
  const ghosts = [...old.values()].filter((o) => !o.parentNode?.closest?.('[data-k]')); for (const g of ghosts) { root.append(g); run.push((p) => p < 1 ? g.setAttribute('opacity', (1 - p).toFixed(2)) : g.remove()); }
  if (!run.length) return;
  let frame, start = null; const set = (p) => { for (const f of run) f(p); };
  const end = el.motionEnd = () => { cancelAnimationFrame(frame); clearTimeout(late); el.motionEnd = null; set(1); };
  const late = setTimeout(end, ms + 250); // background tabs get no animation frames
  const tick = (now) => { start ??= now; const p = (now - start) / ms; if (p >= 1) return end(); set(ease(p)); frame = requestAnimationFrame(tick); };
  set(0); frame = requestAnimationFrame(tick);
}
