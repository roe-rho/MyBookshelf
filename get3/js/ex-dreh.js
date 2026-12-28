// Durchgerechnete Beispiele: Drehstrom (Kapitel 4, Übung Aufgabe 4; Klausur A5).
import { S, tn, tq } from './tex.js';
import { C, cadd, csub, cmul, cdiv, cabs, carg, deg, cscale, starPointVoltage, phaseVoltages } from './core.js';
import { W, dot, zbox, iArrow, lab, txt, svg } from './schem.js';
import { planeFig, part } from './figs.js';

const pol = (z) => ({ r: cabs(z), p: deg(carg(z)) });
const ang = (p) => `${tn(p, 4)}^\\circ`;
const ptex = (z, unit) => { const q = pol(z); return `${tn(q.r)}\\,\\text{${unit}}\\,\\angle\\,${ang(q.p)}`; };

// Sternlast: drei Außenleiter, drei Impedanzen, Sternpunkt N', optional N, optional Unterbrechung in L3
function starDraw(hl, o = {}) {
  let s = '';
  const ys = [40, 85, 130];
  ys.forEach((y, i) => {
    const n = i + 1;
    s += txt(18, y + 4, `L${n}`, { anchor: 'end', cls: 'blk' });
    const broken = o.open3 && n === 3;
    s += broken ? W([24, y], [240, y]) + `<path class="brk3" d="M244,${y - 8} l12,16 M256,${y - 8} l-12,16"/>` + W([260, y], [300, y]) : W([24, y], [300, y]);
    s += part(hl, `Z${n}`, zbox(300, y, 380, y, `Z${n}`) + lab(340, y - 14, 'Z', String(n)));
    s += W([380, y], [440, y]);
    s += part(hl, `I${n}`, iArrow(160, y, 'r', 'I', String(n)));
  });
  s += W([440, 40], [440, 130]) + dot(440, 85) + lab(452, 89, "N'", '', { anchor: 'start', upright: true });
  if (o.N) s += part(hl, 'N', W([24, 175], [480, 175], [480, 85], [440, 85]) + txt(18, 179, 'N', { anchor: 'end', cls: 'blk' }));
  else s += txt(250, 178, o.noteN || 'kein Neutralleiter', { cls: 'vl' });
  return svg(500, 195, s);
}

// ---------------------------------------------------------------- DS1 symmetrische Sternlast mit N
const ds1 = (() => {
  const UL = 400, Z = C(24, 18);
  const U = phaseVoltages(UL);
  const I = U.map((u) => cdiv(u, Z));
  const Us = UL / Math.sqrt(3), Iabs = cabs(I[0]), phi = deg(carg(Z));
  const P = 3 * Iabs ** 2 * Z.re, Q = 3 * Iabs ** 2 * Z.im, Sabs = 3 * Us * Iabs;
  const IN = cadd(cadd(I[0], I[1]), I[2]);
  return { UL, Z, U, I, Us, Iabs, phi, Zabs: cabs(Z), P, Q, S: Sabs, IN, U12: csub(U[0], U[1]), Pl: Math.sqrt(3) * UL * Iabs * Math.cos((phi * Math.PI) / 180) };
})();
const kI1 = 20; // Strom-Maßstab im Zeigerbild: 1 A ≙ 20 V
const ds1Plane = (hl) => planeFig({
  R: 420, W: 460, H: 430,
  items: [
    { id: 'U1', z: ds1.U[0], label: 'U₁ₙ' }, { id: 'U2', z: ds1.U[1], label: 'U₂ₙ', dx: -30, dy: 14 }, { id: 'U3', z: ds1.U[2], label: 'U₃ₙ', dx: -30 },
    { id: 'U12', z: ds1.U[0], from: ds1.U[1], cls: 'd', label: 'U₁₂', dx: -40, dy: -24 },
    { id: 'I1', z: cscale(ds1.I[0], kI1), cls: 'b', label: 'I₁' }, { id: 'I2', z: cscale(ds1.I[1], kI1), cls: 'b', label: 'I₂', dx: -18 }, { id: 'I3', z: cscale(ds1.I[2], kI1), cls: 'b', label: 'I₃' },
    { id: 's2', z: cscale(cadd(ds1.I[0], ds1.I[1]), kI1), from: cscale(ds1.I[0], kI1), cls: 'a', label: '' },
    { id: 's3', z: cscale(ds1.IN, kI1), from: cscale(cadd(ds1.I[0], ds1.I[1]), kI1), cls: 'a', label: 'Σ = 0', dx: 8, dy: 16 },
  ] }, hl);
const DS1 = {
  id: 'ds1', topic: 'dreh', title: 'Symmetrische Sternlast: Ströme, Neutralleiter, Leistung', src: 'Kapitel 4 (Formeln zum Drehstrom), Klausur SS 2026 A5',
  task: S`<p>An einem symmetrischen Netz $U_L = ${tq(ds1.UL, 'V')}$ (Phasenfolge L1–L2–L3) hängt eine Sternlast mit Neutralleiter, je Strang $\underline Z = (${tn(ds1.Z.re)} + j\,${tn(ds1.Z.im)})\,\Omega$.</p>
  <p>(a) Strangspannungen und Leiterströme nach Betrag und Phase. (b) Strom im Neutralleiter. (c) $P$, $Q$, $S$.</p>`,
  fig: (hl) => `<div class="figrow"><figure class="xfig">${starDraw(hl, { N: true })}</figure>${ds1Plane(hl)}</div><p class="figcap mut">Zeigerbild: Ströme im Maßstab 1 A ≙ ${kI1} V.</p>`,
  steps: [
    { h: 'Leiterspannung → Strangspannung', hl: { show: ['U1', 'U2', 'U12'], on: ['U12'] },
      why: 'Die Last liegt mit jedem Strang zwischen Außenleiter und Sternpunkt, also an der Strangspannung. Die Leiterspannung ist die Differenz zweier Strangzeiger; im gleichseitigen Dreieck ergibt das den Faktor √3 (Verkettungsfaktor).',
      work: S`\[ \underline U_{12} = \underline U_{1N} - \underline U_{2N},\qquad U_{Str} = \frac{U_L}{\sqrt3} = \frac{${tn(ds1.UL)}\,\text{V}}{\sqrt3} = ${tq(ds1.Us, 'V')} \]` },
    { h: 'Drei Strangspannungen als Zeiger', hl: { show: ['U1', 'U2', 'U3'], on: ['U1', 'U2', 'U3'] },
      why: 'Bezug auf U₁ₙ mit Winkel 0°. Bei Phasenfolge L1–L2–L3 läuft jeder weitere Strang 120° hinterher.',
      work: S`\[ \underline U_{1N} = ${ptex(ds1.U[0], 'V')},\quad \underline U_{2N} = ${ptex(ds1.U[1], 'V')},\quad \underline U_{3N} = ${ptex(ds1.U[2], 'V')} \]` },
    { h: 'Impedanz in Polarform', hl: { els: ['Z1', 'Z2', 'Z3'], show: ['U1', 'U2', 'U3'] },
      why: 'Dividieren geht in Polarform am schnellsten: Beträge teilen, Winkel abziehen.',
      work: S`\[ |\underline Z| = \sqrt{${tn(ds1.Z.re)}^2 + ${tn(ds1.Z.im)}^2}\,\Omega = ${tq(ds1.Zabs, 'Ω')},\qquad \varphi = \arctan\frac{${tn(ds1.Z.im)}}{${tn(ds1.Z.re)}} = ${ang(ds1.phi)} \]` },
    { h: 'Strom in L1', hl: { els: ['I1', 'Z1'], show: ['U1', 'U2', 'U3', 'I1'], on: ['U1', 'I1'] },
      why: 'Mit N liegt jeder Strang fest an seiner Strangspannung, die Stränge rechnen sich unabhängig. Der Strom eilt um φ nach (induktiv).',
      work: S`\[ \underline I_1 = \frac{\underline U_{1N}}{\underline Z} = \frac{${tn(ds1.Us)}\,\text{V}\angle 0^\circ}{${tn(ds1.Zabs)}\,\Omega\angle ${ang(ds1.phi)}} = ${ptex(ds1.I[0], 'A')} \]` },
    { h: 'I₂ und I₃ durch Drehen', hl: { els: ['I1', 'I2', 'I3'], show: ['U1', 'U2', 'U3', 'I1', 'I2', 'I3'], on: ['I1', 'I2', 'I3'] },
      why: 'Symmetrische Last: gleiche Beträge, jeweils um −120° weitergedreht. Nicht neu rechnen, nur drehen.',
      work: S`\[ \underline I_2 = ${ptex(ds1.I[1], 'A')},\qquad \underline I_3 = ${ptex(ds1.I[2], 'A')} \]` },
    { h: 'Neutralleiterstrom', hl: { els: ['N'], show: ['I1', 's2', 's3'], on: ['s2', 's3'] },
      why: 'Knotenregel am Sternpunkt: I_N = I₁ + I₂ + I₃. Hängt man die drei Zeiger aneinander, schließt sich das Dreieck: Summe null. Der N ist bei symmetrischer Last stromlos.',
      work: S`\[ \underline I_N = \underline I_1 + \underline I_2 + \underline I_3 = ${tn(Math.abs(ds1.IN.re) < 1e-9 ? 0 : ds1.IN.re)} \]` },
    { h: 'Leistungen', hl: { els: ['Z1', 'Z2', 'Z3'], show: ['U1', 'I1'], on: ['U1', 'I1'] },
      why: 'Wirkleistung entsteht nur im Realteil von Z, Blindleistung im Imaginärteil. Gegenprobe mit der Leiterformel √3·U_L·I·cos φ.',
      work: S`\[ P = 3I^2R = 3\cdot(${tn(ds1.Iabs)}\,\text{A})^2\cdot${tn(ds1.Z.re)}\,\Omega = ${tq(ds1.P, 'W')},\quad Q = 3I^2X = ${tq(ds1.Q, 'var')},\quad S = 3U_{Str}I = ${tq(ds1.S, 'VA')} \]
      \[ P = \sqrt3\,U_L I\cos\varphi = ${tq(ds1.Pl, 'W')}\;✓ \]` },
  ],
  result: S`\[ U_{Str} = ${tq(ds1.Us, 'V')},\; I = ${tq(ds1.Iabs, 'A')}\;(\varphi_I = -${ang(ds1.phi)}),\; I_N = 0,\; P = ${tq(ds1.P, 'W')},\; Q = ${tq(ds1.Q, 'var')},\; S = ${tq(ds1.S, 'VA')} \]`,
};

// ---------------------------------------------------------------- DS2 unsymmetrische Sternlast ohne N (Millman)
const ds2 = (() => {
  const UL = 400, Z = [C(10), C(20), C(20)];
  const U = phaseVoltages(UL);
  const UNN = starPointVoltage(U, Z);
  const Ust = U.map((u) => csub(u, UNN));
  const I = Ust.map((u, i) => cdiv(u, Z[i]));
  const P = I.reduce((s, x, i) => s + cabs(x) ** 2 * Z[i].re, 0);
  const PN = U.reduce((s, u, i) => s + cabs(u) ** 2 / Z[i].re, 0);
  const sumI = cadd(cadd(I[0], I[1]), I[2]);
  return { UL, Z, U, UNN, Ust, I, P, PN, sumI, Ysum: 1 / 10 + 1 / 20 + 1 / 20 };
})();
const kI2 = 6;
const ds2Plane = (hl) => planeFig({
  R: 300, W: 460, H: 420, cx: 200,
  items: [
    { id: 'U1', z: ds2.U[0], label: 'U₁ₙ', dy: 16 }, { id: 'U2', z: ds2.U[1], label: 'U₂ₙ', dx: -36 }, { id: 'U3', z: ds2.U[2], label: 'U₃ₙ', dx: -36 },
    { id: 'UNN', z: ds2.UNN, cls: 'c', label: "U_N'N", dy: -10 },
    { id: 'V1', z: ds2.U[0], from: ds2.UNN, cls: 'b', label: "U₁N'", dx: -40, dy: -10 },
    { id: 'V2', z: ds2.U[1], from: ds2.UNN, cls: 'b', label: "U₂N'", dx: 8, dy: 4 },
    { id: 'V3', z: ds2.U[2], from: ds2.UNN, cls: 'b', label: "U₃N'", dx: 8, dy: 10 },
    { id: 'I1', z: cscale(ds2.I[0], kI2), cls: 'a', label: 'I₁', dy: 18 }, { id: 'I2', z: cscale(ds2.I[1], kI2), cls: 'a', label: 'I₂', dx: -18 }, { id: 'I3', z: cscale(ds2.I[2], kI2), cls: 'a', label: 'I₃', dx: -18 },
  ] }, hl);
const DS2 = {
  id: 'ds2', topic: 'dreh', title: 'Unsymmetrische Sternlast ohne N: Sternpunktverschiebung', src: 'Kapitel 4, Übung Aufgabe 4 (Millman-Formel)',
  task: S`<p>Netz $U_L = ${tq(ds2.UL, 'V')}$, Sternlast <b>ohne</b> Neutralleiter: $\underline Z_1 = ${tn(ds2.Z[0].re)}\,\Omega$, $\underline Z_2 = \underline Z_3 = ${tn(ds2.Z[1].re)}\,\Omega$ (ohmsch).</p>
  <p>(a) Berechnen Sie die Sternpunktspannung $\underline U_{N'N}$. (b) Bestimmen Sie die Strangspannungen und Ströme. (c) Vergleichen Sie die Leistung mit dem Fall mit Neutralleiter.</p>`,
  fig: (hl) => `<div class="figrow"><figure class="xfig">${starDraw(hl, {})}</figure>${ds2Plane(hl)}</div><p class="figcap mut">Zeigerbild: Ströme im Maßstab 1 A ≙ ${kI2} V.</p>`,
  steps: [
    { h: 'Ohne N: Knotenregel statt fester Strangspannung', hl: { els: ['I1', 'I2', 'I3'], show: ['U1', 'U2', 'U3'] },
      why: 'Ohne Neutralleiter gibt es keinen Rückleiter. Die drei Ströme müssen sich am Sternpunkt N\' selbst zu null ergänzen. Bei ungleichen Strängen geht das nur, wenn N\' ein anderes Potential als N annimmt.',
      work: S`\[ \underline I_1 + \underline I_2 + \underline I_3 = 0,\qquad \underline I_k = \frac{\underline U_{kN} - \underline U_{N'N}}{\underline Z_k} \]` },
    { h: 'Millman-Formel', hl: { els: ['Z1', 'Z2', 'Z3'], show: ['U1', 'U2', 'U3'] },
      why: 'Einsetzen und nach U_N\'N auflösen ergibt das gewichtete Mittel der Strangspannungen, Gewichte sind die Leitwerte.',
      work: S`\[ \underline U_{N'N} = \frac{\underline U_{1N}\underline Y_1 + \underline U_{2N}\underline Y_2 + \underline U_{3N}\underline Y_3}{\underline Y_1 + \underline Y_2 + \underline Y_3},\qquad \underline Y_k = \frac1{\underline Z_k} \]` },
    { h: 'Zahlen einsetzen: Trick U₂ + U₃ = −U₁', hl: { show: ['U1', 'U2', 'U3', 'UNN'], on: ['UNN'] },
      why: 'Weil Z₂ = Z₃, darf man U₂ₙ + U₃ₙ zusammenfassen. Die Summe der drei Strangzeiger ist null, also U₂ₙ + U₃ₙ = −U₁ₙ. Das spart die komplexe Rechnung.',
      work: S`\[ \underline U_{N'N} = \frac{\underline U_{1N}/10 + (\underline U_{2N}+\underline U_{3N})/20}{1/10 + 2/20}\,=\, \frac{\underline U_{1N}(1/10 - 1/20)}{${tn(ds2.Ysum)}} = \frac{\underline U_{1N}}{4} = ${ptex(ds2.UNN, 'V')} \]` },
    { h: 'Strangspannungen ab N\'', hl: { show: ['U1', 'U2', 'U3', 'UNN', 'V1', 'V2', 'V3'], on: ['V1', 'V2', 'V3'] },
      why: 'An jedem Strang liegt die Spannung vom verschobenen Sternpunkt N\' zum Außenleiter. Im Bild sind das die blauen Zeiger ab der Spitze von U_N\'N. Der kleine Widerstand bekommt weniger, die großen mehr Spannung.',
      work: S`\[ \underline U_{1N'} = ${ptex(ds2.Ust[0], 'V')},\quad \underline U_{2N'} = ${ptex(ds2.Ust[1], 'V')},\quad \underline U_{3N'} = ${ptex(ds2.Ust[2], 'V')} \]` },
    { h: 'Ströme', hl: { els: ['I1', 'I2', 'I3'], show: ['V1', 'V2', 'V3', 'UNN', 'I1', 'I2', 'I3'], on: ['I1', 'I2', 'I3'] },
      why: 'Ohmsche Stränge: Strom in Phase mit seiner Strangspannung.',
      work: S`\[ \underline I_1 = ${ptex(ds2.I[0], 'A')},\quad \underline I_2 = ${ptex(ds2.I[1], 'A')},\quad \underline I_3 = ${ptex(ds2.I[2], 'A')} \]
      Probe: $\underline I_1 + \underline I_2 + \underline I_3 = ${tn(Math.abs(cabs(ds2.sumI)) < 1e-9 ? 0 : cabs(ds2.sumI))}$ ✓.` },
    { h: 'Leistung mit und ohne N', hl: { els: ['Z1', 'Z2', 'Z3'], show: ['U1', 'U2', 'U3', 'UNN', 'V1', 'V2', 'V3'] },
      why: 'Ohne N bekommen die Stränge andere Spannungen als 230 V. Deshalb ändert sich die Leistung, und Geräte können überlastet werden. Das ist die Gefahr beim PEN-Abriss.',
      work: S`\[ P = \sum I_k^2R_k = ${tq(ds2.P, 'W')}\qquad\text{(mit N: } \textstyle\sum U_{Str}^2/R_k = ${tq(ds2.PN, 'W')}) \]` },
  ],
  result: S`\[ \underline U_{N'N} = ${ptex(ds2.UNN, 'V')},\quad I_1 = ${tq(cabs(ds2.I[0]), 'A')},\; I_2 = I_3 = ${tq(cabs(ds2.I[1]), 'A')},\quad P = ${tq(ds2.P, 'W')} \]`,
};

// ---------------------------------------------------------------- DS3 Strang L3 unterbrochen
const ds3 = (() => {
  const UL = 400, Z = C(40, 30);
  const U = phaseVoltages(UL);
  const Us = UL / Math.sqrt(3), I0 = Us / cabs(Z);
  const P0 = 3 * I0 ** 2 * Z.re;
  const U12 = csub(U[0], U[1]);
  const I1 = cdiv(U12, cscale(Z, 2));
  const P1 = 2 * cabs(I1) ** 2 * Z.re;
  const UNN = cscale(cadd(U[0], U[1]), 0.5);
  const Ubreak = csub(U[2], UNN);
  return { UL, Z, U, Us, I0, P0, U12, I1, P1, UNN, Ubreak, phi: deg(carg(Z)), Zabs: cabs(Z) };
})();
const ds3Plane = (hl) => planeFig({
  R: 420, W: 460, H: 430,
  items: [
    { id: 'U1', z: ds3.U[0], label: 'U₁ₙ', dy: 16 }, { id: 'U2', z: ds3.U[1], label: 'U₂ₙ', dx: -36 }, { id: 'U3', z: ds3.U[2], label: 'U₃ₙ', dx: -36 },
    { id: 'U12', z: ds3.U[0], from: ds3.U[1], cls: 'd', label: 'U₁₂', dx: 6, dy: 30 },
    { id: 'UNN', z: ds3.UNN, cls: 'c', label: "N'", dx: -24, dy: 4 },
    { id: 'UB', z: ds3.U[2], from: ds3.UNN, cls: 'b', label: 'U an der Unterbrechung', dx: 8, dy: 30 },
    { id: 'I1', z: cscale(ds3.I1, 40), cls: 'a', label: 'I₁ (×40)', dy: 18 },
  ] }, hl);
const DS3 = {
  id: 'ds3', topic: 'dreh', title: 'Sternlast ohne N: ein Strang fällt aus', src: 'Kapitel 4, Klausur SS 2026 A5 (d)',
  task: S`<p>Symmetrische Sternlast ohne Neutralleiter an $U_L = ${tq(ds3.UL, 'V')}$, je Strang $\underline Z = (${tn(ds3.Z.re)} + j\,${tn(ds3.Z.im)})\,\Omega$. Dann löst die Sicherung in L3 aus.</p>
  <p>(a) Strom und Wirkleistung vorher. (b) Strom in L1 und L2 nachher. (c) Wo liegt der Sternpunkt N' jetzt, und welche Spannung liegt an der offenen Stelle? (d) Wie ändert sich die Leistung?</p>`,
  fig: (hl) => `<div class="figrow"><figure class="xfig">${starDraw(hl, { open3: hl.open3, noteN: 'kein Neutralleiter' })}</figure>${ds3Plane(hl)}</div>`,
  steps: [
    { h: 'Vorher: symmetrisch, N\' = N', hl: { show: ['U1', 'U2', 'U3'], els: ['Z1', 'Z2', 'Z3'] },
      why: 'Bei gleichen Strängen ist die Sternpunktspannung null, auch ohne N. Jeder Strang liegt an 230,9 V.',
      work: S`\[ I = \frac{U_L/\sqrt3}{|\underline Z|} = \frac{${tn(ds3.Us)}\,\text{V}}{${tn(ds3.Zabs)}\,\Omega} = ${tq(ds3.I0, 'A')},\qquad P = 3I^2R = ${tq(ds3.P0, 'W')} \]` },
    { h: 'L3 offen: zwei Stränge in Reihe', hl: { open3: true, els: ['Z1', 'Z2'], show: ['U1', 'U2', 'U12'], on: ['U12'] },
      why: 'Ohne Strom in L3 ist Z₃ wirkungslos. Z₁ und Z₂ hängen in Reihe zwischen L1 und L2, also an der Leiterspannung U₁₂.',
      work: S`\[ \underline I_3 = 0,\qquad \underline I_1 = -\underline I_2 = \frac{\underline U_{12}}{2\underline Z},\qquad \underline U_{12} = ${ptex(ds3.U12, 'V')} \]` },
    { h: 'Strom berechnen', hl: { open3: true, els: ['I1', 'I2'], show: ['U12', 'I1'], on: ['I1'] },
      why: 'Betrag: 400 V durch 2·50 Ω. Phase: Winkel von U₁₂ minus Winkel von Z.',
      work: S`\[ \underline I_1 = \frac{${ptex(ds3.U12, 'V')}}{2\cdot ${tn(ds3.Zabs)}\,\Omega\,\angle ${ang(ds3.phi)}} = ${ptex(ds3.I1, 'A')} \]` },
    { h: 'Sternpunkt wandert in die Mitte von U₁₂', hl: { open3: true, show: ['U1', 'U2', 'U3', 'U12', 'UNN'], on: ['UNN'] },
      why: 'Gleiche Impedanzen teilen U₁₂ genau in der Mitte. N\' liegt also auf halbem Weg zwischen den Spitzen von U₁ₙ und U₂ₙ.',
      work: S`\[ \underline U_{N'N} = \frac{\underline U_{1N} + \underline U_{2N}}{2} = -\frac{\underline U_{3N}}{2} = ${ptex(ds3.UNN, 'V')} \]` },
    { h: 'Spannung an der Unterbrechung', hl: { open3: true, show: ['U1', 'U2', 'U3', 'UNN', 'UB'], on: ['UB'] },
      why: 'Zwischen L3 und dem verschobenen Sternpunkt liegt jetzt das Anderthalbfache der Strangspannung. Das ist die Spannung über der ausgelösten Sicherung.',
      work: S`\[ \underline U_{3N} - \underline U_{N'N} = \tfrac32\,\underline U_{3N},\qquad |\cdot| = 1{,}5\cdot${tn(ds3.Us)}\,\text{V} = ${tq(cabs(ds3.Ubreak), 'V')} \]` },
    { h: 'Leistung halbiert sich', hl: { open3: true, els: ['Z1', 'Z2'], show: ['U12', 'I1'] },
      why: 'Jeder verbliebene Strang bekommt nur noch U_L/2 = 200 V statt 230,9 V, und es sind nur zwei Stränge: (200/230,9)²·2/3 = 1/2.',
      work: S`\[ P' = 2\,|\underline I_1|^2R = 2\cdot(${tn(cabs(ds3.I1))}\,\text{A})^2\cdot${tn(ds3.Z.re)}\,\Omega = ${tq(ds3.P1, 'W')} = \tfrac12 P \]` },
  ],
  result: S`\[ \text{vorher } I = ${tq(ds3.I0, 'A')},\; P = ${tq(ds3.P0, 'W')};\quad \text{nachher } \underline I_1 = -\underline I_2 = ${ptex(ds3.I1, 'A')},\; P' = ${tq(ds3.P1, 'W')} \]`,
};

export const EX_DREH = [DS1, DS2, DS3];
export const DREH_DATA = { ds1, ds2, ds3 };
