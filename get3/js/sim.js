// Simulator: Schaltbild mit klickbarem Schalter und Stromfluss-Animation, Parameter, Schaltfolge,
// Zeitdiagramme mit τ-, Tangenten- und 63-%-Marken, Soll = Ist.
import { MODEL, defaultParams } from './circuits.js';
import { piecewise, characterize, particular, eigen, fmt, fmtUnit, parseNum, cabs } from './core.js';
import { plot, timeUnit } from './plot.js';
import { FLOWS, flowValue, pathLen } from './flows.js';
import { esc } from './schem.js';

const K = (s, d = false) => (window.katex ? window.katex.renderToString(s, { throwOnError: false, displayMode: d }) : esc(s));
const CLS = ['c1', 'c2', 'c3', 'c4'];

function logSlider(q) {
  const a = Math.log10(q.min), b = Math.log10(q.max);
  return { to: (v) => Math.round(((Math.log10(v) - a) / (b - a)) * 1000), from: (s) => 10 ** (a + (s / 1000) * (b - a)), max: 1000, step: 1 };
}
function linSlider(q) {
  return { to: (v) => v, from: (s) => Number(s), max: q.max, step: q.step, min: q.min };
}
// auf 3 signifikante Stellen runden (Schiebereglerwerte)
const r3 = (v) => Number(v.toPrecision(3));

export function mountSim(root, id, preset = null, opts = {}) {
  const m = MODEL[id];
  const st = {
    p: { ...defaultParams(m), ...(preset?.params || {}) },
    pos0: preset?.pos0 || m.defaults.pos0,
    init: preset?.init || m.defaults.init,
    x0c: preset?.x0 ? preset.x0.slice() : m.states.map(() => 0),
    events: (preset?.events || m.defaults.events).map((e) => ({ ...e })),
    show: new Set(m.show),
    tc: null,
    playing: false,
  };
  let sim, win, plots = [], flowEls = [], raf = 0, lastFrame = 0, lastPlot = 0, iRef = 1;

  root.innerHTML = `
  <div class="simgrid">
    <aside class="panel">
      <h3>Parameter</h3><div class="params"></div>
      <h3>Anfangszustand</h3><div class="init"></div>
      <h3>Schaltfolge</h3><div class="events"></div>
      <div class="stamp"></div>
    </aside>
    <section class="simmain">
      <p class="intro">${esc(m.intro)}</p>
      <figure class="schwrap"><div class="sch-host"></div>
        <figcaption><span class="poslab"></span> · <span class="hint">Schalter anklicken: er wird zum Zeitpunkt des Cursors umgelegt. Die Punkte zeigen den Strom (technische Stromrichtung), schneller = mehr Strom.</span></figcaption>
      </figure>
      <div class="ctrl">
        <button class="btn play" type="button">▶ Abspielen</button>
        <button class="btn" type="button" data-act="reset">Zurücksetzen</button>
        <span class="tcl"></span>
      </div>
      <div class="chips"></div>
      <div class="plots"></div>
      <div class="readout"></div>
      <div class="kenn"></div>
    </section>
  </div>`;
  const $ = (s) => root.querySelector(s);

  // ---------------- Parameter
  function renderParams() {
    $('.params').innerHTML = m.params.map((q) => {
      if (q.type === 'select') {
        return `<label class="prm"><span>${esc(q.label)}</span><select data-k="${q.k}">${q.options.map(([v, l]) => `<option value="${v}"${st.p[q.k] === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
      }
      const s = q.log ? logSlider(q) : linSlider(q);
      return `<label class="prm"><span class="pl">${K(q.label)}</span>
        <input type="range" data-k="${q.k}" min="${s.min ?? 0}" max="${s.max}" step="${s.step}" value="${s.to(st.p[q.k])}" aria-label="${esc(q.label)}">
        <input type="text" class="pv" data-v="${q.k}" value="${esc(fmtUnit(st.p[q.k], q.unit, 3))}" aria-label="Wert ${esc(q.label)}"></label>`;
    }).join('');
    $('.params').querySelectorAll('input[type=range]').forEach((el) => el.addEventListener('input', () => {
      const q = m.params.find((x) => x.k === el.dataset.k);
      const s = q.log ? logSlider(q) : linSlider(q);
      st.p[q.k] = q.log ? r3(s.from(Number(el.value))) : Number(el.value);
      $(`[data-v="${q.k}"]`).value = fmtUnit(st.p[q.k], q.unit, 3);
      update();
    }));
    $('.params').querySelectorAll('input.pv').forEach((el) => el.addEventListener('change', () => {
      const q = m.params.find((x) => x.k === el.dataset.v);
      const v = parseNum(el.value.replace(q.unit, ''));
      if (Number.isFinite(v) && v >= q.min && v <= q.max) {
        st.p[q.k] = v;
        const s = q.log ? logSlider(q) : linSlider(q);
        $(`input[type=range][data-k="${q.k}"]`).value = s.to(v);
        el.classList.remove('bad');
        update();
      } else el.classList.add('bad');
      el.value = fmtUnit(st.p[q.k], q.unit, 3);
    }));
    $('.params').querySelectorAll('select').forEach((el) => el.addEventListener('change', () => { st.p[el.dataset.k] = el.value; update(); }));
  }

  // ---------------- Anfangszustand
  function renderInit() {
    const stateTex = m.states.map((k) => m.quantities.find((q) => q.k === k) || { tex: k, unit: '' });
    $('.init').innerHTML = `
      <label class="prm"><span>vor dem ersten Schalten</span><select class="initsel">
        <option value="zero"${st.init === 'zero' ? ' selected' : ''}>Speicher leer (alles 0)</option>
        <option value="steady"${st.init === 'steady' ? ' selected' : ''}>eingeschwungen in Stellung ${st.pos0}</option>
        <option value="custom"${st.init === 'custom' ? ' selected' : ''}>eigene Werte</option></select></label>
      <label class="prm"><span>Stellung vor dem ersten Schalten</span><select class="pos0">${m.positions.map((p) => `<option value="${p}"${p === st.pos0 ? ' selected' : ''}>${p}: ${esc(m.posLabel[p])}</option>`).join('')}</select></label>
      ${st.init === 'custom' ? m.states.map((k, i) => `<label class="prm"><span>${K(stateTex[i].tex.split('=')[0] + '(-0)')}</span><input type="text" class="pv x0" data-i="${i}" value="${esc(fmt(st.x0c[i], 4))}"> ${esc(stateTex[i].unit)}</label>`).join('') : ''}`;
    $('.initsel').addEventListener('change', (e) => { st.init = e.target.value; renderInit(); update(); });
    $('.pos0').addEventListener('change', (e) => { st.pos0 = e.target.value; renderInit(); update(); });
    root.querySelectorAll('.x0').forEach((el) => el.addEventListener('change', () => {
      const v = parseNum(el.value);
      if (Number.isFinite(v)) { st.x0c[Number(el.dataset.i)] = v; update(); }
    }));
  }

  // ---------------- Schaltfolge
  function renderEvents() {
    const tu = win ? win.tu : { f: 1e-3, u: 'ms' };
    st.events.sort((a, b) => a.t - b.t);
    $('.events').innerHTML = `<table class="evt"><thead><tr><th>t / ${tu.u}</th><th>Stellung</th><th></th></tr></thead><tbody>${st.events.map((e, i) => `
      <tr><td><input type="text" class="pv et" data-i="${i}" value="${esc(fmt(e.t / tu.f, 4))}" aria-label="Schaltzeitpunkt ${i + 1}"></td>
      <td><select class="ep" data-i="${i}">${m.positions.map((p) => `<option${p === e.pos ? ' selected' : ''}>${p}</option>`).join('')}</select></td>
      <td><button class="x" type="button" data-del="${i}" aria-label="entfernen">×</button></td></tr>`).join('')}</tbody></table>
      <button class="btn small add" type="button">+ Schaltzeitpunkt</button>`;
    root.querySelectorAll('.et').forEach((el) => el.addEventListener('change', () => {
      const v = parseNum(el.value);
      if (Number.isFinite(v)) { st.events[Number(el.dataset.i)].t = v * tu.f; renderEvents(); update(); }
    }));
    root.querySelectorAll('.ep').forEach((el) => el.addEventListener('change', () => { st.events[Number(el.dataset.i)].pos = el.value; update(); }));
    root.querySelectorAll('[data-del]').forEach((el) => el.addEventListener('click', () => { st.events.splice(Number(el.dataset.del), 1); renderEvents(); update(); }));
    $('.add').addEventListener('click', () => {
      const last = st.events[st.events.length - 1];
      const seg = sim.segs[sim.segs.length - 1];
      const ch = characterize(seg.sys);
      const dt = ch.order === 1 ? 2 * ch.tau : 3 * (ch.tauEnv || ch.T?.[0] || 0.01);
      const pos = last ? m.positions.find((p) => p !== last.pos) : m.positions[0];
      st.events.push({ t: last ? last.t + r3(dt) : 0, pos });
      renderEvents(); update();
    });
  }

  // ---------------- Rechnung
  function x0() {
    if (st.init === 'custom') return st.x0c.slice();
    if (st.init === 'steady') {
      const src = m.source(st.p, st.pos0);
      if (src.kind === 'dc') return particular(m.system(st.p, st.pos0), src).dc.slice();
    }
    return m.states.map(() => 0);
  }
  function charTime(seg) {
    const ch = characterize(seg.sys);
    if (ch.order === 1) return { t: 5 * ch.tau, ch };
    if (ch.kind === 'complex') {
      const per = (2 * Math.PI) / ch.wD;
      return { t: Math.min(5 * ch.tauEnv, 12 * per), ch };
    }
    return { t: 5 * ch.T[0], ch };
  }
  function compute() {
    sim = piecewise(m, st.p, st.pos0, x0(), st.events);
    const evT = st.events.map((e) => e.t).sort((a, b) => a - b);
    const first = evT.length ? evT[0] : 0;
    const last = evT.length ? evT[evT.length - 1] : 0;
    let tail = charTime(sim.segs[sim.segs.length - 1]).t;
    if (m.sine) tail = Math.max(tail, 3 / st.p.f);
    if (!Number.isFinite(tail) || tail <= 0) tail = 1;
    const t1 = last + tail;
    const span = t1 - first;
    const t0 = first - 0.1 * span;
    win = { t0, t1, tu: timeUnit(span) };
    if (st.tc === null || st.tc < t0 || st.tc > t1) st.tc = first + 0.06 * span;
    // Abtastung inkl. links-/rechtsseitiger Werte an Schaltzeitpunkten
    const N = 700;
    const ts = [];
    for (let i = 0; i <= N; i++) ts.push(t0 + (i / N) * (t1 - t0));
    const pts = Object.fromEntries(m.quantities.map((q) => [q.k, []]));
    const all = [...ts.map((t) => ({ t })), ...evT.map((t) => ({ t, ev: true }))].sort((a, b) => a.t - b.t || (a.ev ? 1 : -1));
    for (const s of all) {
      if (s.ev) {
        const yl = sim.yLeft(s.t), yr = sim.yAt(s.t);
        for (const q of m.quantities) { pts[q.k].push([s.t, yl[q.k]]); pts[q.k].push([s.t, yr[q.k]]); }
      } else {
        const y = sim.yAt(s.t);
        for (const q of m.quantities) pts[q.k].push([s.t, y[q.k]]);
      }
    }
    win.pts = pts;
    // Bezugsstrom für die Animation: größter Strom im Fenster
    iRef = 1e-30;
    const fl = FLOWS[m.id];
    for (const p of m.positions) for (const f of fl(p, st.p)) {
      for (const s of ts) { const v = Math.abs(flowValue(f, sim.yAt(s))); if (v > iRef) iRef = v; }
    }
  }

  // ---------------- Marken für die Hauptgröße
  function marks(unit) {
    const mk = { vlines: [], hlines: [], lines: [], dots: [] };
    const extra = [];
    const mq = m.quantities.find((q) => q.k === m.main);
    if (mq.unit !== unit || !st.show.has(m.main)) return { mk, extra };
    const idx = m.states.indexOf(m.main);
    for (const ev of st.events) mk.vlines.push({ t: ev.t, label: `→ ${ev.pos}`, cls: 'evl' });
    for (const s of sim.segs) {
      if (s.frozen) continue;
      const end = Math.min(s.t1, win.t1);
      const ch = characterize(s.sys);
      if (s.src.kind === 'ac') {
        const P = particular(s.sys, s.src);
        const pp = [];
        for (let i = 0; i <= 300; i++) { const t = s.t0 + (i / 300) * (end - s.t0); pp.push([t, P.at(t)[idx]]); }
        extra.push({ k: 'stat', cls: 'stat', dash: true, pts: pp });
        continue;
      }
      const xinf = particular(s.sys, s.src).dc[idx];
      mk.hlines.push({ y: xinf, t0: s.t0, t1: end, label: `${mq.tex.split('=')[0].replace(/[{}\\]/g, '')}(∞)` });
      if (ch.order === 1 && Number.isFinite(ch.tau)) {
        const xs = s.x0[idx];
        const tt = s.t0 + ch.tau;
        if (tt < end) {
          mk.vlines.push({ t: tt, label: 'τ', cls: 'tau' });
          mk.lines.push({ t0: s.t0, y0: xs, t1: tt, y1: xinf, cls: 'tang' });
          mk.dots.push({ t: tt, y: xs + (1 - Math.exp(-1)) * (xinf - xs), label: '63 %' });
        }
      }
    }
    return { mk, extra };
  }

  // ---------------- Zeichnen
  function renderPlots() {
    const host = $('.plots');
    const Wd = Math.max(300, Math.min(900, host.clientWidth || 640));
    const units = [...new Set(m.quantities.filter((q) => st.show.has(q.k)).map((q) => q.unit))];
    plots = [];
    host.innerHTML = units.map((u) => `<div class="pbox" data-u="${u}"></div>`).join('');
    units.forEach((u) => {
      const qs = m.quantities.filter((q) => q.unit === u && st.show.has(q.k));
      const { mk, extra } = marks(u);
      const series = qs.map((q) => ({ k: q.k, cls: CLS[m.quantities.indexOf(q)], pts: win.pts[q.k] })).concat(extra);
      const P = plot({ W: Wd, H: Wd < 500 ? 200 : 230, t0: win.t0, t1: win.t1, series, marks: mk, unit: u, cursor: st.tc, reveal: st.playing ? st.tc : null });
      const box = host.querySelector(`[data-u="${u}"]`);
      box.innerHTML = `<div class="legend">${qs.map((q) => `<span class="lg ${CLS[m.quantities.indexOf(q)]}">${K(q.tex)}</span>`).join('')}${extra.length ? '<span class="lg stat">stationär</span>' : ''}</div>` + P.svg;
      const svgEl = box.querySelector('svg');
      const setT = (ev) => {
        const r = svgEl.getBoundingClientRect();
        const px = ((ev.clientX - r.left) / r.width) * P.W;
        st.tc = Math.max(win.t0, Math.min(win.t1, P.tOf(px)));
        moveCursor();
      };
      svgEl.addEventListener('pointermove', (ev) => { if (!st.playing) setT(ev); });
      svgEl.addEventListener('pointerdown', (ev) => { if (st.playing) stopPlay(); setT(ev); });
      plots.push({ P, svgEl });
    });
  }
  function moveCursor() {
    for (const { P, svgEl } of plots) {
      const c = svgEl.querySelector('.cur');
      const x = P.X(st.tc);
      if (c) { c.setAttribute('x1', x); c.setAttribute('x2', x); }
    }
    renderSchematic();
    renderReadout();
  }

  let schPos = null;
  function renderSchematic() {
    const seg = sim.segAt(st.tc);
    const pos = seg.pos;
    $('.poslab').textContent = `Stellung ${pos}: ${m.posLabel[pos]} (bei t = ${fmt(st.tc / win.tu.f, 3)} ${win.tu.u})`;
    if (schPos !== pos + JSON.stringify(st.p)) {
      schPos = pos + JSON.stringify(st.p);
      const host = $('.sch-host');
      host.innerHTML = m.draw(pos, st.p, { click: true });
      const svgEl = host.querySelector('svg');
      const fl = FLOWS[m.id](pos, st.p);
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'flows');
      g.innerHTML = fl.map((f) => `<polyline class="flow" points="${f.pts.map((p) => p.join(',')).join(' ')}"/>`).join('');
      svgEl.appendChild(g);
      flowEls = fl.map((f, i) => ({ f, el: g.children[i], off: 0, len: pathLen(f.pts) }));
      const sw = svgEl.querySelector('.sw');
      if (sw) {
        const toggle = () => flip();
        sw.addEventListener('click', toggle);
        sw.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      }
    }
    const y = sim.yAt(st.tc);
    for (const fe of flowEls) {
      const v = flowValue(fe.f, y);
      const rel = Math.min(1, Math.abs(v) / iRef);
      fe.v = v;
      fe.el.style.opacity = rel < 0.005 ? 0 : 0.35 + 0.65 * Math.sqrt(rel);
      fe.el.style.strokeWidth = 2.5 + 3 * Math.sqrt(rel);
    }
  }
  function animateFlows(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0);
    lastFrame = now;
    for (const fe of flowEls) {
      const speed = 70 * Math.max(-1, Math.min(1, (fe.v || 0) / iRef));
      fe.off -= speed * dt;
      fe.el.style.strokeDashoffset = fe.off;
    }
    if (st.playing) {
      const dur = 9;
      st.tc += ((win.t1 - win.t0) / dur) * dt;
      if (st.tc >= win.t1) { st.tc = win.t1; stopPlay(); }
      if (now - lastPlot > 60 || !st.playing) { lastPlot = now; renderPlots(); }
      renderSchematic();
      renderReadout();
    }
    raf = requestAnimationFrame(animateFlows);
  }
  function renderReadout() {
    const y = sim.yAt(st.tc);
    const ev = st.events.find((e) => Math.abs(e.t - st.tc) < (win.t1 - win.t0) / 700);
    const yl = ev ? sim.yLeft(ev.t) : null;
    $('.tcl').textContent = `Cursor t = ${fmt(st.tc / win.tu.f, 4)} ${win.tu.u}`;
    $('.readout').innerHTML = `<table class="ro"><tbody>${m.quantities.map((q, i) => `<tr><td><span class="lg ${CLS[i]}">${K(q.tex)}</span></td><td>${esc(fmtUnit(y[q.k], q.unit, 4))}</td>${yl ? `<td class="mut">vorher ${esc(fmtUnit(yl[q.k], q.unit, 4))}</td>` : ''}</tr>`).join('')}</tbody></table>`;
  }
  function renderChips() {
    $('.chips').innerHTML = m.quantities.map((q, i) => `<label class="chip"><input type="checkbox" data-q="${q.k}"${st.show.has(q.k) ? ' checked' : ''}><span class="lg ${CLS[i]}">${K(q.tex)}</span></label>`).join('');
    root.querySelectorAll('[data-q]').forEach((el) => el.addEventListener('change', () => {
      if (el.checked) st.show.add(el.dataset.q); else st.show.delete(el.dataset.q);
      renderPlots();
    }));
  }

  // ---------------- Soll = Ist und Kennwerte
  function renderStamp() {
    const rows = [];
    const seen = new Set();
    for (const s of sim.segs) {
      if (s.frozen || seen.has(s.pos)) continue;
      seen.add(s.pos);
      const h = m.hand(st.p, s.pos);
      const ch = characterize(s.sys);
      const idx = m.states.indexOf(m.main);
      const mq = m.quantities.find((q) => q.k === m.main);
      if (ch.order === 1) {
        rows.push([s.pos, h.tauTex, h.tau, ch.tau, 's']);
        if (s.src.kind === 'dc' && h.xinfTex) rows.push([s.pos, h.xinfTex, h.xinf, particular(s.sys, s.src).dc[idx], mq.unit]);
        if (s.src.kind === 'ac') rows.push([s.pos, h.ampTex, h.amp, cabs(particular(s.sys, s.src).ph[idx]), mq.unit]);
      } else {
        rows.push([s.pos, h.w0Tex, h.w0, ch.w0, '1/s']);
        rows.push([s.pos, h.DTex, h.D, ch.D, '']);
      }
    }
    const ok = rows.every((r) => Math.abs(r[2] - r[3]) <= 1e-9 * Math.max(1, Math.abs(r[3])));
    $('.stamp').innerHTML = `<h3>Soll = Ist</h3><p class="mut">Soll: Formel aus der Vorlesung. Ist: Eigenwerte und Endwert der Simulation.</p>
      <table class="si"><thead><tr><th>St.</th><th>Formel</th><th>Soll</th><th>Ist</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${K(r[1])}</td><td>${esc(fmtUnit(r[2], r[4], 4))}</td><td>${esc(fmtUnit(r[3], r[4], 4))}</td></tr>`).join('')}</tbody></table>
      <div class="stampbox ${ok ? 'ok' : 'bad'}">${ok ? 'Soll = Ist ✓' : 'Abweichung!'}</div>`;
  }
  function renderKenn() {
    const seg = sim.segs[sim.segs.length - 1];
    const ch = characterize(seg.sys);
    let html = '';
    if (ch.order === 2) {
      const kind = ch.kind === 'complex' ? `Schwingfall (D < 1): ${K('\\omega_D = \\omega_0\\sqrt{1-D^2}')} = ${esc(fmt(ch.wD, 4))} 1/s`
        : ch.kind === 'double' ? 'aperiodischer Grenzfall (D = 1)'
          : `Kriechfall (D > 1): ${K('T_1')} = ${esc(fmtUnit(ch.T[0], 's', 4))}, ${K('T_2')} = ${esc(fmtUnit(ch.T[1], 's', 4))}`;
      const e = eigen(seg.sys.A);
      const poles = e.kind === 'complex' ? [[e.alpha, e.beta], [e.alpha, -e.beta]] : e.l.map((l) => [l, 0]);
      const R = Math.max(ch.w0, ...poles.map((p) => Math.abs(p[0]))) * 1.25;
      const sx = (v) => 110 + (v / R) * 95, sy = (v) => 105 - (v / R) * 95;
      const pz = `<svg class="pz" viewBox="0 0 220 210" role="img" aria-label="Polplan"><line class="grid zero" x1="10" x2="210" y1="105" y2="105"/><line class="grid zero" x1="110" x2="110" y1="5" y2="205"/>
        <circle class="asym" cx="110" cy="105" r="${(ch.w0 / R) * 95}" fill="none"/>
        ${poles.map((p) => `<path class="pole" d="M${sx(p[0]) - 6},${sy(p[1]) - 6} l12,12 m0,-12 l-12,12"/>`).join('')}
        <text class="tick" x="206" y="100" text-anchor="end">Re s</text><text class="tick" x="115" y="16">Im s</text>
        <text class="tick" x="${110 - (ch.w0 / R) * 95 * 0.7}" y="${105 - (ch.w0 / R) * 95 * 0.72 - 4}" text-anchor="end">ω₀</text></svg>`;
      html = `<div class="kgrid"><div><h3>Kennwerte (letzter Abschnitt)</h3>
        <p>${K('\\omega_0')} = ${esc(fmt(ch.w0, 4))} 1/s, ${K('D')} = ${esc(fmt(ch.D, 4))}</p><p>${kind}</p>
        <p class="mut">Pole ${K('s_{1,2} = -\\omega_0\\left(D \\pm \\sqrt{D^2-1}\\right)')}. Zieh am Widerstand: Die Pole laufen auf dem Kreis mit Radius ω₀ zur reellen Achse, treffen sich bei D = 1 und laufen dann auseinander.</p></div>${pz}</div>`;
    } else if (m.sine) {
      const h = m.hand(st.p, '1');
      html = `<h3>Kennwerte</h3><p>${K('\\tau = RC')} = ${esc(fmtUnit(h.tau, 's', 4))}, ${K('\\omega\\tau')} = ${esc(fmt(2 * Math.PI * st.p.f * h.tau, 4))}</p>
        <p>Einschaltwinkel ohne Ausgleichsvorgang: ${K('\\varphi = \\arctan(\\omega\\tau) - 90^\\circ')} = ${esc(fmt(h.phiFree, 4))}°.
        <button class="btn small" type="button" data-phi="${h.phiFree}">φ darauf setzen</button></p>`;
    } else {
      const h = m.hand(st.p, seg.pos);
      html = `<h3>Kennwerte (letzter Abschnitt, Stellung ${seg.pos})</h3><p>${K(h.tauTex)} = ${esc(fmtUnit(h.tau, 's', 4))}, ${K(h.xinfTex)} = ${esc(fmtUnit(h.xinf, m.quantities.find((q) => q.k === m.main).unit, 4))}</p>
        <p class="mut">Merkformel ${K('x(t) = x(\\infty) + \\big(x(+0) - x(\\infty)\\big)\\,e^{-(t-t_0)/\\tau}')}. Die gestrichelte Tangente trifft den Endwert genau nach einer Zeitkonstante.</p>`;
    }
    $('.kenn').innerHTML = html;
    const b = root.querySelector('[data-phi]');
    if (b) b.addEventListener('click', () => {
      st.p.phi = Math.round(Number(b.dataset.phi) * 10) / 10;
      renderParams(); update();
    });
  }

  // ---------------- Schalter umlegen
  function flip() {
    const t = st.tc;
    const cur = sim.segAt(t).pos;
    const next = m.positions.find((p) => p !== cur);
    st.events = st.events.filter((e) => e.t < t);
    st.events.push({ t: r3(t) === 0 ? 0 : r3(t), pos: next });
    renderEvents();
    update(true);
  }

  function update(keepCursor) {
    const tc = st.tc;
    compute();
    if (keepCursor && tc !== null) st.tc = Math.min(win.t1, Math.max(win.t0, tc));
    schPos = null;
    renderPlots();
    renderSchematic();
    renderReadout();
    renderStamp();
    renderKenn();
  }
  function stopPlay() {
    st.playing = false;
    $('.play').textContent = '▶ Abspielen';
    renderPlots();
  }
  $('.play').addEventListener('click', () => {
    if (st.playing) { stopPlay(); return; }
    st.playing = true;
    if (st.tc >= win.t1 * 0.999 || st.tc > win.t0 + 0.9 * (win.t1 - win.t0)) st.tc = win.t0;
    $('.play').textContent = '❚❚ Pause';
  });
  root.querySelector('[data-act=reset]').addEventListener('click', () => {
    Object.assign(st, {
      p: { ...defaultParams(m), ...(preset?.params || {}) }, pos0: preset?.pos0 || m.defaults.pos0, init: preset?.init || m.defaults.init,
      x0c: preset?.x0 ? preset.x0.slice() : m.states.map(() => 0), events: (preset?.events || m.defaults.events).map((e) => ({ ...e })), tc: null,
    });
    renderParams(); renderInit(); compute(); renderEvents(); update();
  });

  renderParams();
  renderInit();
  compute();
  renderEvents();
  renderChips();
  update();
  raf = requestAnimationFrame(animateFlows);
  let rt;
  const onResize = () => { clearTimeout(rt); rt = setTimeout(renderPlots, 120); };
  window.addEventListener('resize', onResize);
  return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
}
