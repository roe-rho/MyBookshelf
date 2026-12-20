import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  piecewise, rk4, characterize, firstOrder, timeToFraction, secondOrderParams, stepUnderdamped,
  stepTwoReal, fourierNumeric, starPointVoltage, phaseVoltages, C, cabs, carg, deg, chainFactor,
  lineInputImpedance, parseNum, fmt, expm,
} from '../js/core.js';
import { MODELS, MODEL, defaultParams } from '../js/circuits.js';

const near = (a, b, rel = 1e-6, abs = 1e-9, msg = '') =>
  assert.ok(Math.abs(a - b) <= Math.max(abs, rel * Math.abs(b)), `${msg} ${a} != ${b}`);

// Anfangszustand wie in der App: stationär (x∞ der Stellung pos0) oder Speicher leer
function initState(m, p, pos0, init) {
  if (init === 'zero') return m.states.map(() => 0);
  const sim = piecewise(m, p, pos0, m.states.map(() => 0), [{ t: 0, pos: pos0 }]);
  return sim.xAt(1e6);
}

test('expm: Grenzfälle der 2x2-Übergangsmatrix stimmen mit Reihenentwicklung überein', () => {
  const cases = [
    [[-3, 1], [0.5, -2]], // reell verschieden
    [[-2, 1], [0, -2]], // doppelt
    [[-0.5, -4], [4, -0.5]], // komplex
  ];
  for (const A of cases) {
    const t = 0.37;
    // Taylorreihe als unabhängige Referenz
    let term = [[1, 0], [0, 1]];
    let sum = [[1, 0], [0, 1]];
    for (let k = 1; k < 40; k++) {
      term = term.map((r, i) => r.map((_, j) => (term[i][0] * A[0][j] + term[i][1] * A[1][j]) * t / k));
      sum = sum.map((r, i) => r.map((v, j) => v + term[i][j]));
    }
    const E = expm(A, t);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) near(E[i][j], sum[i][j], 1e-10, 1e-12);
  }
});

test('alle Modelle: geschlossene Lösung = RK4 über mehrere Schaltzeitpunkte', () => {
  for (const m of MODELS) {
    const p = defaultParams(m);
    for (const pos of m.positions) {
      const ch = characterize(m.system(p, pos));
      assert.ok(ch.order >= 1);
    }
    const ch = characterize(m.system(p, m.defaults.events[0].pos));
    const T = ch.tau || ch.tauEnv || ch.T?.[0];
    const evs = [
      { t: 0, pos: m.positions[0] },
      { t: 1.3 * T, pos: m.positions[1] },
      { t: 2.1 * T, pos: m.positions[0] },
    ];
    const x0 = initState(m, p, m.positions[1], 'zero');
    const sim = piecewise(m, p, m.positions[1], x0, evs);
    const tEnd = 4 * T;
    const r = rk4(m, p, m.positions[1], x0, evs, tEnd, T / 4000);
    const xs = sim.xAt(tEnd);
    xs.forEach((v, i) => near(v, r.x[i], 1e-6, 1e-7, `${m.id} Zustand ${i}`));
  }
});

test('Stetigkeit: u_C und i_L springen nicht, Ausgänge dürfen springen', () => {
  const m = MODEL.rc;
  const p = defaultParams(m);
  const sim = piecewise(m, p, '2', [0], [{ t: 0, pos: '1' }, { t: 0.1, pos: '2' }]);
  near(sim.xAt(0.1 - 1e-12)[0], sim.xAt(0.1)[0], 1e-9);
  const left = sim.yLeft(0.1);
  const right = sim.yAt(0.1);
  near(left.uC, right.uC, 1e-9);
  // i_C springt von (U0−u_C)/R1 auf −u_C/R2
  const uc = right.uC;
  near(left.iC, (p.U0 - uc) / p.R1, 1e-9);
  near(right.iC, -uc / p.R2, 1e-9);
  // t = −0: entladen, t = +0: i_C = U0/R1
  near(sim.yLeft(0).iC, 0, 1e-12, 1e-15);
  near(sim.yAt(0).iC, p.U0 / p.R1, 1e-12);
});

test('RC: Vorlesungsformel u_C(t) = û_E + (u_A0 − û_E) e^{−t/RC}, τ-Marke 63,2 %', () => {
  const m = MODEL.rc;
  const p = { U0: 10, R1: 1000, R2: 2000, C: 100e-6 };
  const tau = p.R1 * p.C;
  const sim = piecewise(m, p, '2', [3], [{ t: 0, pos: '1' }]);
  for (const t of [0, 0.01, tau, 3 * tau, 5 * tau]) near(sim.xAt(t)[0], firstOrder(3, 10, tau, t), 1e-12);
  near((sim.xAt(tau)[0] - 3) / (10 - 3), 1 - Math.exp(-1), 1e-12);
  near(1 - Math.exp(-1), 0.6321205588, 1e-9);
  near(timeToFraction(tau, 0.95), tau * Math.log(20), 1e-12);
  near(sim.xAt(1e3)[0], 10, 1e-12); // t → ∞
});

test('Handformeln (Soll) = Eigenwert/Endwert der Simulation (Ist) für alle Modelle 1. Ordnung', () => {
  for (const m of MODELS.filter((x) => !x.order && !x.sine)) {
    const ps = [defaultParams(m)];
    // weitere Parametersätze, auch Grenzwerte der Schieberegler
    ps.push(Object.fromEntries(m.params.map((q) => [q.k, q.type === 'select' ? q.options[1][0] : q.min])));
    ps.push(Object.fromEntries(m.params.map((q) => [q.k, q.type === 'select' ? q.options[0][0] : q.max])));
    for (const p of ps) {
      for (const pos of m.positions) {
        const h = m.hand(p, pos);
        const sys = m.system(p, pos);
        near(characterize(sys).tau, h.tau, 1e-9, 0, `${m.id} τ`);
        const sim = piecewise(m, p, pos, [0], [{ t: 0, pos }]);
        near(sim.xAt(200 * h.tau)[0], h.xinf, 1e-9, 1e-12, `${m.id} x∞`);
      }
    }
  }
});

test('Umschalter SS-2026-Typ: u_A(t) = U0 R2/(R1+R2) + U0 R1/(R1+R2) e^{−t/τ}', () => {
  const m = MODEL.sw3;
  const p = { U0: 12, R1: 2000, R2: 1000, R3: 1000, C: 47e-6 };
  const x0 = initState(m, p, '1', 'steady');
  near(x0[0], 12, 1e-12); // vorher seit langer Zeit stationär: u_A0 = U0
  const sim = piecewise(m, p, '1', x0, [{ t: 0, pos: '2' }]);
  const tau = ((p.R1 * p.R2) / (p.R1 + p.R2) + p.R3) * p.C;
  for (const t of [0, 0.02, 0.05, 0.2]) {
    const ref = (p.U0 / (p.R1 + p.R2)) * (p.R2 + p.R1 * Math.exp(-t / tau));
    near(sim.xAt(t)[0], ref, 1e-12);
  }
});

test('RL offen: Spannungsspitze u_L(+0) = −i_L0·R2', () => {
  const m = MODEL.rl;
  const p = { U0: 12, R1: 100, R2: 10000, L: 1, off: 'offen' };
  const x0 = initState(m, p, '1', 'steady');
  near(x0[0], 0.12, 1e-12);
  const sim = piecewise(m, p, '1', x0, [{ t: 0, pos: '2' }]);
  near(sim.yLeft(0).uL, 0, 1e-9, 1e-12);
  near(sim.yAt(0).uL, -0.12 * 10000, 1e-12);
});

test('RLC: Klausur WS 2024/25 – RC = 0,1 s, LC = 0,01 s², D = 0,5, ω0 = 10 1/s', () => {
  const sp = secondOrderParams(0.01, 0.1, 1);
  near(sp.w0, 10, 1e-12);
  near(sp.D, 0.5, 1e-12);
  near(sp.wD, 5 * Math.sqrt(3), 1e-12);
  // Simulation mit R, L, C passend zu RC=0,1 und LC=0,01
  const m = MODEL.rlc;
  const p = { U0: 100, R: 1000, C: 1e-4, L: 100 };
  const sim = piecewise(m, p, '2', [0, 0], [{ t: 0, pos: '1' }]);
  for (const t of [0, 0.05, 0.1, 0.3, 1]) near(sim.xAt(t)[1], 100 * stepUnderdamped(10, 0.5, t), 1e-9, 1e-12);
  const h = m.hand(p, '1');
  const ch = characterize(m.system(p, '1'));
  near(ch.w0, h.w0, 1e-12);
  near(ch.D, h.D, 1e-12);
});

test('RLC aperiodischer Grenzfall D = 1 und Kriechfall', () => {
  const m = MODEL.rlc;
  const L = 0.1;
  const Cc = 100e-6;
  const Rcrit = 2 * Math.sqrt(L / Cc);
  const ch = characterize(m.system({ U0: 1, R: Rcrit, L, C: Cc }, '1'));
  near(ch.D, 1, 1e-9);
  const sim = piecewise(m, { U0: 1, R: Rcrit, L, C: Cc }, '2', [0, 0], [{ t: 0, pos: '1' }]);
  const w0 = 1 / Math.sqrt(L * Cc);
  // Grenzfall: u_C = 1 − e^{−ω0 t}(1 + ω0 t)
  for (const t of [0.001, 0.005, 0.02]) near(sim.xAt(t)[1], 1 - Math.exp(-w0 * t) * (1 + w0 * t), 1e-7);
});

test('RC-Kette: Sprungantwort = Korrespondenz 1 − (T1 e^{−t/T1} − T2 e^{−t/T2})/(T1 − T2)', () => {
  const m = MODEL.rc2;
  const p = { U0: 1, R1: 1000, C1: 100e-6, R2: 1000, C2: 100e-6 };
  const ch = characterize(m.system(p, '1'));
  assert.ok(ch.D > 1);
  const [T1, T2] = ch.T;
  const sim = piecewise(m, p, '2', [0, 0], [{ t: 0, pos: '1' }]);
  for (const t of [0.05, 0.1, 0.4]) near(sim.xAt(t)[1], stepTwoReal(T1, T2, t), 1e-9);
  near(T1 * T2, p.R1 * p.C1 * p.R2 * p.C2, 1e-9);
  near(T1 + T2, p.R1 * p.C1 + p.R2 * p.C2 + p.R1 * p.C2, 1e-9);
});

test('Sinus-Einschalten: beim Einschaltwinkel φ = arctan(ωτ) − 90° entsteht kein Ausgleichsvorgang', () => {
  const m = MODEL.sin;
  const p = defaultParams(m);
  const h = m.hand(p, '1');
  const pp = { ...p, phi: h.phiFree };
  const sim = piecewise(m, pp, '2', [0], [{ t: 0, pos: '1' }]);
  const w = 2 * Math.PI * p.f;
  for (const t of [0, 0.001, 0.003, 0.02]) {
    const stat = h.amp * Math.cos(w * t + (pp.phi * Math.PI) / 180 - Math.atan(w * p.R * p.C));
    near(sim.xAt(t)[0], stat, 1e-9, 1e-12);
  }
  // anderer Winkel: Ausgleichsvorgang vorhanden, klingt mit τ ab
  const sim2 = piecewise(m, p, '2', [0], [{ t: 0, pos: '1' }]);
  near(sim2.xAt(0)[0], 0, 0, 1e-12);
});

test('Korrespondenzen erfüllen die Anfangswerte (t = +0) und Endwerte (t → ∞)', () => {
  near(stepUnderdamped(10, 0.3, 0), 0, 0, 1e-15);
  near(stepUnderdamped(10, 0.3, 100), 1, 1e-12);
  near(stepTwoReal(2, 0.5, 0), 0, 0, 1e-15);
  near(stepTwoReal(2, 0.5, 1e3), 1, 1e-12);
});

test('Fourier: numerische Koeffizienten des Rechtecks ±5 V (Klausur WS 2023/24) = 20 V/(π(2k−1))', () => {
  const f = (t) => (t < 0.5 ? 5 : -5);
  for (const k of [1, 2, 3, 5]) {
    const c = fourierNumeric(f, 1, k, 200000);
    const ref = k % 2 ? 20 / (Math.PI * k) : 0;
    near(c.b, ref, 1e-3, 1e-3);
    near(c.a, 0, 0, 1e-3);
  }
});

test('Drehstrom: symmetrische Last ⇒ Sternpunktspannung 0; Verkettungsfaktor m = 3, 4, 6', () => {
  const U = phaseVoltages(400);
  const Z = [C(30, 40), C(30, 40), C(30, 40)];
  near(cabs(starPointVoltage(U, Z)), 0, 0, 1e-9);
  near(chainFactor(3), Math.sqrt(3), 1e-12);
  near(chainFactor(4), Math.sqrt(2), 1e-12);
  near(chainFactor(6), 1, 1e-12);
});

test('Leitung: λ/4 transformiert auf ZW²/Z2, λ/2 auf sich selbst', () => {
  const Z2 = C(200, 0);
  const z4 = lineInputImpedance(Z2, 100, Math.PI / 2);
  near(z4.re, 50, 1e-9);
  near(z4.im, 0, 0, 1e-9);
  const z2 = lineInputImpedance(C(40, 30), 75, Math.PI);
  near(z2.re, 40, 1e-9);
  near(z2.im, 30, 1e-9);
  near(deg(carg(C(0, 1))), 90, 1e-12);
});

test('Eingabe: Komma, Punkt, Minuszeichen, Präfixe; Ausgabe mit Komma', () => {
  assert.equal(parseNum('1,5'), 1.5);
  assert.equal(parseNum('−2.5'), -2.5);
  near(parseNum('4,7k'), 4700, 1e-12);
  near(parseNum('100µ'), 1e-4, 1e-12);
  near(parseNum('3e-3'), 0.003, 1e-12);
  assert.ok(Number.isNaN(parseNum('')));
  assert.ok(Number.isNaN(parseNum('abc')));
  assert.equal(fmt(0), '0');
  assert.equal(fmt(-1.5), '−1,5');
  assert.equal(fmt(0.6321205588, 4), '0,6321');
});
