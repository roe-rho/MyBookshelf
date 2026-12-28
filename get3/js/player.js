// Schritt-Spieler für durchgerechnete Beispiele: Weiter/Zurück, Auto mit Pause, Pfeiltasten,
// jeder Schritt hebt in der Abbildung hervor, worum es gerade geht.
import { esc } from './schem.js';

// Index-Schreibweise im Fließtext (u_C, I_N, U_N'N, T_max) tiefstellen; TeX-Stücke und HTML-Tags bleiben unberührt
const SEG = /(\\\[[\s\S]*?\\\]|\$[^$]*\$|<[^>]+>)/;
export const prose = (html) => String(html).split(SEG).map((part, i) => (i % 2 ? part
  : part.replace(/([A-Za-zωφτ])_(\{[^}]*\}|[A-Za-z0-9']+)/g, (_, a, b) => `${a}<sub>${b.replace(/^\{|\}$/g, '')}</sub>`))).join('');

// Lesedauer eines Schritts im Auto-Modus: Grundzeit plus Textlänge, begrenzt
export const autoDelay = (s, speed = 1) => {
  const n = (s.why || '').length + (s.work || '').replace(/\\[a-z]+|[{}^_$]/g, '').length * 0.6;
  return Math.round(Math.min(11000, Math.max(3200, 2400 + 32 * n)) / speed);
};

export function stepsHTML(ex) {
  return ex.steps.map((s, i) => `<li class="pstep" data-i="${i + 1}" hidden>
    <h4><span class="sn">Schritt ${i + 1}</span> ${prose(esc(s.h))}</h4>
    <p class="why"><b>Warum:</b> ${prose(s.why)}</p>
    <div class="work">${prose(s.work)}</div></li>`).join('');
}

export function mountPlayer(root, ex, { math }) {
  const n = ex.steps.length;
  let i = 0, timer = null, speed = 1;
  const fig = root.querySelector('.pfig');
  const list = root.querySelector('.psteps');
  const items = [...list.querySelectorAll('.pstep')];
  const cnt = root.querySelector('[data-cnt]');
  const dots = root.querySelector('.pdots');
  const bAuto = root.querySelector('[data-auto]');
  const bPrev = root.querySelector('[data-prev]');
  const bNext = root.querySelector('[data-next]');
  const bFirst = root.querySelector('[data-first]');
  const res = root.querySelector('.pres');
  dots.innerHTML = Array.from({ length: n + 1 }, (_, k) => `<button type="button" class="pd" data-go="${k}" aria-label="${k ? `Schritt ${k}` : 'Ausgangslage'}"></button>`).join('');
  const dotEls = [...dots.children];

  const draw = () => {
    const hl = i === 0 ? (ex.hl0 || {}) : ex.steps[i - 1].hl || {};
    fig.innerHTML = ex.fig(hl);
    if (ex.figTex) math(fig);
    items.forEach((li, k) => {
      li.hidden = k >= i;
      li.classList.toggle('cur', k === i - 1);
    });
    dotEls.forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i); d.setAttribute('aria-current', k === i ? 'step' : 'false'); });
    cnt.textContent = i === 0 ? `Ausgangslage · ${n} Schritte` : `Schritt ${i} von ${n}`;
    bPrev.disabled = i === 0; bFirst.disabled = i === 0;
    bNext.disabled = i === n;
    res.hidden = i < n;
    const cur = items[i - 1];
    if (cur && root.dataset.scroll !== 'off') {
      const r = cur.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.top < 0 || r.bottom > vh - 70) cur.scrollIntoView({ block: r.height > vh * 0.6 ? 'start' : 'nearest', behavior: 'smooth' });
    }
  };
  const stopAuto = () => {
    if (timer) clearTimeout(timer);
    timer = null;
    bAuto.textContent = '▶ Auto';
    bAuto.setAttribute('aria-pressed', 'false');
    root.classList.remove('playing');
  };
  const tick = () => {
    if (i >= n) { stopAuto(); return; }
    i++; draw();
    if (i >= n) { stopAuto(); return; }
    timer = setTimeout(tick, autoDelay(ex.steps[i - 1], speed));
  };
  const startAuto = () => {
    if (i >= n) { i = 0; draw(); }
    bAuto.textContent = '❚❚ Pause';
    bAuto.setAttribute('aria-pressed', 'true');
    root.classList.add('playing');
    timer = setTimeout(tick, i === 0 ? 900 / speed : autoDelay(ex.steps[i - 1], speed));
  };
  const go = (k) => { i = Math.max(0, Math.min(n, k)); draw(); };
  bNext.addEventListener('click', () => { stopAuto(); go(i + 1); });
  bPrev.addEventListener('click', () => { stopAuto(); go(i - 1); });
  bFirst.addEventListener('click', () => { stopAuto(); go(0); });
  bAuto.addEventListener('click', () => (timer ? stopAuto() : startAuto()));
  dots.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { stopAuto(); go(Number(b.dataset.go)); } });
  const sp = root.querySelector('[data-speed]');
  sp.addEventListener('change', () => {
    speed = Number(sp.value);
    if (timer) { clearTimeout(timer); timer = setTimeout(tick, autoDelay(ex.steps[Math.max(0, i - 1)], speed)); }
  });
  const onKey = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (['input', 'select', 'textarea'].includes(tag)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); stopAuto(); go(i + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); stopAuto(); go(i - 1); }
    else if (e.key === 'Home') { e.preventDefault(); stopAuto(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); stopAuto(); go(n); }
    else if (e.key === ' ' && root.contains(e.target)) { e.preventDefault(); if (timer) stopAuto(); else startAuto(); }
  };
  document.addEventListener('keydown', onKey);
  // Wischen auf dem Bild: links = weiter, rechts = zurück
  let sx = null, sy = null;
  fig.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  fig.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) { stopAuto(); go(i + (dx < 0 ? 1 : -1)); }
    sx = null;
  }, { passive: true });
  draw();
  return () => { stopAuto(); document.removeEventListener('keydown', onKey); };
}

export function playerHTML(ex, topicLabel, nr) {
  return `<article class="paper ex" data-ex="${ex.id}">
    <p class="kicker">${esc(topicLabel)} · Beispiel ${nr} von 3${ex.src ? ` · Vorlesung: ${esc(ex.src)}` : ''}</p>
    <h1>${prose(esc(ex.title))}</h1>
    <section class="extask"><h4>Aufgabe</h4>${prose(ex.task)}</section>
    <div class="player" tabindex="-1">
      <div class="pleft"><div class="pfig" aria-live="polite"></div>
        <div class="pctl" role="toolbar" aria-label="Schritte">
          <button type="button" class="btn small ghost" data-first aria-label="Zum Anfang">⏮</button>
          <button type="button" class="btn small" data-prev>← Zurück</button>
          <button type="button" class="btn small auto" data-auto aria-pressed="false">▶ Auto</button>
          <button type="button" class="btn small" data-next>Weiter →</button>
          <label class="spd">Tempo <select data-speed><option value="0.6">langsam</option><option value="1" selected>normal</option><option value="1.6">schnell</option></select></label>
          <span class="pcnt" data-cnt></span>
          <div class="pdots"></div>
        </div>
        <p class="phint mut">Tasten: <kbd>→</kbd> weiter, <kbd>←</kbd> zurück, Leertaste Auto/Pause. Auf dem Handy auch über das Bild wischen.</p>
      </div>
      <ol class="psteps">${stepsHTML(ex)}</ol>
    </div>
    <aside class="box tip pres" hidden><h4>Ergebnis</h4>${prose(ex.result)}</aside>
  </article>`;
}
