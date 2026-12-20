// Leitungs-Simulator: hinlaufende Welle u⁺, rücklaufende Welle u⁻ und ihre Summe u,
// einmal beim Einschalten (Sprung) und einmal im stationären Sinusbetrieb.
import { C, cabs, carg, fmt, fmtUnit } from './core.js';
import { steadyLine, stepLine, OPEN } from './line.js';
import { plot } from './plot.js';
import { W, res, txt, lab, term, svg, src, zbox } from './schem.js';
import { esc } from './schem.js';

const K = (s, d = false) => (window.katex ? window.katex.renderToString(s, { throwOnError: false, displayMode: d }) : esc(s));
const f3 = (x) => fmt(x, 3);
const cfmt = (z) => {
  if (Math.abs(z.im) < 1e-9 * Math.max(1, Math.abs(z.re))) return fmt(z.re, 4);
  return `${fmt(z.re, 4)} ${z.im < 0 ? '−' : '+'} j${fmt(Math.abs(z.im), 4)}`;
};

export function mountLine(root) {
  const st = { mode: 'step', ZW: 50, Ri: 50, term: 'R', R2: 150, X2: 0, lam: 0.25, t: 0.6, playing: true, U0: 10, wt: 0 };
  let raf = 0, last = 0;

  root.innerHTML = `
  <div class="simgrid">
    <aside class="panel">
      <h3>Betriebsart</h3>
      <div class="seg" role="tablist">
        <button type="button" class="btn small" data-mode="step">Einschalten (Sprung)</button>
        <button type="button" class="btn small" data-mode="sin">Sinus (stationär)</button>
      </div>
      <h3>Leitung und Quelle</h3>
      <label class="prm"><span>${K('Z_W')}</span><input type="range" data-k="ZW" min="25" max="150" step="1"><output data-o="ZW"></output></label>
      <label class="prm"><span>${K('R_i')} (Quelle)</span><input type="range" data-k="Ri" min="1" max="300" step="1"><output data-o="Ri"></output></label>
      <button type="button" class="btn small" data-act="match-src">${'R_i = Z_W setzen'}</button>
      <h3>Abschluss am Ende</h3>
      <div class="seg">
        <button type="button" class="btn small" data-term="short">Kurzschluss</button>
        <button type="button" class="btn small" data-term="R">Widerstand</button>
        <button type="button" class="btn small" data-term="open">Leerlauf</button>
      </div>
      <label class="prm rrow"><span>${K('R_2')}</span><input type="range" data-k="R2" min="0" max="1000" step="1"><output data-o="R2"></output></label>
      <label class="prm xrow"><span>${K('X_2')} (Blindanteil)</span><input type="range" data-k="X2" min="-200" max="200" step="1"><output data-o="X2"></output></label>
      <button type="button" class="btn small" data-act="match">${'R_2 = Z_W (Anpassung)'}</button>
      <div class="lenrow"><h3>Länge</h3>
      <label class="prm"><span>${K('l/\\lambda')}</span><input type="range" data-k="lam" min="0.02" max="1.5" step="0.005"><output data-o="lam"></output></label>
      <div class="seg"><button type="button" class="btn small" data-l="0.125">λ/8</button><button type="button" class="btn small" data-l="0.25">λ/4</button><button type="button" class="btn small" data-l="0.5">λ/2</button><button type="button" class="btn small" data-l="0.375">3λ/8</button></div></div>
      <div class="lnums"></div>
    </aside>
    <section class="simmain">
      <figure class="schwrap"><div class="lsch"></div></figure>
      <div class="ctrl"><button type="button" class="btn play">❚❚ Pause</button><span class="tcl"></span>
        <label class="tslider">Zeit <input type="range" class="ts" min="0" max="1000" step="1"></label></div>
      <p class="mut small">Die Fläche zwischen den Leitern zeigt die Spannung u(x) an jedem Ort: blau positiv, orange negativ, kräftiger = größer.</p>
      <div class="lplots"></div>
      <h3>Was passiert hier? Schritt für Schritt mit deinen Zahlen</h3>
      <div class="lexp"></div>
    </section>
  </div>`;
  const $ = (s) => root.querySelector(s);
  const range = (k) => root.querySelector(`input[data-k="${k}"]`);
  // R2 Schieber logarithmisch 1 Ω … 10 kΩ
  const r2to = (v) => Math.round((Math.log10(v) / 4) * 1000);
  const r2from = (s) => Number((10 ** ((s / 1000) * 4)).toPrecision(3));

  function Z2() {
    if (st.term === 'short') return C(0);
    if (st.term === 'open') return OPEN;
    return C(st.R2, st.mode === 'sin' ? st.X2 : 0);
  }
  function syncControls() {
    range('ZW').value = st.ZW; range('Ri').value = st.Ri; range('R2').value = r2to(st.R2); range('X2').value = st.X2; range('lam').value = st.lam;
    root.querySelector('[data-o=ZW]').textContent = `${st.ZW} Ω`;
    root.querySelector('[data-o=Ri]').textContent = `${st.Ri} Ω`;
    root.querySelector('[data-o=R2]').textContent = fmtUnit(st.R2, 'Ω', 3);
    root.querySelector('[data-o=X2]').textContent = `${st.X2} Ω`;
    root.querySelector('[data-o=lam]').textContent = f3(st.lam);
    root.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === st.mode));
    root.querySelectorAll('[data-term]').forEach((b) => b.classList.toggle('on', b.dataset.term === st.term));
    $('.rrow').style.display = st.term === 'R' ? '' : 'none';
    $('.xrow').style.display = st.term === 'R' && st.mode === 'sin' ? '' : 'none';
    $('.lenrow').style.display = st.mode === 'sin' ? '' : 'none';
    $('.tslider').style.display = st.mode === 'step' ? '' : 'none';
  }

  function drawSchematic() {
    const z2 = st.term === 'short' ? W([560, 60], [560, 140]) + txt(575, 104, 'Kurzschluss', { anchor: 'start', cls: 'vl' })
      : st.term === 'open' ? W([540, 60], [552, 60]) + W([540, 140], [552, 140]) + txt(566, 104, 'offen', { anchor: 'start', cls: 'vl' })
        : W([540, 60], [560, 60]) + res(560, 60, 560, 140, 'Z2') + W([540, 140], [560, 140]) + lab(578, 98, st.X2 && st.mode === 'sin' ? 'Z' : 'R', '2', { anchor: 'start' }) +
          txt(578, 116, st.mode === 'sin' && st.X2 ? cfmt(C(st.R2, st.X2)) + ' Ω' : fmtUnit(st.R2, 'Ω', 3), { anchor: 'start' });
    return svg(660, 190,
      src(40, 60, 140, st.mode === 'sin' ? 'ac' : 'dc') + lab(14, 104, 'U', 'q', { anchor: 'start' }) +
      W([40, 60], [60, 60]) + res(60, 60, 120, 60, 'Ri') + lab(90, 46, 'R', 'i') + W([120, 60], [150, 60]) + W([40, 140], [150, 140]) +
      term(150, 60) + term(150, 140) +
      `<rect class="tline" x="150" y="56" width="390" height="8"/><rect class="tline" x="150" y="136" width="390" height="8"/>` +
      `<g class="ufill">${Array.from({ length: 78 }, (_, i) => `<rect x="${150 + i * 5}" y="66" width="5.2" height="68"/>`).join('')}</g>` +
      txt(345, 180, `Leitung, Z_W = ${st.ZW} Ω`, { cls: 'vl' }) +
      `<line class="ua wp" x1="210" y1="34" x2="300" y2="34" marker-end="url(#ah)"/>` + txt(255, 26, 'u⁺', { cls: 'big wpl' }) +
      txt(255, 48, 'hinlaufend', { cls: 'vl' }) +
      `<line class="ua wm" x1="480" y1="34" x2="390" y2="34" marker-end="url(#ah)"/>` + txt(435, 26, 'u⁻', { cls: 'big wml' }) +
      txt(435, 48, 'rücklaufend (reflektiert)', { cls: 'vl' }) +
      term(540, 60) + term(540, 140) + z2 +
      txt(150, 162, 'x = 0', { cls: 'vl' }) + txt(540, 162, 'x = l', { cls: 'vl' }) +
      '',
      'sch lsvg');
  }

  // ---------------- Erklärtext mit aktuellen Zahlen
  function explain() {
    const z2 = Z2();
    if (st.mode === 'step') {
      const L = stepLine({ U0: st.U0, Ri: st.Ri, ZW: st.ZW, R2: st.term === 'open' ? OPEN : st.term === 'short' ? 0 : st.R2 });
      const R2t = st.term === 'open' ? '\\infty' : st.term === 'short' ? '0' : fmt(st.R2, 4).replace(',', '{,}');
      const kind = Math.abs(L.r2) < 1e-9 ? 'Anpassung: Die Welle läuft im Widerstand aus, als wäre die Leitung unendlich lang. Nichts kommt zurück.'
        : L.r2 > 0 ? 'Abschluss größer als Z_W: Die reflektierte Welle hat dasselbe Vorzeichen, am Ende addieren sich die Spannungen (Leerlauf: Verdopplung).'
          : 'Abschluss kleiner als Z_W: Die reflektierte Welle hat das umgekehrte Vorzeichen, die Spannung am Ende wird kleiner (Kurzschluss: genau 0).';
      return `<ol class="steps">
        <li><b>Einschalten.</b> Die Quelle sieht zuerst nur den Wellenwiderstand, nicht den Abschluss (die Welle weiß noch nichts vom Ende). Spannungsteiler aus ${K('R_i')} und ${K('Z_W')}:
          ${K(`u^+ = U_0\\frac{Z_W}{R_i+Z_W} = ${fmt(st.U0, 3)}\\,\\text{V}\\cdot\\frac{${st.ZW}}{${st.Ri}+${st.ZW}} = ${fmt(L.a0, 4).replace(',', '{,}')}\\,\\text{V}`)}</li>
        <li><b>Am Ende</b> muss das ohmsche Gesetz des Abschlusses gelten. Die hinlaufende Welle allein hat ${K('u/i = Z_W')}; passt das nicht, entsteht eine reflektierte Welle mit
          ${K(`r_2 = \\frac{R_2 - Z_W}{R_2 + Z_W} = \\frac{${R2t} - ${st.ZW}}{${R2t} + ${st.ZW}} = ${fmt(L.r2, 4).replace(',', '{,}')}`)}, also ${K(`u^- = r_2\\,u^+ = ${fmt(L.r2 * L.a0, 4).replace(',', '{,}')}\\,\\text{V}`)}. ${esc(kind)}</li>
        <li><b>Zurück am Anfang</b> wird mit ${K(`r_1 = \\frac{R_i - Z_W}{R_i + Z_W} = ${fmt(L.r1, 4).replace(',', '{,}')}`)} erneut reflektiert. ${Math.abs(L.r1) < 1e-9 ? 'Hier ist R_i = Z_W: Die Quelle schluckt die rücklaufende Welle, danach ist Ruhe.' : 'Die Welle läuft hin und her, bis sich der Gleichstromwert einstellt.'}</li>
        <li><b>Nach langer Zeit</b> ist die Leitung nur noch ein Draht: ${K(`u(\\infty) = U_0\\frac{R_2}{R_i+R_2} = ${fmt(L.uInf, 4).replace(',', '{,}')}\\,\\text{V}`)}.</li>
        <li><b>Strom:</b> ${K('i = \\dfrac{u^+ - u^-}{Z_W}')}. Das Minus kommt daher, dass die rücklaufende Welle ihren Strom in die andere Richtung schiebt.</li></ol>`;
    }
    const bl = 2 * Math.PI * st.lam;
    const s = steadyLine({ Uq: st.U0, Ri: st.Ri, ZW: st.ZW, Z2: z2, betaL: bl });
    const r = cabs(s.r2);
    const swr = r < 1 - 1e-9 ? (1 + r) / (1 - r) : Infinity;
    const z2t = z2 === OPEN ? '\\infty' : cfmt(z2).replace(/,/g, '{,}');
    const tanb = Math.tan(bl);
    const special = Math.abs(st.lam % 0.5 - 0.25) < 1e-6 ? `λ/4-Fall: ${K('\\tan\\beta l \\to \\infty')}, Zähler und Nenner durch ${K('\\tan\\beta l')} teilen ⇒ ${K('Z_e = Z_W^2/Z_2')}.`
      : Math.abs(st.lam % 0.5) < 1e-6 || Math.abs(st.lam % 0.5 - 0.5) < 1e-6 ? `λ/2-Fall: ${K('\\tan\\beta l = 0')} ⇒ ${K('Z_e = Z_2')}: Die Leitung ist "unsichtbar".` : '';
    return `<ol class="steps">
      <li><b>Zwei Wellen.</b> ${K('\\underline U(x) = \\underline U^+e^{-j\\beta x} + \\underline U^-e^{+j\\beta x}')}: ${K('U^+')} läuft zum Ende, ${K('U^-')} läuft zurück. Jede Welle für sich hat ${K('U/I = \\pm Z_W')}.</li>
      <li><b>Reflexionsfaktor am Ende</b> ${K(`\\underline r_2 = \\frac{\\underline Z_2 - Z_W}{\\underline Z_2 + Z_W} = \\frac{${z2t} - ${st.ZW}}{${z2t} + ${st.ZW}}`)}: ${K(`|\\underline r_2| = ${fmt(r, 4).replace(',', '{,}')}`)}, Winkel ${esc(fmt((carg(s.r2) * 180) / Math.PI, 4))}°.</li>
      <li><b>Stehwelle.</b> Wo beide Wellen gleichphasig sind, addieren sie sich (Maximum ${K('|U^+|(1+|r|)')}), wo gegenphasig, ziehen sie sich ab (Minimum ${K('|U^+|(1-|r|)')}). Maxima liegen ${K('\\lambda/2')} auseinander. Welligkeit ${K('s = \\frac{1+|r|}{1-|r|}')} = ${Number.isFinite(swr) ? esc(fmt(swr, 4)) : '∞'}.</li>
      <li><b>Eingangsimpedanz</b> mit ${K(`\\beta l = 2\\pi\\frac{l}{\\lambda} = ${fmt(bl, 4).replace(',', '{,}')}`)} (${esc(fmt(st.lam * 360, 4))}°), ${K(`\\tan\\beta l = ${Math.abs(tanb) > 1e6 ? '\\infty' : fmt(tanb, 4).replace(',', '{,}')}`)}:
        ${K(`\\underline Z_e = Z_W\\frac{\\underline Z_2 + jZ_W\\tan\\beta l}{Z_W + j\\underline Z_2\\tan\\beta l} = ${cfmt(s.Ze).replace(/,/g, '{,}')}\\,\\Omega`)} ${special}</li></ol>`;
  }

  function paint(uOf, umax) {
    const cells = root.querySelectorAll('.ufill rect');
    cells.forEach((r, i) => {
      const u = uOf((i + 0.5) / cells.length);
      const a = Math.min(1, Math.abs(u) / (umax || 1));
      r.setAttribute('fill', u >= 0 ? '#2F6DB5' : '#C4682B');
      r.setAttribute('fill-opacity', (0.85 * a).toFixed(3));
    });
  }
  // ---------------- Diagramme
  function draw() {
    const host = $('.lplots');
    const Wd = Math.max(300, Math.min(900, host.clientWidth || 640));
    const H = Wd < 500 ? 190 : 220;
    const N = 240;
    const xs = Array.from({ length: N + 1 }, (_, i) => i / N);
    const xu = { f: 1, u: 'x/l' };
    let html = '';
    if (st.mode === 'step') {
      const R2 = st.term === 'open' ? OPEN : st.term === 'short' ? 0 : st.R2;
      const L = stepLine({ U0: st.U0, Ri: st.Ri, ZW: st.ZW, R2 });
      const snap = xs.map((x) => [x, L.at(x, st.t)]);
      const ymax = Math.max(st.U0, ...L.amp.slice(0, 12).map((_, k) => Math.abs(L.at(1, k + 1.01).u)), Math.abs(L.at(0, 2.01).u)) * 1.05;
      const P1 = plot({ W: Wd, H, t0: 0, t1: 1, xu, xl: 'Ort x / l', unit: 'V', ylo: -ymax * 0.6, yhi: ymax,
        series: [{ k: 'u', cls: 'c1 sum', pts: snap.map(([x, v]) => [x, v.u]) }, { k: 'p', cls: 'wp', pts: snap.map(([x, v]) => [x, v.up]) }, { k: 'm', cls: 'wm', pts: snap.map(([x, v]) => [x, v.um]) }] });
      paint((x) => L.at(x, st.t).u, ymax);
      const imax = Math.max(Math.abs(L.a0 / st.ZW) * 2.2, 1e-9);
      const P2 = plot({ W: Wd, H: H - 30, t0: 0, t1: 1, xu, xl: 'Ort x / l', unit: 'A', ylo: -imax, yhi: imax,
        series: [{ k: 'i', cls: 'c4', pts: snap.map(([x, v]) => [x, v.i]) }] });
      const tmax = 10;
      const ts = Array.from({ length: 801 }, (_, i) => (i / 800) * tmax);
      const P3 = plot({ W: Wd, H: H - 20, t0: 0, t1: tmax, xu: { f: 1, u: 'T' }, xl: 't / T  (T = Laufzeit l/v)', unit: 'V', cursor: st.t,
        series: [{ k: 'a', cls: 'c2', pts: ts.map((t) => [t, L.at(0, t).u]) }, { k: 'e', cls: 'c3', pts: ts.map((t) => [t, L.at(1, t).u]) }],
        marks: { hlines: [{ y: L.uInf, label: 'u(∞)' }] } });
      html = `<div class="legend"><span class="lg wp">u⁺ (Summe aller hinlaufenden Wellen)</span><span class="lg wm">u⁻ (Summe aller rücklaufenden Wellen)</span><span class="lg c1">u = u⁺ + u⁻ (messbar)</span></div>${P1.svg}
        <div class="legend"><span class="lg c4">i = (u⁺ − u⁻)/Z_W</span></div>${P2.svg}
        <div class="legend"><span class="lg c2">u am Anfang (x = 0)</span><span class="lg c3">u am Ende (x = l)</span></div>${P3.svg}`;
      $('.tcl').textContent = `t = ${fmt(st.t, 3)} T`;
    } else {
      const s = steadyLine({ Uq: st.U0, Ri: st.Ri, ZW: st.ZW, Z2: Z2(), betaL: 2 * Math.PI * st.lam });
      const ph = (z) => cabs(z) * Math.cos(st.wt + carg(z));
      const env = xs.map((x) => cabs(s.U(x)));
      const ymax = Math.max(...env, cabs(s.Up) * 2) * 1.05;
      const P1 = plot({ W: Wd, H, t0: 0, t1: 1, xu, xl: 'Ort x / l', unit: 'V', ylo: -ymax, yhi: ymax,
        series: [
          { k: 'u', cls: 'c1 sum', pts: xs.map((x) => [x, ph(s.U(x))]) },
          { k: 'p', cls: 'wp', pts: xs.map((x) => [x, ph(s.fw(x))]) },
          { k: 'm', cls: 'wm', pts: xs.map((x) => [x, ph(s.bw(x))]) },
          { k: 'e1', cls: 'env', dash: true, pts: xs.map((x, i) => [x, env[i]]) },
          { k: 'e2', cls: 'env', dash: true, pts: xs.map((x, i) => [x, -env[i]]) },
        ] });
      paint((x) => ph(s.U(x)), ymax);
      const ienv = xs.map((x) => cabs(s.I(x)));
      const imax = Math.max(...ienv, (cabs(s.Up) * 2) / st.ZW) * 1.05;
      const P2 = plot({ W: Wd, H: H - 30, t0: 0, t1: 1, xu, xl: 'Ort x / l', unit: 'A', ylo: -imax, yhi: imax,
        series: [
          { k: 'i', cls: 'c4', pts: xs.map((x) => [x, ph(s.I(x))]) },
          { k: 'e1', cls: 'env', dash: true, pts: xs.map((x, i) => [x, ienv[i]]) },
          { k: 'e2', cls: 'env', dash: true, pts: xs.map((x, i) => [x, -ienv[i]]) },
        ] });
      html = `<div class="legend"><span class="lg wp">u⁺ hinlaufend</span><span class="lg wm">u⁻ rücklaufend</span><span class="lg c1">u = u⁺ + u⁻</span><span class="lg env">Stehwellen-Hülle |U(x)|</span></div>${P1.svg}
        <div class="legend"><span class="lg c4">i(x)</span><span class="lg env">|I(x)|</span></div>${P2.svg}
        <p class="mut">Spannung und Strom haben ihre Maxima an verschiedenen Orten: Wo die Spannung ein Maximum hat, hat der Strom ein Minimum (λ/4 versetzt).</p>`;
      $('.tcl').textContent = 'Momentaufnahme, läuft mit ωt';
    }
    host.innerHTML = html;
  }
  function full() {
    syncControls();
    $('.lsch').innerHTML = drawSchematic();
    $('.lexp').innerHTML = explain();
    draw();
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (st.playing) {
      if (st.mode === 'step') {
        st.t += dt * 0.6;
        if (st.t > 10) st.t = 0;
        $('.ts').value = Math.round(st.t * 100);
      } else st.wt += dt * 2.2;
      draw();
    }
    raf = requestAnimationFrame(frame);
  }

  root.querySelectorAll('input[data-k]').forEach((el) => el.addEventListener('input', () => {
    const k = el.dataset.k;
    st[k] = k === 'R2' ? r2from(Number(el.value)) : Number(el.value);
    full();
  }));
  $('.ts').addEventListener('input', (e) => { st.t = Number(e.target.value) / 100; st.playing = false; $('.play').textContent = '▶ Abspielen'; draw(); });
  root.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { st.mode = b.dataset.mode; full(); }));
  root.querySelectorAll('[data-term]').forEach((b) => b.addEventListener('click', () => { st.term = b.dataset.term; st.t = 0; full(); }));
  root.querySelectorAll('[data-l]').forEach((b) => b.addEventListener('click', () => { st.lam = Number(b.dataset.l); full(); }));
  root.querySelector('[data-act=match]').addEventListener('click', () => { st.term = 'R'; st.R2 = st.ZW; st.X2 = 0; st.t = 0; full(); });
  root.querySelector('[data-act=match-src]').addEventListener('click', () => { st.Ri = st.ZW; st.t = 0; full(); });
  $('.play').addEventListener('click', () => {
    st.playing = !st.playing;
    $('.play').textContent = st.playing ? '❚❚ Pause' : '▶ Abspielen';
    if (st.playing && st.mode === 'step' && st.t >= 9.9) st.t = 0;
  });
  full();
  raf = requestAnimationFrame(frame);
  let rt;
  const onResize = () => { clearTimeout(rt); rt = setTimeout(draw, 120); };
  window.addEventListener('resize', onResize);
  return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
}
