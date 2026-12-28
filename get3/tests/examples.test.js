// Beispiele Schritt für Schritt: Aufbau, TeX und jede Zahl unabhängig nachgerechnet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { EX_TOPICS, EXAMPLES, EXAMPLE, topicOf } from '../js/examples.js';
import { stepsHTML, playerHTML, autoDelay } from '../js/player.js';
import { FOURIER_DATA } from '../js/ex-fourier.js';
import { ANALYSE_DATA } from '../js/ex-analyse.js';
import { SCHALT_EX_DATA } from '../js/ex-schalt.js';
import { NETZ_DATA } from '../js/ex-netz.js';
import { DREH_DATA } from '../js/ex-dreh.js';
import { DIM_DATA } from '../js/ex-dim.js';
import { LEITUNG_DATA } from '../js/ex-leitung.js';
import { LESSON } from '../js/lessons.js';
import {
  C, cabs, carg, cadd, csub, cmul, cdiv, deg, fourierNumeric, starPointVoltage, phaseVoltages, lineInputImpedance,
} from '../js/core.js';
import { stepLine, steadyLine } from '../js/line.js';

// KaTeX ist als UMD-Bundle vendored; im Paket mit "type": "module" lädt es nur über eine eigene CommonJS-Hülle
const katex = (() => {
  const mod = { exports: {} };
  vm.runInNewContext(readFileSync(new URL('../vendor/katex/katex.min.js', import.meta.url), 'utf8'), { module: mod, exports: mod.exports });
  return mod.exports.default || mod.exports;
})();

const near = (a, b, rel = 1e-9, abs = 1e-12, msg = '') =>
  assert.ok(Math.abs(a - b) <= Math.max(abs, rel * Math.abs(b)), `${msg} ${a} != ${b}`);
const cnear = (a, b, rel = 1e-9, msg = '') =>
  assert.ok(cabs(csub(a, b)) <= rel * Math.max(1, cabs(b)), `${msg} ${JSON.stringify(a)} != ${JSON.stringify(b)}`);
const PI = Math.PI;

// ---------------------------------------------------------------- Aufbau
test('7 Themen mit je genau 3 Beispielen, eindeutige ids', () => {
  assert.equal(EX_TOPICS.length, 7);
  for (const t of EX_TOPICS) assert.equal(t.list.length, 3, t.k);
  assert.equal(EXAMPLES.length, 21);
  assert.equal(new Set(EXAMPLES.map((e) => e.id)).size, 21);
  for (const e of EXAMPLES) {
    assert.equal(EXAMPLE[e.id], e);
    assert.equal(topicOf(e).k, e.topic);
  }
});

test('jedes Thema verweist auf Vorlesung und vorhandene Lerneinheiten', () => {
  for (const t of EX_TOPICS) {
    assert.ok(t.lec && t.exam && t.label, t.k);
    for (const l of t.lessons) assert.ok(LESSON[l], `${t.k}: Lerneinheit ${l} fehlt`);
  }
});

// Schema eines Beispiels (von Hand, ohne Bibliothek: Pflichtfelder und Typen)
const SCHEMA = {
  id: 'string', topic: 'string', title: 'string', src: 'string', task: 'string', result: 'string', fig: 'function', steps: 'object',
};
const STEP = { h: 'string', why: 'string', work: 'string', hl: 'object' };
test('jedes Beispiel erfüllt das Schema, jeder Schritt hat Überschrift, Warum, Rechnung und Markierung', () => {
  for (const e of EXAMPLES) {
    for (const [k, ty] of Object.entries(SCHEMA)) assert.equal(typeof e[k], ty, `${e.id}.${k}`);
    assert.ok(Array.isArray(e.steps) && e.steps.length >= 5, `${e.id}: zu wenige Schritte`);
    e.steps.forEach((s, i) => {
      for (const [k, ty] of Object.entries(STEP)) assert.equal(typeof s[k], ty, `${e.id} Schritt ${i + 1}.${k}`);
      assert.ok(s.why.trim().length > 20, `${e.id} Schritt ${i + 1}: Warum zu kurz`);
      assert.ok(s.work.trim().length > 0, `${e.id} Schritt ${i + 1}: Rechnung leer`);
    });
    assert.match(e.src, /Teil|Kap|Folie|Seite|6-/, `${e.id}: Quellenangabe`);
  }
});

test('jede Abbildung jedes Schritts rendert ohne Fehler, NaN oder undefined', () => {
  for (const e of EXAMPLES) {
    for (const [i, hl] of [e.hl0 || {}, ...e.steps.map((s) => s.hl)].entries()) {
      const s = e.fig(hl);
      assert.equal(typeof s, 'string');
      assert.ok(s.includes('<svg') || s.includes('blockfig'), `${e.id}/${i}: kein Bild`);
      assert.ok(!/NaN|undefined|Infinity/.test(s), `${e.id}/${i}: NaN/undefined im Bild`);
    }
  }
});

test('Markierung ändert das Bild: kein Schritt ohne sichtbare Hervorhebung gegenüber der Ausgangslage', () => {
  for (const e of EXAMPLES) {
    const base = e.fig(e.hl0 || {});
    const same = e.steps.filter((s) => e.fig(s.hl) === base).length;
    assert.ok(same <= 1, `${e.id}: ${same} Schritte ohne Markierung`);
  }
});

// ---------------------------------------------------------------- TeX
const TEX = /\\\[([\s\S]*?)\\\]|\$([^$]+)\$/g;
function texParts(html) {
  const out = [];
  for (const m of html.matchAll(TEX)) out.push({ tex: m[1] ?? m[2], display: m[1] !== undefined });
  return out;
}
test('alle Formeln in Aufgabe, Schritten und Ergebnis parsen mit KaTeX', () => {
  let n = 0;
  for (const e of EXAMPLES) {
    const html = [e.task, e.result, ...e.steps.flatMap((s) => [s.h, s.why, s.work])].join('\n');
    for (const { tex, display } of texParts(html)) {
      n++;
      assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' }), `${e.id}: ${tex}`);
      assert.ok(!tex.includes('<'), `${e.id}: rohes < in TeX (\\lt verwenden): ${tex}`);
    }
    if (e.figTex) {
      const f = e.steps.map((s) => e.fig(s.hl)).join('');
      for (const { tex, display } of texParts(f)) {
        n++;
        assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' }), `${e.id} Bild: ${tex}`);
      }
    }
  }
  assert.ok(n > 300, `nur ${n} Formeln gefunden`);
});

test('Spieler-HTML: alle Schritte, Steuerung, Ergebnis; Auto-Tempo zwischen 3,2 und 11 s', () => {
  for (const e of EXAMPLES) {
    const h = playerHTML(e, topicOf(e).label, 1);
    for (const a of ['data-next', 'data-prev', 'data-auto', 'data-first', 'pres']) assert.ok(h.includes(a), `${e.id}: ${a}`);
    assert.equal((stepsHTML(e).match(/class="pstep/g) || []).length, e.steps.length);
    for (const s of e.steps) {
      const d = autoDelay(s, 1);
      assert.ok(d >= 3200 && d <= 11000, `${e.id}: ${d}`);
    }
  }
});

// ---------------------------------------------------------------- Fourier-Reihe
test('FR1 Rechteck: b_k = 4U0/(kπ) für ungerade k, a_k = 0, gerade b_k = 0 (Simpson-Integration)', () => {
  const d = FOURIER_DATA.fr1;
  const u = (t) => ((t % d.T) < d.T / 2 ? d.U0 : -d.U0);
  for (const k of [1, 2, 3, 4, 5]) {
    const r = fourierNumeric(u, d.T, k, 200000);
    near(r.a, 0, 0, 1e-3, `a${k}`);
    near(r.b, k % 2 ? (4 * d.U0) / (k * PI) : 0, 1e-3, 1e-3, `b${k}`);
  }
  near(d.b1, 20 / PI); near(d.b3, 20 / (3 * PI)); near(d.b5, 20 / (5 * PI));
});

test('FR1 Gibbs: Spitze der Teilsumme bis 25 liegt knapp 9 % der Sprunghöhe über U0', () => {
  const d = FOURIER_DATA.fr1;
  let best = 0;
  for (let i = 1; i < 20000; i++) {
    const t = (i / 20000) * (d.T / 2);
    let s = 0;
    for (let k = 1; k <= 25; k += 2) s += ((4 * d.U0) / (k * PI)) * Math.sin(k * d.w * t);
    best = Math.max(best, s);
  }
  near(d.peak25, best, 1e-4);
  near(d.over, (best - d.U0) / (2 * d.U0), 1e-3);
  assert.ok(d.over > 0.085 && d.over < 0.095);
});

test('FR2 gerade Pulsfolge: a0 = U0·tp/T, a_k = 2U0/(kπ)·sin(kπ tp/T), b_k = 0, a4 = 0', () => {
  const d = FOURIER_DATA.fr2;
  const u = (t) => { const x = ((t % d.T) + d.T) % d.T; return x < d.tp / 2 || x > d.T - d.tp / 2 ? d.U0 : 0; };
  near(d.a0, (d.U0 * d.tp) / d.T);
  near(fourierNumeric(u, d.T, 0, 200000).a0, d.a0, 1e-3);
  for (const k of [1, 2, 3, 4, 5]) {
    const exp = ((2 * d.U0) / (k * PI)) * Math.sin((k * PI * d.tp) / d.T);
    near(d.a(k), exp, 1e-12, 1e-12, `a${k}`);
    const r = fourierNumeric(u, d.T, k, 200000);
    near(r.a, exp, 1e-3, 1e-3, `num a${k}`);
    near(r.b, 0, 0, 1e-3, `num b${k}`);
  }
  near(d.a4, 0, 0, 1e-12);
});

test('FR3 Rampe mit Pause: c0 = U0/4, c_k geschlossen = numerisch, A_k = 2|c_k|', () => {
  const d = FOURIER_DATA.fr3;
  const u = (t) => { const x = ((t % d.T) + d.T) % d.T; return x < d.T / 2 ? (2 * d.U0 * x) / d.T : 0; };
  near(fourierNumeric(u, d.T, 0, 200000).a0, d.U0 / 4, 1e-3);
  for (const k of [1, 2, 3, 4, 5]) {
    const exp = k % 2 ? C((-d.U0 * 2) / (2 * PI * PI * k * k), (-d.U0 * k * PI) / (2 * PI * PI * k * k)) : C(0, d.U0 / (2 * PI * k));
    cnear(d.c(k), exp, 1e-12, `c${k}`);
    cnear(fourierNumeric(u, d.T, k, 200000).c, exp, 1e-3, `num c${k}`);
    near(d.A(k), 2 * cabs(exp), 1e-12);
  }
  near(d.phi1, deg(carg(d.c1)), 1e-9);
});

// ---------------------------------------------------------------- Fourier-Analyse
test('FA1 RC-Tiefpass: |G(jkω)| = 1/√(1+(kωRC)²), Phase −atan, Spitze = U0·tanh(T/(4RC))', () => {
  const d = ANALYSE_DATA.fa1;
  near(d.wRC, PI / 2, 1e-12);
  for (const [k, G, p] of [[1, d.G1, d.p1], [3, d.G3, d.p3], [5, d.G5, d.p5]]) {
    const x = k * d.w * d.R * d.Cc;
    near(G, 1 / Math.sqrt(1 + x * x));
    near(p, (-Math.atan(x) * 180) / PI);
  }
  near(d.A1, ((4 * d.U0) / PI) * d.G1);
  near(d.A3, ((4 * d.U0) / (3 * PI)) * d.G3);
  near(d.peakExact, d.U0 * Math.tanh(d.T / (4 * d.RC)));
  // stationäre Lösung im Zeitbereich: Lade-/Entladekurve, gleich hoch über Periode
  const a = Math.exp(-d.T / (2 * d.RC));
  near(d.peakExact, d.U0 * (1 - a) / (1 + a), 1e-12);
  near(d.peak199, d.peakExact, 5e-3);
});

test('FA2 Hochpass τ·u̇A + uA = τ·u̇E: G(jω) = jωτ/(1+jωτ), Effektivwerte', () => {
  const d = ANALYSE_DATA.fa2;
  const G = (w) => cdiv(C(0, w * d.tau), C(1, w * d.tau));
  near(cabs(G(d.w)), Math.SQRT1_2); near(deg(carg(G(d.w))), 45);
  near(cabs(G(3 * d.w)), 3 / Math.sqrt(10)); near(deg(carg(G(3 * d.w))), (Math.atan(1 / 3) * 180) / PI);
  near(d.g1.r, Math.SQRT1_2); near(d.g3.p, (Math.atan(1 / 3) * 180) / PI);
  near(d.effE, Math.sqrt(16 + 36 / 2 + 4 / 2));
  near(d.effA, Math.sqrt((6 * Math.SQRT1_2) ** 2 / 2 + (2 * 3 / Math.sqrt(10)) ** 2 / 2));
  // Gleichanteil fällt weg: Mittelwert von uA über eine Periode = 0
  let m = 0; const N = 20000;
  for (let i = 0; i < N; i++) m += d.uA((i / N) * d.T);
  near(m / N, 0, 0, 1e-9);
});

test('FA3 RL-Reihe: Ströme je Harmonische, Ieff, P zweimal gerechnet (I²R und Summe Uk·Ik·cos φk)', () => {
  const d = ANALYSE_DATA.fa3;
  near(d.I0, d.U0 / d.R);
  near(d.I1, d.U1 / Math.hypot(d.R, d.XL)); near(d.p1, -45);
  near(d.I3, d.U3 / Math.hypot(d.R, 3 * d.XL)); near(d.p3, (-Math.atan(3) * 180) / PI);
  const Ieff = Math.sqrt(d.I0 ** 2 + d.I1 ** 2 / 2 + d.I3 ** 2 / 2);
  near(d.Ieff, Ieff);
  near(d.P, Ieff ** 2 * d.R);
  const P2 = d.U0 * d.I0 + (d.U1 * d.I1 * Math.cos(PI / 4)) / 2 + (d.U3 * d.I3 * Math.cos(Math.atan(3))) / 2;
  near(d.Psum, P2); near(d.P, P2);
  near(d.lam, d.P / (d.Ueff * d.Ieff));
  near(d.Ueff, Math.sqrt(100 + 32 + 4.5));
});

// ---------------------------------------------------------------- Schaltvorgänge
test('SL1 Umschalten zwischen zwei Quellen: uC(0), uC(∞), τ = (R1‖R2)·C und Verlauf', () => {
  const d = SCHALT_EX_DATA.sl1;
  near(d.u0, (d.U1 * d.R2) / (d.R1 + d.R2));
  near(d.uinf, (d.U2 * d.R2) / (d.R1 + d.R2));
  near(d.tau, ((d.R1 * d.R2) / (d.R1 + d.R2)) * d.Cc);
  near(d.u(0), d.u0); near(d.u(50 * d.tau), d.uinf, 1e-9);
  near(d.uTau, d.uinf + (d.u0 - d.uinf) / Math.E);
  near(d.tHalf, d.tau * Math.LN2);
  // DGL: C·u' = (U2 − u)/R1 − u/R2, numerisch per Euler fein
  let u = d.u0, t = 0; const h = d.tau / 20000;
  while (t < d.tau - h / 2) { u += (h / d.Cc) * ((d.U2 - u) / d.R1 - u / d.R2); t += h; }
  near(u, d.uTau, 1e-4);
});

test('SL2 Spule mit Anfangsstrom: i0, i∞, τ = L/(R1+R2), uL(+0) = −72 V, Grenzwertsätze', () => {
  const d = SCHALT_EX_DATA.sl2;
  near(d.i0, d.U0 / d.R1); near(d.iinf, d.U0 / (d.R1 + d.R2)); near(d.tau, d.L / (d.R1 + d.R2));
  near(d.uL0, d.U0 - (d.R1 + d.R2) * d.i0); near(d.uS0, d.R2 * d.i0);
  // I(s) = (U0/s + L·i0)/(R + sL): Anfangswert s·I(s) für s→∞, Endwert für s→0
  const I = (s) => (d.U0 / s + d.L * d.i0) / (d.R1 + d.R2 + s * d.L);
  near(1e9 * I(1e9), d.i0, 1e-6); near(1e-9 * I(1e-9), d.iinf, 1e-6);
  near(d.i(d.tau), d.iinf + (d.i0 - d.iinf) / Math.E);
});

test('SL3 RLC aperiodisch: ω0, D, reelle Pole, T1·T2 = LC, Strommaximum und Schwingfall', () => {
  const d = SCHALT_EX_DATA.sl3;
  near(d.w0, 1 / Math.sqrt(d.L * d.Cc)); near(d.D, (d.R / 2) * Math.sqrt(d.Cc / d.L));
  const a = d.R / (2 * d.L), r = Math.sqrt(a * a - d.w0 * d.w0);
  near(d.s1, -a + r); near(d.s2, -a - r);
  near(d.T1 * d.T2, d.L * d.Cc); near(d.T1 + d.T2, d.R * d.Cc);
  near(d.u(0), 0, 0, 1e-12); near(d.u(1), d.U0, 1e-9);
  // i = C·du/dt: maximum, wo di/dt = 0
  near(d.tmax, Math.log(d.s2 / d.s1) / (d.s1 - d.s2));
  near(d.imax, d.i(d.tmax)); near(d.i(d.tmax * 0.98) < d.imax ? 1 : 0, 1);
  near(d.Db, (d.Rb / 2) * Math.sqrt(d.Cc / d.L));
  near(d.wd, d.w0 * Math.sqrt(1 - d.Db ** 2));
  near(d.ubMax, d.U0 * (1 + Math.exp((-PI * d.Db) / Math.sqrt(1 - d.Db ** 2))), 1e-9);
});

// ---------------------------------------------------------------- Netzformen
test('NS1 TN-S: RL = l/(κA), ZS, IF, UB = IF·RPE, Ia = 5·IN, lmax aus ZS ≤ U0/Ia', () => {
  const d = NETZ_DATA.ns1;
  near(d.RL, d.l / (56 * d.A)); near(d.RPE, d.RL);
  near(d.ZS, d.Zv + d.RL + d.RPE); near(d.IF, d.U0 / d.ZS); near(d.UB, d.IF * d.RPE);
  near(d.Ia, 5 * d.IN); near(d.ZSmax, d.U0 / d.Ia);
  near(d.lmax, ((d.ZSmax - d.Zv) * 56 * d.A) / 2);
  assert.ok(d.IF >= d.Ia && d.l <= d.lmax);
});

test('NS2 TT: IF = U0/(RB+RA+RL), UB = IF·RA, LS löst nicht aus, RCD-Bedingung RA ≤ UL/IΔN', () => {
  const d = NETZ_DATA.ns2;
  near(d.IF, d.U0 / (d.RB + d.RA + d.RL)); near(d.UB, d.IF * d.RA);
  assert.ok(d.IF < d.Ia && d.UB > d.UL);
  near(d.RAmaxLS, d.UL / d.Ia); near(d.RAmaxRCD, d.UL / d.IdN); near(d.ratio, d.IF / d.IdN);
});

test('NS3 IT: Ableitstrom 3ωCE·U0, Berührungsspannung, Zweitfehler Zs ≤ U/(2Ia)', () => {
  const d = NETZ_DATA.ns3;
  near(d.Id, 3 * d.w * d.CE * d.U0); near(d.UB, d.Id * d.RA); assert.ok(d.UB < 50);
  near(d.Zs, d.RL + d.RPE); near(d.Zsmax, d.UL / (2 * d.Ia)); near(d.IF2, d.UL / (2 * d.Zs));
  near(d.XC, 1 / (d.w * d.CE));
});

// ---------------------------------------------------------------- Drehstrom
test('DS1 symmetrischer Stern mit N: Strangströme, P, Q, S und Summe der Ströme 0', () => {
  const d = DREH_DATA.ds1;
  const U = phaseVoltages(d.UL);
  d.I.forEach((I, k) => cnear(I, cdiv(U[k], d.Z), 1e-12));
  near(d.Iabs, d.UL / Math.sqrt(3) / Math.hypot(24, 18));
  near(d.P, 3 * d.Iabs ** 2 * 24); near(d.Q, 3 * d.Iabs ** 2 * 18); near(d.S, Math.hypot(d.P, d.Q));
  near(d.Pl, Math.sqrt(3) * d.UL * d.Iabs * Math.cos(Math.atan2(18, 24)));
  cnear(d.I.reduce(cadd, C(0)), C(0), 1e-12);
});

test('DS2 unsymmetrische Sternlast ohne N: Millman UN\'N = U1/4, P ohne/mit N', () => {
  const d = DREH_DATA.ds2;
  const U = phaseVoltages(d.UL);
  const UNN = starPointVoltage(U, d.Z);
  cnear(UNN, d.UNN, 1e-12); near(UNN.re, d.UL / Math.sqrt(3) / 4, 1e-12);
  const I = U.map((u, k) => cdiv(csub(u, UNN), d.Z[k]));
  I.forEach((x, k) => cnear(x, d.I[k], 1e-12));
  cnear(I.reduce(cadd, C(0)), C(0), 1e-12);
  near(d.P, I.reduce((s, x, k) => s + cabs(x) ** 2 * d.Z[k].re, 0));
  near(d.PN, U.reduce((s, u, k) => s + cabs(u) ** 2 / d.Z[k].re, 0));
});

test('DS3 Leiter L3 unterbrochen: Strom U12/(2Z), Leistung halbiert, N\' in der Mitte', () => {
  const d = DREH_DATA.ds3;
  const U = phaseVoltages(d.UL);
  const Z = C(40, 30);
  near(d.I0, d.UL / Math.sqrt(3) / 50); near(d.P0, 3 * d.I0 ** 2 * 40);
  cnear(d.I1, cdiv(csub(U[0], U[1]), cmul(C(2), Z)), 1e-12);
  near(cabs(d.I1), d.UL / 100); near(d.P1, 2 * cabs(d.I1) ** 2 * 40); near(d.P1, d.P0 / 2);
  cnear(d.UNN, cmul(C(0.5), cadd(U[0], U[1])), 1e-12);
  cnear(d.Ubreak, csub(U[2], d.UNN), 1e-12); near(cabs(d.Ubreak), (d.UL * Math.sqrt(3)) / 2, 1e-12);
});

// ---------------------------------------------------------------- Leitungsdimensionierung
test('LD1 Wechselstrom: ΔU = 2·l·I/(κA), 3-%-Grenze, Mindestquerschnitt', () => {
  const d = DIM_DATA.ld1;
  near(d.I, d.P / d.U); near(d.R, (2 * d.l) / (56 * d.A)); near(d.dU, d.I * d.R); near(d.du, d.dU / d.U);
  near(d.PV, d.I ** 2 * d.R); near(d.Amin, (2 * d.l * d.I) / (56 * d.lim * d.U));
  near(d.dU2, (2 * d.l * d.I) / (56 * d.A2)); assert.ok(d.du < d.lim && d.Amin < d.A && d.du2 < d.du);
});

test('LD2 Drehstrom: ΔU = P·l/(κ·A·U) hängt nicht von cos φ ab', () => {
  const d = DIM_DATA.ld2;
  near(d.I, d.P / (Math.sqrt(3) * d.U * d.cphi));
  const dUphys = Math.sqrt(3) * d.I * d.cphi * (d.l / (56 * d.A));
  near(d.dU, dUphys); near(d.dUformula, (d.P * d.l) / (56 * d.A * d.U)); near(d.dU, d.dUformula);
  near(d.Amin, (d.P * d.l) / (56 * d.dUmax * d.U)); assert.ok(d.A >= d.Amin && d.du <= d.lim);
});

test('LD3 Erwärmung: 3I²R = α·π·d·l·ΔT, IZ, IB ≤ IN ≤ IZ und I2 ≤ 1,45·IZ', () => {
  const d = DIM_DATA.ld3;
  near(d.R, d.l / (56 * d.A)); near(d.Asurf, PI * d.d * d.l);
  near(d.Pab, d.alpha * d.Asurf * (d.Tmax - d.Tamb));
  near(d.IZ, Math.sqrt(d.Pab / (3 * d.R)));
  assert.ok(d.IB <= d.IN && d.IN <= d.IZ);
  near(d.I2, 1.45 * d.IN); near(d.I2lim, 1.45 * d.IZ); assert.ok(d.I2 <= d.I2lim);
  near(d.Pmax, Math.sqrt(3) * d.U * d.IZ * d.cphi);
});

// ---------------------------------------------------------------- Leitungen
test('LT1 Sprung auf Leitung: U+ = U0·ZW/(Ri+ZW), r2, Endwert = Spannungsteiler, Wellenbild', () => {
  const d = LEITUNG_DATA.lt1;
  near(d.Up, (d.U0 * d.ZW) / (d.Ri + d.ZW)); near(d.r2, (d.R2 - d.ZW) / (d.R2 + d.ZW)); near(d.Um, d.r2 * d.Up);
  near(d.uInf, (d.U0 * d.R2) / (d.Ri + d.R2)); near(d.u, d.Up + d.Um); near(d.i, (d.Up - d.Um) / d.ZW);
  const L = stepLine({ U0: d.U0, Ri: d.Ri, ZW: d.ZW, R2: d.R2 });
  near(L.at(0.25, 0.5).u, d.Up); near(L.at(0.75, 0.5).u, 0, 0, 1e-12);
  near(L.at(0.75, 1.5).u, d.u); near(L.at(0.25, 1.5).u, d.Up);
  near(L.at(0.5, 3).u, d.uInf);
});

test('LT2 λ/4-Transformator: ZWT = √(ZS·Z2), Ze bei f0 und 2f0, Leistungsanteil 1−r²', () => {
  const d = LEITUNG_DATA.lt2;
  near(d.ZWT, Math.sqrt(d.ZS * d.Z2));
  cnear(lineInputImpedance(C(d.Z2), d.ZWT, PI / 2), C(d.ZS), 1e-9);
  cnear(lineInputImpedance(C(d.Z2), d.ZWT, PI), C(d.Z2), 1e-9);
  near(d.r, (d.Z2 - d.ZS) / (d.Z2 + d.ZS)); near(d.frac2, 1 - d.r ** 2);
  near(d.P2 / d.P1, d.frac2, 1e-9);
  near(d.rT, (d.Z2 - d.ZWT) / (d.Z2 + d.ZWT));
});

test('LT3 Stichleitung kurzgeschlossen: Ze = j·ZW·tan βl, λ/8 → L, 3λ/8 → C', () => {
  const d = LEITUNG_DATA.lt3;
  cnear(lineInputImpedance(C(0), d.ZW, PI / 4), C(0, d.ZW), 1e-9);
  cnear(lineInputImpedance(C(0), d.ZW, (3 * PI) / 4), C(0, -d.ZW), 1e-9);
  near(d.Lx, d.ZW / d.w); near(d.Cx, 1 / (d.ZW * d.w)); near(d.lam, 3e8 / d.f);
  const S = steadyLine({ Uq: 1, Ri: 50, ZW: d.ZW, Z2: C(0), betaL: PI });
  near(cabs(S.U(1)), 0, 0, 1e-9);
});

test('Lerneinheiten: alle Formeln parsen mit KaTeX, Quellenangabe vorhanden', async () => {
  const { LESSONS } = await import('../js/lessons.js');
  for (const l of LESSONS) {
    assert.ok(l.src, `${l.id}: src fehlt`);
    for (const { tex, display } of texParts([l.body, l.mistake, l.tip].join('\n'))) {
      assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' }), `${l.id}: ${tex}`);
      assert.ok(!tex.includes('<'), `${l.id}: rohes < in TeX: ${tex}`);
    }
  }
});

test('Fließtext-Indizes: prose() stellt X_ab tief, lässt TeX und Tags unberührt', async () => {
  const { prose } = await import('../js/player.js');
  assert.equal(prose('u_C und $a_k$'), 'u<sub>C</sub> und $a_k$');
  assert.equal(prose("U_N'N"), "U<sub>N'N</sub>");
  assert.equal(prose('<a href="#/x_y">T_{max}</a>'), '<a href="#/x_y">T<sub>max</sub></a>');
  assert.equal(prose('\\[ u_C \\] i_L'), '\\[ u_C \\] i<sub>L</sub>');
  assert.equal(prose('ohne Index'), 'ohne Index');
});
