// Jede Zahl der Musterlösungen wird hier auf einem zweiten, unabhängigen Weg nachgerechnet:
// Zustandsraum-Simulation, RK4, numerische Fourier-Integrale oder die Leitungsgleichung.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Ajv from 'ajv';
import { TASKS, TASK, EXAMS } from '../js/tasks.js';
import { SCHALT_DATA as SD } from '../js/tasks-schalt.js';
import { OTHER_DATA as OD } from '../js/tasks-other.js';
import { MODEL } from '../js/circuits.js';
import {
  piecewise, characterize, rk4, fourierNumeric, C, cabs, cadd, csub, cdiv, cexpj, lineInputImpedance, deg, carg,
} from '../js/core.js';

const near = (a, b, rel = 1e-6, abs = 1e-9, msg = '') =>
  assert.ok(Math.abs(a - b) <= Math.max(abs, rel * Math.abs(b)), `${msg} ${a} != ${b}`);
const answer = (id, part, k) => TASK[id].parts.find((p) => p.l === part).answers.find((a) => a.k === k).v;

test('Schema: alle 20 Aufgaben sind gültig', () => {
  const schema = JSON.parse(readFileSync(new URL('./task.schema.json', import.meta.url)));
  const validate = new Ajv({ allErrors: true }).compile(schema);
  assert.equal(TASKS.length, 20);
  for (const t of TASKS) {
    const ok = validate(JSON.parse(JSON.stringify(t)));
    assert.ok(ok, `${t.id}: ${JSON.stringify(validate.errors)}`);
    for (const p of t.parts) {
      if (p.choice) assert.ok(p.choice.ok < p.choice.opts.length, `${t.id}${p.l} choice`);
      for (const a of p.answers || []) assert.ok(Number.isFinite(a.v), `${t.id}${p.l} ${a.k}`);
    }
  }
  assert.equal(new Set(TASKS.map((t) => t.id)).size, 20);
});

test('Aufteilung wie in den Altklausuren; Punkte der Probeklausuren', () => {
  const by = (tp) => TASKS.filter((t) => t.topic === tp).length;
  assert.equal(by('schalt'), 8);
  assert.equal(by('fourier'), 4);
  assert.equal(by('drehstrom'), 4);
  assert.equal(by('leitung'), 2);
  assert.equal(by('schutz'), 2);
  for (const t of TASKS) assert.equal(t.points, t.parts.reduce((s, p) => s + p.pts, 0));
  assert.deepEqual(EXAMS.map((e) => e.points), [96, 93]);
});

test('S1 RC mit Vorladung: Simulation bestätigt τ, u_A(50 ms), t1, i(+0)', () => {
  const m = MODEL.rc;
  const p = { U0: 24, R1: 4700, R2: 4700, C: 22e-6 };
  const sim = piecewise(m, p, '2', [6], [{ t: 0, pos: '1' }]);
  near(answer('S1', 'b', 'tau'), characterize(m.system(p, '1')).tau, 1e-12);
  near(answer('S1', 'b', 'uq'), sim.xAt(0.05)[0], 1e-12);
  near(sim.xAt(answer('S1', 'c', 't1'))[0], 20, 1e-12);
  near(answer('S1', 'd', 'i0'), sim.yAt(0).iC, 1e-12);
  near(SD.s1.tau, 0.1034, 1e-12);
});

// kleines Hilfsmodell: RL-Hochpass, x = i_L, Ausgang u_A = u_E − R i_L
const rlHP = {
  system: (p, pos) => ({ A: [[-p.R / p.L]], b: [1 / p.L], out: { uA: { c: [-p.R], d: 1 }, iL: { c: [1] } } }),
  source: (p, pos) => ({ kind: 'dc', E: pos === 'on' ? p.U0 : 0 }),
};

test('S2 Rechteckimpuls: Sprung von u_A um −U0 bei t*, Werte aus Zustandsraum und RK4', () => {
  const p = { R: 50, L: 0.2, U0: 10 };
  const ts = SD.s2.ts;
  const evs = [{ t: 0, pos: 'on' }, { t: ts, pos: 'off' }];
  const sim = piecewise(rlHP, p, 'off', [0], evs);
  near(answer('S2', 'b', 'ul'), sim.yLeft(ts).uA, 1e-12);
  near(answer('S2', 'c', 'ur'), sim.yAt(ts).uA, 1e-12);
  near(answer('S2', 'd', 'il'), sim.xAt(ts)[0], 1e-12);
  near(sim.yAt(ts).uA - sim.yLeft(ts).uA, -10, 1e-12);
  const r = rk4(rlHP, p, 'off', [0], evs, 3 * ts, ts / 5000);
  near(r.x[0], sim.xAt(3 * ts)[0], 1e-7);
  // zweiter Ausdruck aus der Lösung: U0(1−e²)e^{−t/τ}
  for (const t of [1.2 * ts, 2 * ts]) near(SD.s2.uAt(t), sim.yAt(t).uA, 1e-12);
});

test('S3 zwei Schaltzeitpunkte: u_C(t1), Stromsprung, Energie', () => {
  const m = MODEL.rc;
  const p = { U0: 12, R1: 10e3, R2: 4.7e3, C: 47e-6 };
  const sim = piecewise(m, p, '2', [0], [{ t: 0, pos: '1' }, { t: 0.5, pos: '2' }]);
  near(answer('S3', 'b', 'uc1'), sim.xAt(0.5)[0], 1e-12);
  near(answer('S3', 'c', 'ir'), sim.yAt(0.5).iC, 1e-12);
  near(SD.s3.iLeft, sim.yLeft(0.5).iC, 1e-12);
  near(answer('S3', 'c', 'tau2'), characterize(m.system(p, '2')).tau, 1e-12);
  // Energie: ∫ i² R2 dt nach t1 = ½ C u²
  let E = 0;
  const h = 1e-5;
  for (let t = 0.5; t < 0.5 + 30 * SD.s3.tau2; t += h) {
    const i = sim.yAt(t + h / 2).iC;
    E += i * i * p.R2 * h;
  }
  near(E, answer('S3', 'd', 'W'), 1e-4);
});

test('S4 Abschalten: i_L0, τ, Spannungsspitze', () => {
  const m = MODEL.rl;
  const p = { U0: 24, R1: 12, R2: 1200, L: 0.6, off: 'offen' };
  const x0 = piecewise(m, p, '1', [0], [{ t: 0, pos: '1' }]).xAt(100);
  near(answer('S4', 'a', 'iL0'), x0[0], 1e-12);
  const sim = piecewise(m, p, '1', x0, [{ t: 0, pos: '2' }]);
  near(answer('S4', 'c', 'uL0'), sim.yAt(0).uL, 1e-12);
  near(answer('S4', 'b', 'tau'), characterize(m.system(p, '2')).tau, 1e-12);
  const p2 = { ...p, R2: answer('S4', 'd', 'R2max') };
  near(Math.abs(piecewise(m, p2, '1', x0, [{ t: 0, pos: '2' }]).yAt(0).uL), 100, 1e-12);
});

test('S5 Schwingkreis: ω0, D, ωD, Maximum aus feiner Abtastung', () => {
  const m = MODEL.rlc;
  const p = { U0: 50, R: 30, L: 0.25, C: 100e-6 };
  const ch = characterize(m.system(p, '1'));
  near(answer('S5', 'b', 'w0'), ch.w0, 1e-12);
  near(answer('S5', 'b', 'D'), ch.D, 1e-12);
  near(answer('S5', 'b', 'wD'), ch.wD, 1e-12);
  const sim = piecewise(m, p, '2', [0, 0], [{ t: 0, pos: '1' }]);
  let best = { t: 0, u: -1 };
  for (let t = 0; t < 0.05; t += 1e-6) {
    const u = sim.xAt(t)[1];
    if (u > best.u) best = { t, u };
  }
  near(answer('S5', 'c', 'tm'), best.t, 1e-3);
  near(answer('S5', 'c', 'um'), best.u, 1e-6);
  near(characterize(m.system({ ...p, R: answer('S5', 'd', 'Rgr') }, '1')).D, 1, 1e-12);
  // Strom aus (b) gegen Simulation
  for (const t of [0.002, 0.01]) {
    const i = (p.U0 / (p.L * ch.wD)) * Math.exp(-ch.D * ch.w0 * t) * Math.sin(ch.wD * t);
    near(i, sim.xAt(t)[0], 1e-9);
  }
});

test('S6 RL an Sinus: Partialbruchlösung = Zustandsraum mit Zeiger; stationäre Amplitude', () => {
  const p = { R: 20, L: 0.1 };
  const w = 2 * Math.PI * 50;
  const model = {
    system: () => ({ A: [[-p.R / p.L]], b: [1 / p.L], out: { i: { c: [1] } } }),
    source: () => ({ kind: 'ac', amp: 100, w, phi: -Math.PI / 2 }), // sin(ωt) = cos(ωt − π/2)
  };
  const sim = piecewise(model, p, 'x', [0], [{ t: 0, pos: 'x' }]);
  near(answer('S6', 'b', 'iq'), sim.xAt(0.01)[0], 1e-9);
  for (const t of [0.0013, 0.004, 0.027]) near(SD.s6.iAt(t), sim.xAt(t)[0], 1e-9, 1e-12);
  // Koeffizientenvergleich erfüllt
  const { a, b, d, tau } = SD.s6;
  near(a + tau * b, 0, 0, 1e-15);
  near(b + tau * d, 0, 0, 1e-15);
  near(a * w * w + d, 1, 1e-12);
  near(answer('S6', 'c', 'amp'), 100 / cabs(C(p.R, w * p.L)), 1e-12);
  near(answer('S6', 'c', 'phi'), deg(carg(C(p.R, w * p.L))), 1e-12);
  // Einschaltwinkel ψ = φ: kein Ausgleichsvorgang
  const psi = (answer('S6', 'd', 'psi') * Math.PI) / 180;
  const m2 = { ...model, source: () => ({ kind: 'ac', amp: 100, w, phi: psi - Math.PI / 2 }) };
  const s2 = piecewise(m2, p, 'x', [0], [{ t: 0, pos: 'x' }]);
  const amp = answer('S6', 'c', 'amp');
  for (const t of [0.001, 0.003]) near(s2.xAt(t)[0], amp * Math.sin(w * t), 1e-9, 1e-12);
});

test('S7 RC-Kette: T1, T2, u_A(0,5 s)', () => {
  const m = MODEL.rc2;
  const p = { U0: 10, R1: 10e3, C1: 20e-6, R2: 10e3, C2: 10e-6 };
  const ch = characterize(m.system(p, '1'));
  near(answer('S7', 'c', 'T1'), ch.T[0], 1e-9);
  near(answer('S7', 'c', 'T2'), ch.T[1], 1e-9);
  near(answer('S7', 'b', 'D'), ch.D, 1e-12);
  near(answer('S7', 'b', 'w0'), ch.w0, 1e-12);
  const sim = piecewise(m, p, '2', [0, 0], [{ t: 0, pos: '1' }]);
  near(answer('S7', 'c', 'uq'), sim.xAt(0.5)[1], 1e-9);
});

test('S8 Rampe: RK4 auf τ·u̇ + u = U0·t/T', () => {
  const { tau, U0, T } = SD.s8;
  let u = 0;
  const h = 1e-5;
  const f = (t, x) => (U0 * (t / T) - x) / tau;
  let t = 0;
  while (t < 0.3 - 1e-12) {
    const k1 = f(t, u), k2 = f(t + h / 2, u + (h / 2) * k1), k3 = f(t + h / 2, u + (h / 2) * k2), k4 = f(t + h, u + h * k3);
    u += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    t += h;
  }
  near(answer('S8', 'b', 'uq'), u, 1e-8);
  near(answer('S8', 'c', 'lag'), U0 * 10 / T - SD.s8.uA(10), 1e-9);
});

test('Fourier F1–F4: geschlossene Koeffizienten = numerische Integration', () => {
  const N = 400000;
  const c1 = fourierNumeric(OD.f1.f, OD.f1.T, 1, N);
  near(answer('F1', 'a', 'a0'), c1.a0, 1e-4);
  near(answer('F1', 'a', 'a1'), c1.a, 1e-4);
  near(answer('F1', 'a', 'b1'), c1.b, 1e-4);
  const c2 = fourierNumeric(OD.f1.f, OD.f1.T, 2, N);
  near(answer('F1', 'a', 'a2'), c2.a, 0, 1e-3);
  near(answer('F1', 'a', 'b2'), c2.b, 1e-4);
  near(Math.hypot(fourierNumeric(OD.f1.f, OD.f1.T, 4, N).a, fourierNumeric(OD.f1.f, OD.f1.T, 4, N).b), 0, 0, 1e-3);
  const g1 = cabs(cdiv(C(1), C(1, OD.f1.w1 * OD.f1.tau)));
  near(answer('F1', 'b', 'A1'), Math.hypot(c1.a, c1.b) * g1, 1e-4);

  const s1 = fourierNumeric(OD.f2.f, OD.f2.T, 1, N);
  near(answer('F2', 'a', 'c0'), s1.a0, 1e-4);
  near(answer('F2', 'a', 'c1'), s1.c.im, 1e-3);
  near(s1.c.re, 0, 0, 1e-3);
  const G = (w) => cabs(cdiv(C(OD.f2.R2), C(OD.f2.R1 + OD.f2.R2, w * OD.f2.R1 * OD.f2.R2 * OD.f2.Cc)));
  near(answer('F2', 'c', 'A1o'), 2 * cabs(s1.c) * G(OD.f2.w1), 1e-3);
  const s3 = fourierNumeric(OD.f2.f, OD.f2.T, 3, N);
  near(answer('F2', 'd', 'A3o'), 2 * cabs(s3.c) * G(3 * OD.f2.w1), 1e-3);

  const p1 = fourierNumeric(OD.f3.f, OD.f3.T, 1, N);
  near(answer('F3', 'b', 'a1'), p1.a, 1e-4);
  near(p1.b, 0, 0, 1e-3);
  near(fourierNumeric(OD.f3.f, OD.f3.T, 3, N).a, 0, 0, 1e-3);
  near(fourierNumeric(OD.f3.f, OD.f3.T, 2, N).a, 0, 0, 1e-3);
  const p5 = fourierNumeric(OD.f3.f, OD.f3.T, 5, N);
  near(answer('F3', 'd', 'A5o'), Math.abs(p5.a) / cabs(C(1, 5 * OD.f3.w1 * OD.f3.tau)), 1e-4);

  const h1 = fourierNumeric(OD.f4.fn, OD.f4.T, 1, N);
  near(answer('F4', 'a', 'c0'), h1.a0, 1e-6);
  near(answer('F4', 'b', 'A1'), Math.hypot(h1.a, h1.b), 1e-6);
  near(h1.c.re, 0, 0, 1e-6);
  near(h1.c.im, -OD.f4.U / 4, 1e-6);
  const z = C(1, OD.f4.w * OD.f4.tau);
  near(answer('F4', 'c', 'A1o'), 10 / (cabs(z) * cabs(z)), 1e-12);
});

test('Drehstrom D1–D4: Knotenregel, Leistungsdreieck, Verkettungsfaktor', () => {
  const { U, UNN, I, Z } = OD.d1;
  near(cabs(cadd(cadd(I[0], I[1]), I[2])), 0, 0, 1e-9);
  I.forEach((Ik, k) => near(cabs(csub(U[k], UNN)) / cabs(Z[k]), cabs(Ik), 1e-12));
  near(answer('D1', 'b', 'UNN'), cabs(UNN), 1e-12);
  // Gegenprobe: Leiterspannung U12 bleibt 400 V an der Last
  near(cabs(csub(csub(U[0], UNN), csub(U[1], UNN))), 400, 1e-12);

  near(answer('D2', 'a', 'k'), cabs(csub(C(1), cexpj((-2 * Math.PI) / 5))), 1e-12);
  const Q = 40e3 * (Math.tan(Math.acos(0.7)) - Math.tan(Math.acos(0.95)));
  near(answer('D2', 'b', 'Q'), Q, 1e-12);
  near(3 * 2 * Math.PI * 50 * answer('D2', 'b', 'CD') * 400 ** 2, Q, 1e-12);

  const d3 = OD.d3;
  near(answer('D3', 'a', 'dU'), Math.sqrt(3) * d3.I * d3.RL * d3.cosp, 1e-12);
  near(answer('D3', 'b', 'T') - 25, (3 * d3.I ** 2 * d3.RL) / (5 * Math.PI * 0.019 * 60), 1e-12);

  const P = answer('D4', 'b', 'P'), Qd = answer('D4', 'b', 'Q'), S = answer('D4', 'b', 'S');
  near(Math.hypot(P, Qd), S, 1e-12);
  near(answer('D4', 'c', 'PY') * 3, P, 1e-12);
  near(answer('D4', 'a', 'IL'), Math.sqrt(3) * 400 / 30, 1e-12);
});

test('Leitungen L1, L2: Eingangsimpedanzen aus der allgemeinen Leitungsgleichung', () => {
  const { ZW, ZWT, Z2, ZS } = OD.l1;
  near(lineInputImpedance(C(Z2), ZWT, Math.PI / 2).re, ZS, 1e-9);
  near(lineInputImpedance(C(Z2), ZW, Math.PI / 2).re, answer('L1', 'c', 'Ze'), 1e-9);
  near(answer('L1', 'a', 'ZW'), Math.sqrt(0.25e-6 / 67e-12), 1e-12);
  const { lam } = OD.l2;
  const bl = (2 * Math.PI * answer('L2', 'b', 'l')) / lam;
  const zs = lineInputImpedance(C(0), 50, bl);
  near(zs.re, 0, 0, 1e-9);
  near(zs.im, 50 * Math.sqrt(3), 1e-9);
  const zo = lineInputImpedance(C(1e15), 50, Math.PI / 4);
  near(zo.im, -50, 1e-6);
  near(answer('L2', 'd', 'C'), 1 / (2 * Math.PI * 200e6 * 50), 1e-9);
});

test('Schutz P1: Abschaltbedingung', () => {
  const { IF, IaB, IaC } = OD.p1;
  assert.ok(IF >= IaB);
  assert.ok(IF < IaC);
  near(answer('P1', 'a', 'Zs'), 9 / 11.1, 1e-12);
  assert.equal(TASK.P1.parts[2].choice.ok, 1);
});
