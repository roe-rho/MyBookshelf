// Simulationsmodelle: Netzwerk je Schalterstellung als  x' = A x + b e,  y = c x + d e.
// Die Herleitung jeder Zeile steht im Kommentar daneben; Tests prüfen sie gegen RK4
// und gegen die Handformeln der Vorlesung (τ, Anfangs- und Endwert).
import { W, dot, term, res, ind, cap, src, uArrow, iArrow, switch2, lab, txt, svg, zbox } from './schem.js';
import { fmtUnit } from './core.js';

const par = (a, b) => (a * b) / (a + b);
const lv = (p, k, u) => (p ? fmtUnit(p[k], u, 3) : '');

// ---------------------------------------------------------------- RC laden/entladen
const rc = {
  id: 'rc',
  title: 'RC-Glied: Laden und Entladen',
  intro: 'Stellung 1 lädt den Kondensator über R₁, Stellung 2 entlädt ihn über R₂. Die Kondensatorspannung bleibt beim Umschalten stetig, der Strom springt.',
  params: [
    { k: 'U0', label: 'U_0', unit: 'V', min: 1, max: 24, step: 0.5, v: 10 },
    { k: 'R1', label: 'R_1', unit: 'Ω', min: 100, max: 100e3, log: true, v: 1000 },
    { k: 'R2', label: 'R_2', unit: 'Ω', min: 100, max: 100e3, log: true, v: 2000 },
    { k: 'C', label: 'C', unit: 'F', min: 1e-6, max: 1e-3, log: true, v: 100e-6 },
  ],
  positions: ['1', '2'],
  posLabel: { 1: 'Laden über R₁', 2: 'Entladen über R₂' },
  states: ['uC'],
  main: 'uC',
  defaults: { pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }, { t: 0.3, pos: '2' }] },
  quantities: [
    { k: 'uC', tex: 'u_C', unit: 'V' },
    { k: 'uR1', tex: 'u_{R1}', unit: 'V' },
    { k: 'uR2', tex: 'u_{R2}', unit: 'V' },
    { k: 'iC', tex: 'i_C', unit: 'A' },
  ],
  show: ['uC', 'iC'],
  source: (p, pos) => ({ kind: 'dc', E: pos === '1' ? p.U0 : 0 }),
  system(p, pos) {
    if (pos === '1') {
      const g = 1 / (p.R1 * p.C); // C u_C' = (U0 − u_C)/R1
      return {
        A: [[-g]], b: [g],
        out: { uC: { c: [1] }, iC: { c: [-1 / p.R1], d: 1 / p.R1 }, uR1: { c: [-1], d: 1 }, uR2: { c: [0] } },
      };
    }
    const g = 1 / (p.R2 * p.C); // C u_C' = −u_C/R2
    return { A: [[-g]], b: [0], out: { uC: { c: [1] }, iC: { c: [-1 / p.R2] }, uR1: { c: [0] }, uR2: { c: [1] } } };
  },
  hand(p, pos) {
    return pos === '1'
      ? { tau: p.R1 * p.C, tauTex: '\\tau = R_1 C', xinf: p.U0, xinfTex: 'u_C(\\infty) = U_0' }
      : { tau: p.R2 * p.C, tauTex: '\\tau = R_2 C', xinf: 0, xinfTex: 'u_C(\\infty) = 0' };
  },
  draw(pos, p, o = {}) {
    const ks = [[212, 50], [212, 88]];
    return svg(470, 215,
      src(50, 50, 170, 'dc') + uArrow(22, 85, 22, 135, 'U', '0', { left: true }) +
      W([50, 50], [90, 50]) + res(90, 50, 160, 50, 'R1') + W([160, 50], [212, 50]) +
      lab(125, 36, 'R', '1') + (p ? txt(125, 75, lv(p, 'R1', 'Ω')) : '') +
      W([212, 88], [212, 100]) + res(212, 100, 212, 150, 'R2') + W([212, 150], [212, 170]) +
      lab(232, 130, 'R', '2', { anchor: 'start' }) + (p ? txt(232, 146, lv(p, 'R2', 'Ω'), { anchor: 'start' }) : '') +
      switch2([252, 50], ks, pos === '1' ? 0 : 1, { click: o.click, ly: 32, lx: 238, label: 'S' }) +
      txt(203, 46, '1', { anchor: 'end', cls: 'pn2' }) + txt(203, 92, '2', { anchor: 'end', cls: 'pn2' }) +
      W([252, 50], [340, 50]) + iArrow(300, 50, 'r', 'i', 'C') +
      cap(340, 50, 340, 170, 'C') + lab(318, 115, 'C', '', { anchor: 'end' }) + (p ? txt(318, 131, lv(p, 'C', 'F'), { anchor: 'end' }) : '') +
      W([340, 50], [410, 50]) + term(410, 50) + W([340, 170], [410, 170]) + term(410, 170) +
      uArrow(410, 66, 410, 154, 'u', 'C', {}) +
      W([50, 170], [340, 170]) + dot(212, 170) + dot(340, 50) + dot(340, 170),
    );
  },
};

// ---------------------------------------------------------------- RL mit Freilaufwiderstand
const rl = {
  id: 'rl',
  title: 'RL-Kreis: Ein- und Ausschalten',
  intro: 'R₁ in Reihe, R₂ parallel zur Spule (wie in der Klausur SS 2025). Beim Ausschalten fließt der Spulenstrom über R₂ weiter. Ist der Zweig offen, erzwingt die Spule u_L = −i_L·R₂: je größer R₂, desto größer die Spannungsspitze.',
  params: [
    { k: 'U0', label: 'U_0', unit: 'V', min: 1, max: 24, step: 0.5, v: 12 },
    { k: 'R1', label: 'R_1', unit: 'Ω', min: 1, max: 1000, log: true, v: 100 },
    { k: 'R2', label: 'R_2', unit: 'Ω', min: 1, max: 100e3, log: true, v: 400 },
    { k: 'L', label: 'L', unit: 'H', min: 1e-3, max: 10, log: true, v: 1 },
    { k: 'off', label: 'Stellung 2', type: 'select', options: [['kurz', 'Quelle kurzgeschlossen (u_E = 0)'], ['offen', 'Zweig aufgetrennt']], v: 'kurz' },
  ],
  positions: ['1', '2'],
  posLabel: { 1: 'Quelle ein', 2: 'Quelle aus' },
  states: ['iL'],
  main: 'iL',
  defaults: { pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }, { t: 0.05, pos: '2' }] },
  quantities: [
    { k: 'iL', tex: 'i_L', unit: 'A' },
    { k: 'iR1', tex: 'i_{R1}', unit: 'A' },
    { k: 'iR2', tex: 'i_{R2}', unit: 'A' },
    { k: 'uL', tex: 'u_L', unit: 'V' },
  ],
  show: ['iL', 'uL'],
  source: (p, pos) => ({ kind: 'dc', E: pos === '1' ? p.U0 : 0 }),
  system(p, pos) {
    if (pos === '2' && p.off === 'offen') {
      // Spule nur noch über R2: u_L = −R2 i_L
      return {
        A: [[-p.R2 / p.L]], b: [0],
        out: { iL: { c: [1] }, uL: { c: [-p.R2] }, iR2: { c: [-1] }, iR1: { c: [0] } },
      };
    }
    // Knoten: (e − u)/R1 = i_L + u/R2  ->  u = Rp (e/R1 − i_L),  Rp = R1∥R2;  L i_L' = u
    const Rp = par(p.R1, p.R2);
    return {
      A: [[-Rp / p.L]], b: [Rp / (p.R1 * p.L)],
      out: {
        iL: { c: [1] },
        uL: { c: [-Rp], d: Rp / p.R1 },
        iR2: { c: [-Rp / p.R2], d: Rp / (p.R1 * p.R2) },
        iR1: { c: [1 - Rp / p.R2], d: Rp / (p.R1 * p.R2) },
      },
    };
  },
  hand(p, pos) {
    if (pos === '2' && p.off === 'offen') return { tau: p.L / p.R2, tauTex: '\\tau = L/R_2', xinf: 0, xinfTex: 'i_L(\\infty)=0' };
    const tau = p.L / par(p.R1, p.R2);
    return pos === '1'
      ? { tau, tauTex: '\\tau = \\dfrac{L}{R_1\\parallel R_2}', xinf: p.U0 / p.R1, xinfTex: 'i_L(\\infty) = U_0/R_1' }
      : { tau, tauTex: '\\tau = \\dfrac{L}{R_1\\parallel R_2}', xinf: 0, xinfTex: 'i_L(\\infty) = 0' };
  },
  draw(pos, p, o = {}) {
    const offen = (p && p.off === 'offen') || o.offen;
    const ks = [[100, 50], [100, 88]];
    return svg(470, 215,
      src(50, 50, 170, 'dc') + uArrow(22, 85, 22, 135, 'U', '0', { left: true }) +
      W([50, 50], [100, 50]) + (offen ? W([100, 88], [100, 100]) : W([100, 88], [100, 170]) + dot(100, 170)) +
      switch2([140, 50], ks, pos === '1' ? 0 : 1, { click: o.click, ly: 32, lx: 126 }) +
      txt(92, 46, '1', { anchor: 'end', cls: 'pn2' }) + txt(92, 92, '2', { anchor: 'end', cls: 'pn2' }) +
      W([140, 50], [170, 50]) + res(170, 50, 240, 50, 'R1') + lab(205, 36, 'R', '1') + (p ? txt(205, 75, lv(p, 'R1', 'Ω')) : '') +
      W([240, 50], [300, 50]) + iArrow(275, 50, 'r', 'i', 'R1') +
      ind(300, 50, 300, 170, 'L') + lab(282, 115, 'L', '', { anchor: 'end' }) + (p ? txt(282, 131, lv(p, 'L', 'H'), { anchor: 'end' }) : '') +
      iArrow(300, 72, 'd', 'i', 'L', { left: true }) +
      uArrow(330, 66, 330, 154, 'u', 'L') +
      W([300, 50], [400, 50]) + res(400, 50, 400, 170, 'R2') + lab(418, 115, 'R', '2', { anchor: 'start' }) + (p ? txt(418, 131, lv(p, 'R2', 'Ω'), { anchor: 'start' }) : '') +
      iArrow(400, 72, 'd', 'i', 'R2') +
      W([50, 170], [400, 170]) + dot(300, 50) + dot(300, 170),
    );
  },
};

// ---------------------------------------------------------------- Umschalter (Klausur SS 2026)
const sw3 = {
  id: 'sw3',
  title: 'Umschalter-Netzwerk (Klausurtyp)',
  intro: 'In Stellung 1 liegt der Knoten direkt an U₀, in Stellung 2 über R₁. Der Kondensator sieht in Stellung 2 den Ersatzwiderstand R₃ + R₁∥R₂ (Quelle kurzschließen!).',
  params: [
    { k: 'U0', label: 'U_0', unit: 'V', min: 1, max: 24, step: 0.5, v: 12 },
    { k: 'R1', label: 'R_1', unit: 'Ω', min: 100, max: 100e3, log: true, v: 2000 },
    { k: 'R2', label: 'R_2', unit: 'Ω', min: 100, max: 100e3, log: true, v: 1000 },
    { k: 'R3', label: 'R_3', unit: 'Ω', min: 100, max: 100e3, log: true, v: 1000 },
    { k: 'C', label: 'C', unit: 'F', min: 1e-6, max: 1e-3, log: true, v: 47e-6 },
  ],
  positions: ['1', '2'],
  posLabel: { 1: 'direkt an U₀', 2: 'über R₁' },
  states: ['uA'],
  main: 'uA',
  defaults: { pos0: '1', init: 'steady', events: [{ t: 0, pos: '2' }] },
  quantities: [
    { k: 'uA', tex: 'u_A', unit: 'V' },
    { k: 'v', tex: 'u_{R2}', unit: 'V' },
    { k: 'iC', tex: 'i_3 = i_C', unit: 'A' },
    { k: 'i', tex: 'i', unit: 'A' },
  ],
  show: ['uA', 'v', 'iC'],
  source: (p) => ({ kind: 'dc', E: p.U0 }),
  system(p, pos) {
    if (pos === '1') {
      const g = 1 / (p.R3 * p.C); // Knoten = U0;  C u_A' = (U0 − u_A)/R3
      return {
        A: [[-g]], b: [g],
        out: {
          uA: { c: [1] }, v: { c: [0], d: 1 }, iC: { c: [-1 / p.R3], d: 1 / p.R3 },
          i: { c: [-1 / p.R3], d: 1 / p.R2 + 1 / p.R3 },
        },
      };
    }
    // Knoten v: (U0 − v)/R1 = v/R2 + (v − u_A)/R3  ->  v = (U0/R1 + u_A/R3)/G
    const G = 1 / p.R1 + 1 / p.R2 + 1 / p.R3;
    const cv = 1 / (p.R3 * G);
    const dv = 1 / (p.R1 * G);
    return {
      A: [[(cv - 1) / (p.R3 * p.C)]], b: [dv / (p.R3 * p.C)],
      out: {
        uA: { c: [1] }, v: { c: [cv], d: dv },
        iC: { c: [(cv - 1) / p.R3], d: dv / p.R3 },
        i: { c: [-cv / p.R1], d: (1 - dv) / p.R1 },
      },
    };
  },
  hand(p, pos) {
    if (pos === '1') return { tau: p.R3 * p.C, tauTex: '\\tau = R_3 C', xinf: p.U0, xinfTex: 'u_A(\\infty) = U_0' };
    return {
      tau: (par(p.R1, p.R2) + p.R3) * p.C,
      tauTex: '\\tau = \\left(\\dfrac{R_1R_2}{R_1+R_2} + R_3\\right) C',
      xinf: (p.U0 * p.R2) / (p.R1 + p.R2),
      xinfTex: 'u_A(\\infty) = U_0\\dfrac{R_2}{R_1+R_2}',
    };
  },
  draw(pos, p, o = {}) {
    const ks = [[175, 42], [175, 82]];
    return svg(500, 225,
      src(50, 110, 190, 'dc') + uArrow(22, 125, 22, 175, 'u', 'E', { left: true }) +
      W([50, 110], [50, 82]) + W([50, 82], [50, 42], [175, 42]) + dot(50, 82) +
      W([50, 82], [85, 82]) + res(85, 82, 150, 82, 'R1') + W([150, 82], [175, 82]) + lab(118, 104, 'R', '1') +
      (p ? txt(118, 120, lv(p, 'R1', 'Ω')) : '') +
      switch2([212, 62], ks, pos === '1' ? 0 : 1, { click: o.click, ly: 30, lx: 212 }) +
      txt(168, 38, '1', { anchor: 'end', cls: 'pn2' }) + txt(168, 96, '2', { anchor: 'end', cls: 'pn2' }) +
      W([212, 62], [255, 62]) + dot(255, 62) + res(255, 62, 255, 190, 'R2') + lab(240, 130, 'R', '2', { anchor: 'end' }) +
      (p ? txt(240, 146, lv(p, 'R2', 'Ω'), { anchor: 'end' }) : '') +
      W([255, 62], [280, 62]) + res(280, 62, 345, 62, 'R3') + lab(312, 48, 'R', '3') + (p ? txt(312, 86, lv(p, 'R3', 'Ω')) : '') +
      W([345, 62], [385, 62]) + dot(385, 62) + cap(385, 62, 385, 190, 'C') + lab(368, 130, 'C', '', { anchor: 'end' }) +
      (p ? txt(368, 146, lv(p, 'C', 'F'), { anchor: 'end' }) : '') + iArrow(385, 84, 'd', 'i', '3') +
      W([385, 62], [450, 62]) + term(450, 62) + W([385, 190], [450, 190]) + term(450, 190) +
      uArrow(450, 78, 450, 174, 'u', 'A') +
      W([50, 190], [385, 190]) + dot(255, 190) + dot(385, 190) + iArrow(50, 100, 'u', 'i', '', { off: 16 }),
    );
  },
};

// ---------------------------------------------------------------- RLC-Reihenschwingkreis
const rlc = {
  id: 'rlc',
  title: 'RLC-Reihenschwingkreis',
  intro: 'Zwei Energiespeicher: Nennerpolynom N(s) = LC·s² + RC·s + 1 = s²/ω₀² + 2D·s/ω₀ + 1. Ziehe R und beobachte, wie aus der gedämpften Schwingung (D < 1) der aperiodische Grenzfall (D = 1) und der Kriechfall (D > 1) werden.',
  params: [
    { k: 'U0', label: 'U_0', unit: 'V', min: 1, max: 100, step: 1, v: 10 },
    { k: 'R', label: 'R', unit: 'Ω', min: 0.1, max: 1000, log: true, v: 20 },
    { k: 'L', label: 'L', unit: 'H', min: 1e-3, max: 1, log: true, v: 0.1 },
    { k: 'C', label: 'C', unit: 'F', min: 1e-6, max: 1e-3, log: true, v: 100e-6 },
  ],
  positions: ['1', '2'],
  posLabel: { 1: 'Quelle ein', 2: 'Quelle kurzgeschlossen' },
  states: ['i', 'uC'],
  main: 'uC',
  order: 2,
  defaults: { pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }] },
  quantities: [
    { k: 'uC', tex: 'u_C = u_A', unit: 'V' },
    { k: 'uL', tex: 'u_L', unit: 'V' },
    { k: 'uR', tex: 'u_R', unit: 'V' },
    { k: 'i', tex: 'i', unit: 'A' },
  ],
  show: ['uC', 'i'],
  source: (p, pos) => ({ kind: 'dc', E: pos === '1' ? p.U0 : 0 }),
  system(p) {
    // L i' = e − R i − u_C ;  C u_C' = i
    return {
      A: [[-p.R / p.L, -1 / p.L], [1 / p.C, 0]], b: [1 / p.L, 0],
      out: { i: { c: [1, 0] }, uC: { c: [0, 1] }, uR: { c: [p.R, 0] }, uL: { c: [-p.R, -1], d: 1 } },
    };
  },
  hand(p) {
    const w0 = 1 / Math.sqrt(p.L * p.C);
    const D = (p.R / 2) * Math.sqrt(p.C / p.L);
    return { w0, D, w0Tex: '\\omega_0 = \\dfrac{1}{\\sqrt{LC}}', DTex: 'D = \\dfrac{R}{2}\\sqrt{\\dfrac{C}{L}}' };
  },
  draw(pos, p, o = {}) {
    const ks = [[100, 50], [100, 88]];
    return svg(480, 215,
      src(50, 50, 170, 'dc') + uArrow(22, 85, 22, 135, 'u', 'E', { left: true }) +
      W([50, 50], [100, 50]) + W([100, 88], [100, 170]) + dot(100, 170) +
      switch2([140, 50], ks, pos === '1' ? 0 : 1, { click: o.click, ly: 32, lx: 126 }) +
      txt(92, 46, '1', { anchor: 'end', cls: 'pn2' }) + txt(92, 92, '2', { anchor: 'end', cls: 'pn2' }) +
      W([140, 50], [165, 50]) + res(165, 50, 225, 50, 'R') + lab(195, 36, 'R') + (p ? txt(195, 75, lv(p, 'R', 'Ω')) : '') +
      W([225, 50], [250, 50]) + ind(250, 50, 310, 50, 'L') + lab(280, 36, 'L') + (p ? txt(280, 75, lv(p, 'L', 'H')) : '') +
      W([310, 50], [370, 50]) + iArrow(340, 50, 'r', 'i', '') +
      cap(370, 50, 370, 170, 'C') + lab(352, 115, 'C', '', { anchor: 'end' }) + (p ? txt(352, 131, lv(p, 'C', 'F'), { anchor: 'end' }) : '') +
      W([370, 50], [430, 50]) + term(430, 50) + W([370, 170], [430, 170]) + term(430, 170) +
      uArrow(430, 66, 430, 154, 'u', 'A') + W([50, 170], [370, 170]) + dot(370, 50) + dot(370, 170),
    );
  },
};

// ---------------------------------------------------------------- Einschalten einer Wechselspannung (Übung 3.1)
const sin = {
  id: 'sin',
  title: 'Einschalten einer Wechselspannung',
  intro: 'u(t) = û·cos(ωt + φ) wird bei t = 0 auf das RC-Glied geschaltet (Übungsaufgabe 3.1). Die Lösung ist stationärer Anteil (gestrichelt) plus abklingender Ausgleichsanteil. Bei einem bestimmten Einschaltwinkel φ verschwindet der Ausgleichsvorgang ganz.',
  params: [
    { k: 'U', label: '\\hat u', unit: 'V', min: 1, max: 325, step: 1, v: 10 },
    { k: 'f', label: 'f', unit: 'Hz', min: 1, max: 1000, log: true, v: 50 },
    { k: 'R', label: 'R', unit: 'Ω', min: 1, max: 10e3, log: true, v: 100 },
    { k: 'C', label: 'C', unit: 'F', min: 1e-6, max: 1e-3, log: true, v: 50e-6 },
    { k: 'phi', label: '\\varphi', unit: '°', min: -180, max: 180, step: 1, v: 0 },
  ],
  positions: ['1', '2'],
  posLabel: { 1: 'eingeschaltet', 2: 'kurzgeschlossen' },
  states: ['uC'],
  main: 'uC',
  sine: true,
  defaults: { pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }] },
  quantities: [
    { k: 'u', tex: 'u', unit: 'V' },
    { k: 'uC', tex: 'u_C', unit: 'V' },
    { k: 'uR', tex: 'u_R', unit: 'V' },
    { k: 'i', tex: 'i_C', unit: 'A' },
  ],
  show: ['u', 'uC'],
  source: (p, pos) =>
    pos === '1' ? { kind: 'ac', amp: p.U, w: 2 * Math.PI * p.f, phi: (p.phi * Math.PI) / 180 } : { kind: 'dc', E: 0 },
  system(p, pos) {
    const g = 1 / (p.R * p.C);
    return {
      A: [[-g]], b: [pos === '1' ? g : 0],
      out: { uC: { c: [1] }, u: { c: [0], d: 1 }, uR: { c: [-1], d: 1 }, i: { c: [-1 / p.R], d: 1 / p.R } },
    };
  },
  hand(p) {
    const tau = p.R * p.C;
    const w = 2 * Math.PI * p.f;
    const th = Math.atan(w * tau);
    return {
      tau, tauTex: '\\tau = RC',
      amp: p.U / Math.sqrt(1 + (w * tau) ** 2),
      ampTex: '\\hat u_C = \\dfrac{\\hat u}{\\sqrt{1+(\\omega\\tau)^2}}',
      theta: (th * 180) / Math.PI,
      phiFree: ((th * 180) / Math.PI) - 90,
    };
  },
  draw(pos, p, o = {}) {
    const ks = [[100, 50], [100, 88]];
    return svg(460, 215,
      src(50, 50, 170, 'ac') + uArrow(22, 85, 22, 135, 'u', '', { left: true }) +
      W([50, 50], [100, 50]) + W([100, 88], [100, 170]) + dot(100, 170) +
      switch2([140, 50], ks, pos === '1' ? 0 : 1, { click: o.click, ly: 32, lx: 126 }) +
      txt(92, 46, '1', { anchor: 'end', cls: 'pn2' }) + txt(92, 92, '2', { anchor: 'end', cls: 'pn2' }) +
      W([140, 50], [180, 50]) + res(180, 50, 250, 50, 'R') + lab(215, 36, 'R') + (p ? txt(215, 75, lv(p, 'R', 'Ω')) : '') +
      W([250, 50], [340, 50]) + iArrow(300, 50, 'r', 'i', 'C') +
      cap(340, 50, 340, 170, 'C') + lab(322, 115, 'C', '', { anchor: 'end' }) + (p ? txt(322, 131, lv(p, 'C', 'F'), { anchor: 'end' }) : '') +
      W([340, 50], [410, 50]) + term(410, 50) + W([340, 170], [410, 170]) + term(410, 170) +
      uArrow(410, 66, 410, 154, 'u', 'C') + W([50, 170], [340, 170]) + dot(340, 50) + dot(340, 170),
    );
  },
};

// ---------------------------------------------------------------- RC-Kette 2. Ordnung (Übung 3.5)
const rc2 = {
  id: 'rc2',
  title: 'RC-Kette mit zwei Kondensatoren',
  intro: 'Zwei Energiespeicher derselben Art: das Nennerpolynom hat immer zwei reelle Nullstellen (D > 1). Die Lösung ist eine Überlagerung zweier e-Funktionen mit den Zeitkonstanten T₁ und T₂, nie eine Schwingung.',
  params: [
    { k: 'U0', label: 'U_0', unit: 'V', min: 1, max: 24, step: 0.5, v: 10 },
    { k: 'R1', label: 'R_1', unit: 'Ω', min: 100, max: 100e3, log: true, v: 1000 },
    { k: 'C1', label: 'C_1', unit: 'F', min: 1e-6, max: 1e-3, log: true, v: 100e-6 },
    { k: 'R2', label: 'R_2', unit: 'Ω', min: 100, max: 100e3, log: true, v: 1000 },
    { k: 'C2', label: 'C_2', unit: 'F', min: 1e-6, max: 1e-3, log: true, v: 100e-6 },
  ],
  positions: ['1', '2'],
  posLabel: { 1: 'Quelle ein', 2: 'Quelle kurzgeschlossen' },
  states: ['u1', 'u2'],
  main: 'u2',
  order: 2,
  defaults: { pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }] },
  quantities: [
    { k: 'u1', tex: 'u_{C1}', unit: 'V' },
    { k: 'u2', tex: 'u_{C2} = u_A', unit: 'V' },
    { k: 'i1', tex: 'i_1', unit: 'A' },
    { k: 'i2', tex: 'i_2', unit: 'A' },
  ],
  show: ['u1', 'u2'],
  source: (p, pos) => ({ kind: 'dc', E: pos === '1' ? p.U0 : 0 }),
  system(p) {
    // C1 u1' = (e − u1)/R1 − (u1 − u2)/R2 ;  C2 u2' = (u1 − u2)/R2
    const a = 1 / (p.R1 * p.C1);
    const b1 = 1 / (p.R2 * p.C1);
    const c = 1 / (p.R2 * p.C2);
    return {
      A: [[-a - b1, b1], [c, -c]], b: [a, 0],
      out: {
        u1: { c: [1, 0] }, u2: { c: [0, 1] },
        i1: { c: [-1 / p.R1, 0], d: 1 / p.R1 }, i2: { c: [1 / p.R2, -1 / p.R2] },
      },
    };
  },
  hand(p) {
    // N(s) = R1C1R2C2 s² + (R1C1 + R2C2 + R1C2) s + 1
    const a2 = p.R1 * p.C1 * p.R2 * p.C2;
    const a1 = p.R1 * p.C1 + p.R2 * p.C2 + p.R1 * p.C2;
    return {
      w0: 1 / Math.sqrt(a2), D: a1 / (2 * Math.sqrt(a2)),
      w0Tex: '\\omega_0 = \\dfrac{1}{\\sqrt{R_1C_1R_2C_2}}',
      DTex: 'D = \\dfrac{R_1C_1+R_2C_2+R_1C_2}{2\\sqrt{R_1C_1R_2C_2}}',
    };
  },
  draw(pos, p, o = {}) {
    const ks = [[100, 50], [100, 88]];
    return svg(520, 215,
      src(50, 50, 170, 'dc') + uArrow(22, 85, 22, 135, 'u', 'E', { left: true }) +
      W([50, 50], [100, 50]) + W([100, 88], [100, 170]) + dot(100, 170) +
      switch2([140, 50], ks, pos === '1' ? 0 : 1, { click: o.click, ly: 32, lx: 126 }) +
      txt(92, 46, '1', { anchor: 'end', cls: 'pn2' }) + txt(92, 92, '2', { anchor: 'end', cls: 'pn2' }) +
      W([140, 50], [160, 50]) + res(160, 50, 220, 50, 'R1') + lab(190, 36, 'R', '1') + (p ? txt(190, 75, lv(p, 'R1', 'Ω')) : '') +
      W([220, 50], [260, 50]) + dot(260, 50) + cap(260, 50, 260, 170, 'C1') + lab(242, 115, 'C', '1', { anchor: 'end' }) +
      (p ? txt(242, 131, lv(p, 'C1', 'F'), { anchor: 'end' }) : '') + uArrow(278, 72, 278, 148, 'u', 'C1') +
      W([260, 50], [310, 50]) + res(310, 50, 370, 50, 'R2') + lab(340, 36, 'R', '2') + (p ? txt(340, 75, lv(p, 'R2', 'Ω')) : '') +
      W([370, 50], [410, 50]) + dot(410, 50) + cap(410, 50, 410, 170, 'C2') + lab(392, 115, 'C', '2', { anchor: 'end' }) +
      (p ? txt(392, 131, lv(p, 'C2', 'F'), { anchor: 'end' }) : '') +
      W([410, 50], [470, 50]) + term(470, 50) + W([410, 170], [470, 170]) + term(470, 170) +
      uArrow(470, 66, 470, 154, 'u', 'A') + W([50, 170], [410, 170]) + dot(260, 170) + dot(410, 170),
    );
  },
};

export const MODELS = [rc, rl, sw3, rlc, sin, rc2];
export const MODEL = Object.fromEntries(MODELS.map((m) => [m.id, m]));

export function defaultParams(m) {
  return Object.fromEntries(m.params.map((q) => [q.k, q.v]));
}

// ---------------------------------------------------------------- Skizzen für Aufgaben (ohne Schalter-Interaktion)
export const FIG = {
  rcTiefpass: () =>
    svg(400, 200,
      src(50, 40, 160, 'dc') + uArrow(22, 75, 22, 125, 'u', 'E', { left: true }) +
      W([50, 40], [110, 40]) + res(110, 40, 180, 40, 'R') + lab(145, 26, 'R') + W([180, 40], [260, 40]) + iArrow(225, 40, 'r', 'i', '') +
      cap(260, 40, 260, 160, 'C') + lab(242, 105, 'C', '', { anchor: 'end' }) +
      W([260, 40], [330, 40]) + term(330, 40) + W([260, 160], [330, 160]) + term(330, 160) +
      uArrow(330, 56, 330, 144, 'u', 'A') + W([50, 160], [260, 160]) + dot(260, 40) + dot(260, 160)),
  rlReihe: () =>
    svg(400, 200,
      src(50, 40, 160, 'ac') + uArrow(22, 75, 22, 125, 'u', 'E', { left: true }) +
      W([50, 40], [110, 40]) + res(110, 40, 180, 40, 'R') + lab(145, 26, 'R') + W([180, 40], [260, 40]) + iArrow(225, 40, 'r', 'i', '') +
      ind(260, 40, 260, 160, 'L') + lab(242, 105, 'L', '', { anchor: 'end' }) + uArrow(285, 56, 285, 144, 'u', 'L') +
      W([50, 160], [260, 160])),
  rlHochpass: () =>
    svg(400, 200,
      src(50, 40, 160, 'dc') + uArrow(22, 75, 22, 125, 'u', 'E', { left: true }) +
      W([50, 40], [110, 40]) + res(110, 40, 180, 40, 'R') + lab(145, 26, 'R') + W([180, 40], [260, 40]) + iArrow(225, 40, 'r', 'i', 'L') +
      ind(260, 40, 260, 160, 'L') + lab(242, 105, 'L', '', { anchor: 'end' }) +
      W([260, 40], [330, 40]) + term(330, 40) + W([260, 160], [330, 160]) + term(330, 160) +
      uArrow(330, 56, 330, 144, 'u', 'A') + W([50, 160], [260, 160]) + dot(260, 40) + dot(260, 160)),
  crHochpass: () =>
    svg(400, 200,
      src(50, 40, 160, 'ac') + uArrow(22, 75, 22, 125, 'u', 'E', { left: true }) +
      W([50, 40], [130, 40]) + cap(130, 40, 170, 40, 'C') + lab(150, 22, 'C') + W([170, 40], [260, 40]) +
      res(260, 40, 260, 160, 'R') + lab(244, 105, 'R', '', { anchor: 'end' }) +
      W([260, 40], [330, 40]) + term(330, 40) + W([260, 160], [330, 160]) + term(330, 160) +
      uArrow(330, 56, 330, 144, 'u', 'A') + W([50, 160], [260, 160]) + dot(260, 40) + dot(260, 160)),
  rcLast: () =>
    svg(420, 200,
      src(50, 40, 160, 'dc') + uArrow(22, 75, 22, 125, 'u', 'E', { left: true }) +
      W([50, 40], [100, 40]) + res(100, 40, 170, 40, 'R1') + lab(135, 26, 'R', '1') + W([170, 40], [230, 40]) +
      cap(230, 40, 230, 160, 'C') + lab(212, 105, 'C', '', { anchor: 'end' }) + W([230, 40], [300, 40]) +
      res(300, 40, 300, 160, 'R2') + lab(316, 105, 'R', '2', { anchor: 'start' }) +
      W([300, 40], [370, 40]) + term(370, 40) + W([300, 160], [370, 160]) + term(370, 160) +
      uArrow(370, 56, 370, 144, 'u', 'A') + W([50, 160], [300, 160]) + dot(230, 40) + dot(230, 160) + dot(300, 40) + dot(300, 160)),
  rlcParallelR: () =>
    svg(460, 200,
      src(50, 40, 160, 'dc') + uArrow(22, 75, 22, 125, 'u', 'E', { left: true }) +
      W([50, 40], [90, 40]) + res(90, 40, 150, 40, 'R1') + lab(120, 26, 'R', '1') + W([150, 40], [180, 40]) +
      ind(180, 40, 240, 40, 'L') + lab(210, 26, 'L') + W([240, 40], [290, 40]) + iArrow(268, 40, 'r', 'i', 'L') +
      cap(290, 40, 290, 160, 'C') + lab(272, 105, 'C', '', { anchor: 'end' }) + W([290, 40], [350, 40]) +
      res(350, 40, 350, 160, 'R2') + lab(366, 105, 'R', '2', { anchor: 'start' }) +
      W([350, 40], [410, 40]) + term(410, 40) + W([350, 160], [410, 160]) + term(410, 160) +
      uArrow(410, 56, 410, 144, 'u', 'A') + W([50, 160], [350, 160]) + dot(290, 40) + dot(290, 160) + dot(350, 40) + dot(350, 160)),
  star: (labels = ['Z_1', 'Z_2', 'Z_3']) => {
    const l = (s) => { const [m, i] = s.split('_'); return [m, i || '']; };
    return svg(420, 210,
      ['L1', 'L2', 'L3'].map((n, k) => {
        const y = 40 + k * 55;
        return txt(30, y + 5, n, { anchor: 'end', cls: 'lb' }) + term(42, y) + W([46, y], [130, y]) +
          iArrow(100, y, 'r', 'I', String(k + 1)) + W([130, y], [170, y]) + zbox(170, y, 250, y, 'Z' + (k + 1)) +
          lab(210, y - 14, ...l(labels[k])) + W([250, y], [300, y]) + W([300, y], [300, 95]);
      }).join('') + dot(300, 95) + lab(318, 100, "N'", '', { anchor: 'start', upright: true }) +
      txt(30, 200, 'N', { anchor: 'end', cls: 'lb' }) + term(42, 195) + W([46, 195], [110, 195]) +
      txt(170, 199, '(kein Neutralleiter an N′)', { anchor: 'start', cls: 'vl' }));
  },
  lambda4: () =>
    svg(520, 150,
      `<rect class="inst" x="20" y="45" width="70" height="60"/>` + txt(55, 80, 'Sender', { cls: 'lb' }) + lab(55, 125, 'Z', 'S') +
      W([90, 60], [150, 60]) + W([90, 90], [150, 90]) +
      `<rect class="inst" x="150" y="52" width="140" height="46"/>` + txt(220, 80, 'Leitung 1', { cls: 'lb' }) + txt(220, 40, 'Z_W1, l₁', { cls: 'vl' }) +
      W([290, 60], [340, 60]) + W([290, 90], [340, 90]) +
      `<rect class="inst" x="340" y="52" width="110" height="46"/>` + txt(395, 80, 'Leitung 2', { cls: 'lb' }) + txt(395, 40, 'Z_W2, l₂', { cls: 'vl' }) +
      W([450, 60], [480, 60], [480, 66]) + W([450, 90], [480, 90], [480, 84]) + `<rect x="470" y="66" width="20" height="18" class="inst"/>` +
      lab(505, 79, 'Z', '2', { anchor: 'start' })),
};
