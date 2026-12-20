// Leitung: Wellenansatz u⁺/u⁻ gegen Formelsammlung (Kettenform) und Sonderfälle.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reflection, steadyLine, chainForward, stepLine, OPEN } from '../js/line.js';
import { C, cabs, csub, cdiv, lineInputImpedance } from '../js/core.js';
import { FLOWS, flowValue } from '../js/flows.js';
import { MODELS, defaultParams } from '../js/circuits.js';
import { piecewise } from '../js/core.js';

const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), `${a} != ${b}`);
const cnear = (a, b, e = 1e-9) => assert.ok(cabs(csub(a, b)) <= e * Math.max(1, cabs(b)), `${JSON.stringify(a)} != ${JSON.stringify(b)}`);

test('Reflexionsfaktor: Anpassung 0, Kurzschluss −1, Leerlauf +1, 150 Ω an 50 Ω = 0,5', () => {
  cnear(reflection(C(50), 50), C(0));
  cnear(reflection(C(0), 50), C(-1));
  cnear(reflection(OPEN, 50), C(1));
  cnear(reflection(C(150), 50), C(0.5));
  cnear(reflection(C(50 / 3), 50), C(-0.5));
});

test('Wellenansatz: U/I am Ende = Z2, am Anfang = allgemeine Eingangsimpedanz; Kettenform der Formelsammlung stimmt', () => {
  for (const Z2 of [C(100), C(20, -35), C(0), C(1e-3, 80)]) {
    for (const bl of [0.3, Math.PI / 4, 1.9, 4]) {
      for (const Ri of [50, 10]) {
        const s = steadyLine({ Uq: 10, Ri, ZW: 50, Z2, betaL: bl });
        if (cabs(Z2) > 0) cnear(cdiv(s.U(1), s.I(1)), Z2, 1e-9);
        cnear(s.Ze, lineInputImpedance(Z2, 50, bl), 1e-9);
        cnear(s.U(0), csub(C(10), C(Ri * s.I(0).re, Ri * s.I(0).im)), 1e-9);
        const ch = chainForward(s.U(0), s.I(0), 50, bl);
        cnear(ch.U, s.U(1), 1e-9);
        cnear(ch.I, s.I(1), 1e-9);
      }
    }
  }
});

test('λ/4 transformiert auf ZW²/Z2, λ/2 auf Z2, Anpassung überall ZW', () => {
  near(steadyLine({ Ri: 50, ZW: 50, Z2: C(100), betaL: Math.PI / 2 }).Ze.re, 25);
  near(steadyLine({ Ri: 50, ZW: 50, Z2: C(100), betaL: Math.PI }).Ze.re, 100);
  const m = steadyLine({ Ri: 50, ZW: 50, Z2: C(50), betaL: 1.234 });
  near(m.Ze.re, 50);
  near(cabs(m.Um), 0);
  // Kurzschluss: Spannungsknoten am Ende, Leerlauf: Stromknoten
  near(cabs(steadyLine({ Ri: 50, ZW: 50, Z2: C(0), betaL: 2 }).U(1)), 0);
  near(cabs(steadyLine({ Ri: 50, ZW: 50, Z2: OPEN, betaL: 2 }).I(1)), 0);
});

test('Einschalten auf die Leitung: erste Welle U0·ZW/(Ri+ZW), Endwert = Spannungsteiler', () => {
  for (const [Ri, R2] of [[50, 150], [10, 50], [100, 0], [25, OPEN], [50, 50], [0.5, 1e4]]) {
    const L = stepLine({ U0: 10, Ri, ZW: 50, R2 });
    near(L.at(0.5, 0.6).u, (10 * 50) / (Ri + 50));
    near(L.at(0.5, 0.4).u, 0);
    const late = L.at(0.3, 2000);
    near(late.u, L.uInf, 1e-6);
    const iInf = R2 === OPEN ? 0 : 10 / (Ri + R2);
    near(late.i, iInf, 1e-6);
  }
  // Leerlauf: Spannung am Ende springt auf das Doppelte der hinlaufenden Welle
  const L = stepLine({ U0: 10, Ri: 50, ZW: 50, R2: OPEN });
  near(L.at(1, 1.0001).u, 10);
  near(L.at(0.5, 1.2).u, 5);
  near(L.at(0.5, 1.6).u, 10);
});

test('Stromfluss-Animation: alle Pfade liefern endliche Ströme in jeder Stellung', () => {
  for (const m of MODELS) {
    const p = defaultParams(m);
    for (const pos of m.positions) {
      const sim = piecewise(m, p, pos, m.states.map(() => 0), [{ t: 0, pos }]);
      for (const f of FLOWS[m.id](pos, p)) assert.ok(Number.isFinite(flowValue(f, sim.yAt(0.001))), `${m.id} ${pos}`);
    }
  }
  // offener RL-Zweig: Spulenstrom fließt komplett über R2 zurück
  const rl = MODELS.find((m) => m.id === 'rl');
  const p = { ...defaultParams(rl), off: 'offen' };
  const sim = piecewise(rl, p, '2', [0.1], [{ t: 0, pos: '2' }]);
  const fl = FLOWS.rl('2', p);
  const y = sim.yAt(0);
  near(flowValue(fl[0], y), -flowValue(fl[1], y));
});

test('Lektionsbeispiel: Z_W = 50 Ω, Z_2 = 100 Ω, l = λ/8 ergibt 40 − j30 Ω; λ/4 ergibt 25 Ω', async () => {
  const { LINE_EX } = await import('../js/lessons.js');
  const z = lineInputImpedance(C(100), 50, Math.PI / 4);
  cnear(LINE_EX.ln2.Ze, z);
  cnear(z, C(40, -30));
  near(LINE_EX.ln2.q4, lineInputImpedance(C(100), 50, Math.PI / 2).re);
  near(LINE_EX.ln1.ra, reflection(C(150), 50).re);
  near(LINE_EX.ln1.rb, reflection(C(16.7), 50).re);
});
