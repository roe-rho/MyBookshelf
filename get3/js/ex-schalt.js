// Durchgerechnete Beispiele: Schaltvorgänge mit Laplace (Vorlesung Teil 3).
// Bildbereich-Ersatzschaltungen nach Folien 56–58: C → 1/(sC) in Reihe mit u_C(−0)/s, L → sL in Reihe mit L·i_L(−0).
import { S, tn, tq } from './tex.js';
import { C } from './core.js';
import { W, dot, term, res, cap, ind, src, zbox, uArrow, iArrow, lab, txt, svg, switch2, hsub } from './schem.js';
import { plot } from './plot.js';
import { planeFig, part, loop } from './figs.js';

const pts = (fn, a, b, n = 600) => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return [t, fn(t)]; });
// einfacher Schalter: Kontakte bei x1 und x2 auf Höhe y, geschlossen oder geöffnet
const sw1 = (x1, y, x2, closed) => `<g class="el sw"><circle class="ct" cx="${x1}" cy="${y}" r="2.6"/><circle class="ct" cx="${x2}" cy="${y}" r="2.6"/>` +
  `<line class="blade" x1="${x1}" y1="${y}" x2="${closed ? x2 - 2 : x2 - 6}" y2="${closed ? y : y - 16}"/></g>`;
const timeFig = (o) => `<figure class="xfig">${o.legend ? `<div class="legend">${o.legend.map(([l, c]) => `<span class="lg ${c}">${hsub(l)}</span>`).join('')}</div>` : ''}${plot(o).svg}</figure>`;

// ---------------------------------------------------------------- SL1 Umschalten zwischen zwei Quellen, Anfangswert-Quelle
const sl1 = (() => {
  const U1 = 4, U2 = 12, R1 = 1e3, R2 = 3e3, Cc = 1e-6;
  const Rp = (R1 * R2) / (R1 + R2), tau = Rp * Cc;
  const u0 = (U1 * R2) / (R1 + R2), uinf = (U2 * R2) / (R1 + R2);
  const u = (t) => (t < 0 ? u0 : uinf - (uinf - u0) * Math.exp(-t / tau));
  const i10 = (U2 - u0) / R1; // Strom durch R1 direkt nach dem Umschalten
  return { U1, U2, R1, R2, Cc, Rp, tau, u0, uinf, u, i10, uTau: u(tau), tHalf: tau * Math.log(2) };
})();

function sl1Circ(hl) {
  const bild = hl.bild;
  const cpart = bild
    ? zbox(320, 40, 320, 112, 'C') + src(320, 118, 190, 'dc', 'q') + W([320, 112], [320, 118]) + txt(296, 80, '1/(sC)', { anchor: 'end', cls: 'blk' }) + txt(296, 158, 'u_C0/s', { anchor: 'end', cls: 'blk' })
    : cap(320, 40, 320, 190, 'C') + lab(302, 120, 'C', '', { anchor: 'end' });
  return svg(440, 215,
    part(hl, 'U1', src(30, 80, 190, 'dc', 'U1') + lab(8, 140, 'U', '1', { anchor: 'end' })) + W([30, 80], [30, 25], [150, 25]) +
    part(hl, 'U2', src(100, 80, 190, 'dc', 'U2') + lab(78, 140, 'U', '2', { anchor: 'end' })) + W([100, 80], [100, 55], [150, 55]) +
    part(hl, 'S', switch2([186, 40], [[152, 25], [152, 55]], hl.pos2 ? 1 : 0, { ly: 18, lx: 186 })) +
    txt(146, 22, '1', { anchor: 'end', cls: 'pn2' }) + txt(146, 66, '2', { anchor: 'end', cls: 'pn2' }) +
    W([186, 40], [205, 40]) + part(hl, 'R1', res(205, 40, 275, 40, 'R1') + lab(240, 26, 'R', '1')) + W([275, 40], [320, 40]) +
    part(hl, 'C', cpart) + W([320, 40], [400, 40]) +
    part(hl, 'R2', res(400, 40, 400, 190, 'R2') + lab(420, 120, 'R', '2', { anchor: 'start' })) +
    W([30, 190], [400, 190]) + dot(320, 40) + dot(320, 190) + dot(100, 190) +
    part(hl, 'uC', uArrow(360, 60, 360, 170, 'u', 'C')) +
    (hl.node ? `<circle class="node" cx="320" cy="40" r="11"/>` : ''));
}
function sl1Plot(hl) {
  const p = sl1, t1 = 5 * p.tau;
  const marks = { hlines: [], vlines: [], dots: [], lines: [] };
  if (hl.v0) marks.dots.push({ t: 0, y: p.u0, label: 'u_C(+0)' });
  if (hl.vinf) marks.hlines.push({ y: p.uinf, label: 'u_C(∞)' });
  if (hl.tauM) { marks.vlines.push({ t: p.tau, label: 'τ' }); marks.dots.push({ t: p.tau, y: p.uTau, label: '63 %' }); marks.lines.push({ t0: 0, y0: p.u0, t1: p.tau, y1: p.uinf }); }
  if (hl.half) marks.dots.push({ t: p.tHalf, y: (p.u0 + p.uinf) / 2, label: 't₁/₂' });
  const series = hl.curve ? [{ k: 'u', cls: 'c1', pts: pts(p.u, -0.6 * p.tau, t1) }] : [{ k: 'u', cls: 'c1', pts: pts(p.u, -0.6 * p.tau, -1e-12, 4) }];
  return timeFig({ W: 640, H: 200, t0: -0.6 * p.tau, t1, series, marks, unit: 'V', ylo: 0, yhi: 10, legend: [['u_C(t)', 'c1']] });
}

const SL1 = {
  id: 'sl1', topic: 'schalt', title: 'Umschalten zwischen zwei Quellen: Anfangswert im Bildbereich', src: 'Teil 3, Folien 36–64 (Bauteile im Bildbereich: 56–58)',
  task: S`<p>Der Schalter steht lange in Stellung 1 und wird bei $t = 0$ auf Stellung 2 umgelegt. $U_1 = ${tq(sl1.U1, 'V')}$, $U_2 = ${tq(sl1.U2, 'V')}$, $R_1 = ${tq(sl1.R1, 'Ω')}$, $R_2 = ${tq(sl1.R2, 'Ω')}$, $C = ${tq(sl1.Cc, 'F')}$.</p>
  <p>(a) Bestimmen Sie $u_C(-0)$. (b) Stellen Sie $U_C(s)$ mit der Bildbereich-Ersatzschaltung auf. (c) Berechnen Sie $u_C(t)$ für $t \ge 0$ und prüfen Sie Anfangs- und Endwert.</p>`,
  fig: (hl) => `<figure class="xfig">${sl1Circ(hl)}</figure>${sl1Plot(hl)}`,
  steps: [
    { h: 'Zustand vor dem Schalten (t = −0)', hl: { els: ['U1', 'R1', 'R2'], dimOthers: true },
      why: 'Lange in Stellung 1 heißt: eingeschwungen, nichts ändert sich mehr. Dann fließt kein Strom in den Kondensator, er wirkt wie eine Unterbrechung. Übrig bleibt ein Spannungsteiler.',
      work: S`\[ u_C(-0) = U_1\,\frac{R_2}{R_1 + R_2} = ${tn(sl1.U1)}\,\text{V}\cdot\frac{${tq(sl1.R2, 'Ω')}}{${tq(sl1.R1 + sl1.R2, 'Ω')}} = ${tq(sl1.u0, 'V')} \]` },
    { h: 'Stetigkeit: u_C springt nicht', hl: { pos2: true, els: ['C', 'uC'], v0: true },
      why: 'Die Energie ½·C·u_C² kann sich nicht sprunghaft ändern. Deshalb startet u_C nach dem Umschalten genau bei dem Wert von vorher.',
      work: S`\[ u_C(+0) = u_C(-0) = ${tq(sl1.u0, 'V')} \]
      Der Strom durch $R_1$ springt dagegen sofort auf $(U_2 - u_C)/R_1 = ${tq(sl1.i10, 'A')}$.` },
    { h: 'Bildbereich-Ersatzschaltung', hl: { pos2: true, bild: true, els: ['C'], v0: true },
      why: 'Im Bildbereich wird der geladene Kondensator zu einer Impedanz 1/(sC) in Reihe mit einer Sprungquelle u_C(−0)/s (Folie 57). So steckt der Anfangswert in der Schaltung, und man rechnet wie mit Widerständen.',
      work: S`\[ \underline Z_C = \frac{1}{sC},\qquad \text{Anfangswert-Quelle } \frac{u_C(-0)}{s} = \frac{${tn(sl1.u0)}\,\text{V}}{s},\qquad \text{Quelle } \frac{U_2}{s} \]` },
    { h: 'Knotengleichung am oberen Knoten', hl: { pos2: true, bild: true, node: true, els: ['R1', 'R2', 'C'], v0: true },
      why: 'Ein Knoten, eine Unbekannte U_C(s): Was über R₁ hineinfließt, fließt über R₂ und den Kondensatorzweig hinaus. Der Kondensatorzweig liefert sC·(U_C − u_C0/s).',
      work: S`\[ \frac{U_2/s - U_C}{R_1} = \frac{U_C}{R_2} + sC\Big(U_C - \frac{u_C(-0)}{s}\Big) \]
      \[ U_C(s)\Big(\frac1{R_1} + \frac1{R_2} + sC\Big) = \frac{U_2}{sR_1} + C\,u_C(-0) \]` },
    { h: 'Auf Tabellenform bringen', hl: { pos2: true, bild: true, els: ['R1', 'R2'], v0: true, vinf: true },
      why: 'Die Korrespondenztabelle kennt 1/(s(Ts+1)) und T/(Ts+1). Mit R₁∥R₂ multiplizieren erzeugt genau diese Form, und die Zeitkonstante steht sofort da.',
      work: S`Mit $R_p = R_1\parallel R_2 = ${tq(sl1.Rp, 'Ω')}$ und $\tau = R_pC = ${tq(sl1.tau, 's')}$:
      \[ U_C(s) = \underbrace{U_2\frac{R_2}{R_1+R_2}}_{u_C(\infty) = ${tn(sl1.uinf)}\,\text{V}}\cdot\frac{1}{s(\tau s + 1)} + u_C(-0)\cdot\frac{\tau}{\tau s + 1} \]` },
    { h: 'Rücktransformation', hl: { pos2: true, curve: true, v0: true, vinf: true },
      why: 'Jeder Summand hat eine Zeile in der Tabelle: 1/(s(Ts+1)) ∘—• 1 − e^{−t/T} und T/(Ts+1) ∘—• e^{−t/T}.',
      work: S`\[ u_C(t) = ${tn(sl1.uinf)}\,\text{V}\big(1 - e^{-t/\tau}\big) + ${tn(sl1.u0)}\,\text{V}\,e^{-t/\tau} = ${tn(sl1.uinf)}\,\text{V} - ${tn(sl1.uinf - sl1.u0)}\,\text{V}\,e^{-t/\tau} \]` },
    { h: 'Kontrolle mit den Grenzwertsätzen', hl: { pos2: true, curve: true, v0: true, vinf: true, tauM: true },
      why: 'Zwei Minuten Kontrolle sichern die Punkte: Der Anfangswert muss u_C(−0) sein, der Endwert der neue Spannungsteiler. Bei t = τ sind 63 % des Wegs geschafft.',
      work: S`\[ u_C(+0) = \lim_{s\to\infty} sU_C(s) = ${tq(sl1.u0, 'V')}\;✓,\qquad u_C(\infty) = \lim_{s\to 0} sU_C(s) = ${tq(sl1.uinf, 'V')}\;✓ \]
      $u_C(\tau) = ${tq(sl1.uTau, 'V')}$; die Tangente bei $t=0$ trifft den Endwert bei $t = \tau$.` },
    { h: 'Zusatzfrage: wann ist u_C = 6 V?', hl: { pos2: true, curve: true, half: true, vinf: true },
      why: 'Zeitpunkt aus der e-Funktion: nach t auflösen mit dem Logarithmus. 6 V ist die Mitte zwischen 3 V und 9 V, also halber Weg.',
      work: S`\[ 6 = 9 - 6\,e^{-t/\tau}\;\Rightarrow\; e^{-t/\tau} = \tfrac12\;\Rightarrow\; t = \tau\ln 2 = ${tq(sl1.tHalf, 's')} \]` },
  ],
  result: S`\[ u_C(-0) = ${tq(sl1.u0, 'V')},\quad \tau = ${tq(sl1.tau, 's')},\quad u_C(t) = ${tn(sl1.uinf)}\,\text{V} - ${tn(sl1.uinf - sl1.u0)}\,\text{V}\,e^{-t/\tau} \]`,
};

// ---------------------------------------------------------------- SL2 Spule mit Anfangsstrom: Widerstand zuschalten
const sl2 = (() => {
  const U0 = 24, R1 = 6, R2 = 18, L = 0.48;
  const i0 = U0 / R1, R = R1 + R2, iinf = U0 / R, tau = L / R;
  const i = (t) => (t < 0 ? i0 : iinf + (i0 - iinf) * Math.exp(-t / tau));
  const uL = (t) => (t < 0 ? 0 : -L * ((i0 - iinf) / tau) * Math.exp(-t / tau));
  return { U0, R1, R2, L, i0, R, iinf, tau, i, uL, uL0: uL(0), uS0: R2 * i0 };
})();
function sl2Circ(hl) {
  const bild = hl.bild;
  const lpart = bild
    ? zbox(340, 45, 340, 112, 'L') + src(340, 118, 185, 'dc', 'q') + W([340, 112], [340, 118]) + txt(362, 82, 'sL', { anchor: 'start', cls: 'blk' }) + txt(362, 156, 'L·i_L0', { anchor: 'start', cls: 'blk' })
    : ind(340, 45, 340, 185, 'L') + lab(362, 120, 'L', '', { anchor: 'start' });
  return svg(430, 210,
    part(hl, 'src', src(40, 45, 185, 'dc') + lab(16, 120, 'U', '0', { anchor: 'end' })) + W([40, 45], [70, 45]) +
    part(hl, 'R1', res(70, 45, 140, 45, 'R1') + lab(105, 31, 'R', '1')) + W([140, 45], [190, 45]) +
    part(hl, 'R2', res(190, 45, 260, 45, 'R2') + lab(225, 66, 'R', '2')) + W([260, 45], [340, 45]) +
    part(hl, 'S', W([170, 45], [170, 12], [205, 12]) + sw1(205, 12, 245, !hl.open) + W([245, 12], [280, 12], [280, 45]) + lab(195, 16, 'S', '', { anchor: 'end' })) +
    dot(170, 45) + dot(280, 45) +
    part(hl, 'L', lpart) + W([40, 185], [340, 185]) +
    part(hl, 'i', iArrow(310, 45, 'r', 'i', 'L')) +
    (hl.mesh ? loop([[60, 70], [320, 70], [320, 165], [60, 165], [60, 70]], '', 0, 0) + `<path class="lparr" d="M190,165 l-10,-5 v10 z"/>` : ''));
}
function sl2Plot(hl) {
  const p = sl2, t1 = 5 * p.tau, t0 = -0.6 * p.tau;
  const show = hl.curve;
  const iM = { hlines: [], dots: [], vlines: [] };
  if (hl.v0) iM.dots.push({ t: 0, y: p.i0, label: 'i_L(+0)' });
  if (hl.vinf) iM.hlines.push({ y: p.iinf, label: 'i_L(∞)' });
  if (hl.tauM) iM.vlines.push({ t: p.tau, label: 'τ' });
  const a = timeFig({ W: 640, H: 170, t0, t1, series: [{ k: 'i', cls: 'c1', pts: pts(p.i, t0, show ? t1 : -1e-12) }], marks: iM, unit: 'A', ylo: 0, yhi: 4.5, legend: [['i_L(t)', 'c1']] });
  if (!hl.uL) return a;
  const uM = { dots: [{ t: 0, y: p.uL0, label: 'u_L(+0)' }] };
  return a + timeFig({ W: 640, H: 150, t0, t1, series: [{ k: 'u', cls: 'c3', pts: [...pts(p.uL, t0, -1e-9, 2), [0, NaN], ...pts(p.uL, 0, t1)] }], marks: uM, unit: 'V', ylo: -80, yhi: 5, legend: [['u_L(t)', 'c3']] });
}
const SL2 = {
  id: 'sl2', topic: 'schalt', title: 'Spule mit Anfangsstrom: Widerstand wird zugeschaltet', src: 'Teil 3, Folien 30–35 (Grenzwertsätze) und 56–58',
  task: S`<p>Der Schalter S überbrückt $R_2$ und ist lange geschlossen. Bei $t = 0$ öffnet er. $U_0 = ${tq(sl2.U0, 'V')}$, $R_1 = ${tq(sl2.R1, 'Ω')}$, $R_2 = ${tq(sl2.R2, 'Ω')}$, $L = ${tq(sl2.L, 'H')}$.</p>
  <p>(a) Berechnen Sie $i_L(-0)$. (b) Stellen Sie $I_L(s)$ auf und prüfen Sie Anfangs- und Endwert mit den Grenzwertsätzen. (c) Geben Sie $i_L(t)$ und $u_L(t)$ an.</p>`,
  fig: (hl) => `<figure class="xfig">${sl2Circ(hl)}</figure>${sl2Plot(hl)}`,
  steps: [
    { h: 'Vor dem Schalten: Spule ist Kurzschluss', hl: { els: ['S', 'R1', 'L', 'src'], v0: true },
      why: 'Im eingeschwungenen Gleichstromzustand ändert sich i_L nicht, also ist u_L = L·di/dt = 0: Die Spule wirkt wie ein Draht. R₂ ist vom geschlossenen Schalter überbrückt.',
      work: S`\[ i_L(-0) = \frac{U_0}{R_1} = \frac{${tn(sl2.U0)}\,\text{V}}{${tn(sl2.R1)}\,\Omega} = ${tq(sl2.i0, 'A')} \]` },
    { h: 'Bildbereich: Spule mit Anfangswert-Quelle', hl: { open: true, bild: true, els: ['L'], v0: true },
      why: 'Die Spule hält ihren Strom fest. Im Bildbereich steht dafür sL in Reihe mit einer Quelle L·i_L(−0) (Folie 57; Richtung wie der Strom).',
      work: S`\[ \underline Z_L = sL,\qquad \text{Anfangswert-Quelle } L\,i_L(-0) = ${tn(sl2.L)}\,\text{H}\cdot${tn(sl2.i0)}\,\text{A} = ${tn(sl2.L * sl2.i0)}\,\text{Vs} \]` },
    { h: 'Maschengleichung', hl: { open: true, bild: true, mesh: true, els: ['R1', 'R2', 'L', 'src'], v0: true },
      why: 'Nach dem Öffnen gibt es nur noch eine Masche: Quelle, R₁, R₂, Spule. Eine Gleichung, eine Unbekannte I_L(s).',
      work: S`\[ \frac{U_0}{s} = (R_1 + R_2)\,I_L(s) + sL\,I_L(s) - L\,i_L(-0) \]
      \[ I_L(s) = \frac{U_0/s + L\,i_L(-0)}{R + sL},\qquad R = R_1 + R_2 = ${tq(sl2.R, 'Ω')} \]` },
    { h: 'Grenzwertsätze vor dem Rücktransformieren', hl: { open: true, bild: true, v0: true, vinf: true },
      why: 'Mit den Grenzwertsätzen (Folie 33) prüft man I_L(s), bevor man Zeit in die Rücktransformation steckt. Stimmen Anfangs- und Endwert, ist die Gleichung fast sicher richtig.',
      work: S`\[ i_L(+0) = \lim_{s\to\infty} s\,I_L(s) = \lim_{s\to\infty}\frac{U_0 + sL\,i_L(-0)}{R + sL} = i_L(-0) = ${tq(sl2.i0, 'A')}\;✓ \]
      \[ i_L(\infty) = \lim_{s\to 0} s\,I_L(s) = \frac{U_0}{R} = ${tq(sl2.iinf, 'A')}\;✓ \]` },
    { h: 'Tabellenform und Rücktransformation', hl: { open: true, curve: true, v0: true, vinf: true, tauM: true },
      why: 'Durch R teilen bringt den Nenner auf (τs+1) mit τ = L/R. Dann wieder zwei bekannte Zeilen der Tabelle.',
      work: S`\[ I_L(s) = \frac{U_0}{R}\cdot\frac{1}{s(\tau s+1)} + i_L(-0)\cdot\frac{\tau}{\tau s+1},\qquad \tau = \frac{L}{R} = ${tq(sl2.tau, 's')} \]
      \[ i_L(t) = ${tn(sl2.iinf)}\,\text{A} + ${tn(sl2.i0 - sl2.iinf)}\,\text{A}\,e^{-t/\tau} \]` },
    { h: 'Spannung an der Spule springt', hl: { open: true, curve: true, uL: true, v0: true, vinf: true, els: ['L'] },
      why: 'Der Strom ist stetig, seine Ableitung nicht. u_L = L·di/dt springt deshalb bei t = 0 von 0 auf einen negativen Wert: Die Spule bremst die Stromänderung.',
      work: S`\[ u_L(t) = L\frac{di_L}{dt} = -L\,\frac{${tn(sl2.i0 - sl2.iinf)}\,\text{A}}{\tau}\,e^{-t/\tau} = ${tn(sl2.uL0)}\,\text{V}\cdot e^{-t/\tau} \]
      Kontrolle über die Masche bei $t = +0$: $u_L = U_0 - R\,i_L(+0) = ${tn(sl2.U0)} - ${tn(sl2.R)}\cdot${tn(sl2.i0)} = ${tq(sl2.uL0, 'V')}$ ✓.` },
    { h: 'Spannung am geöffneten Schalter', hl: { open: true, curve: true, uL: true, els: ['S', 'R2'] },
      why: 'Am offenen Schalter liegt die Spannung über R₂. Weil der Spulenstrom im ersten Moment noch voll fließt, ist sie viel größer als im Endzustand. Das ist der Grund für Funken an Schaltern mit induktiver Last.',
      work: S`\[ u_S(+0) = R_2\,i_L(+0) = ${tn(sl2.R2)}\,\Omega\cdot${tn(sl2.i0)}\,\text{A} = ${tq(sl2.uS0, 'V')}\quad(\text{Endwert } ${tq(sl2.R2 * sl2.iinf, 'V')}) \]` },
  ],
  result: S`\[ i_L(-0) = ${tq(sl2.i0, 'A')},\quad \tau = ${tq(sl2.tau, 's')},\quad i_L(t) = ${tn(sl2.iinf)}\,\text{A} + ${tn(sl2.i0 - sl2.iinf)}\,\text{A}\,e^{-t/\tau},\quad u_L(t) = ${tn(sl2.uL0)}\,\text{V}\,e^{-t/\tau} \]`,
};

// ---------------------------------------------------------------- SL3 Reihenschwingkreis aperiodisch (zwei reelle Pole)
const sl3 = (() => {
  const U0 = 10, R = 250, L = 10e-3, Cc = 1e-6;
  const w0 = 1 / Math.sqrt(L * Cc), D = (R / 2) * Math.sqrt(Cc / L);
  const r = Math.sqrt(D * D - 1);
  const s1 = -w0 * (D - r), s2 = -w0 * (D + r);
  const T1 = -1 / s1, T2 = -1 / s2;
  const u = (t) => (t < 0 ? 0 : U0 * (1 - (T1 * Math.exp(-t / T1) - T2 * Math.exp(-t / T2)) / (T1 - T2)));
  const i = (t) => (t < 0 ? 0 : ((Cc * U0) / (T1 - T2)) * (Math.exp(-t / T1) - Math.exp(-t / T2)));
  const tmax = ((T1 * T2) / (T1 - T2)) * Math.log(T1 / T2);
  // Vergleich: R = 40 Ω → Schwingfall
  const Rb = 40, Db = (Rb / 2) * Math.sqrt(Cc / L), wd = w0 * Math.sqrt(1 - Db * Db);
  const ub = (t) => (t < 0 ? 0 : U0 * (1 - Math.exp(-Db * w0 * t) * (Math.cos(wd * t) + (Db / Math.sqrt(1 - Db * Db)) * Math.sin(wd * t))));
  const ubMax = U0 * (1 + Math.exp((-Math.PI * Db) / Math.sqrt(1 - Db * Db)));
  return { U0, R, L, Cc, w0, D, s1, s2, T1, T2, u, i, tmax, imax: i(tmax), Rb, Db, wd, ub, ubMax, sb: C(-Db * w0, wd) };
})();
function sl3Circ(hl) {
  const b = hl.bild;
  return svg(400, 200,
    part(hl, 'src', src(40, 45, 170, 'dc') + lab(16, 112, 'U', '0', { anchor: 'end' })) + W([40, 45], [62, 45]) +
    part(hl, 'S', sw1(62, 45, 98, true)) + W([98, 45], [110, 45]) +
    part(hl, 'R', res(110, 45, 180, 45, 'R') + (b ? txt(145, 30, 'R', { cls: 'blk' }) : lab(145, 31, 'R'))) + W([180, 45], [210, 45]) +
    part(hl, 'L', ind(210, 45, 280, 45, 'L') + (b ? txt(245, 30, 'sL', { cls: 'blk' }) : lab(245, 31, 'L'))) + W([280, 45], [320, 45]) +
    part(hl, 'C', cap(320, 45, 320, 170, 'C') + (b ? txt(298, 112, '1/(sC)', { anchor: 'end', cls: 'blk' }) : lab(302, 112, 'C', '', { anchor: 'end' }))) +
    W([40, 170], [320, 170]) + W([320, 45], [370, 45]) + term(370, 45) + W([320, 170], [370, 170]) + term(370, 170) +
    part(hl, 'uC', uArrow(370, 62, 370, 153, 'u', 'C')) + part(hl, 'i', iArrow(195, 45, 'r', 'i', '')));
}
function sl3Plot(hl) {
  const p = sl3, t0 = -0.1e-3, t1 = 1.2e-3;
  const series = [];
  if (hl.cmp) series.push({ k: 'b', cls: 'c3', pts: pts(p.ub, t0, t1, 900) });
  series.push({ k: 'u', cls: 'c1', pts: pts(p.u, t0, hl.curve ? t1 : -1e-12, 600) });
  const marks = { hlines: [{ y: p.U0, label: 'U₀' }], dots: [], lines: [], vlines: [] };
  if (hl.tang) marks.lines.push({ t0: 0, y0: 0, t1: 0.25e-3, y1: 0, cls: 'tang' });
  if (hl.Tm) marks.vlines.push({ t: p.T1, label: 'T₁' }, { t: p.T2, label: 'T₂' });
  const leg = [['u_C(t), R = 250 Ω', 'c1']];
  if (hl.cmp) leg.push(['R = 40 Ω (Schwingfall)', 'c3']);
  return timeFig({ W: 640, H: 200, t0, t1, series, marks, unit: 'V', ylo: 0, yhi: hl.cmp ? 16 : 11, legend: leg });
}
const sl3Plane = (hl) => planeFig({
  R: 22000, W: 640, H: 230, cx: 610, cy: 115, sx: 560 / 22000, sy: 95 / 10500, reLabel: 'σ', imLabel: 'jω',
  items: [
    { id: 'p1', z: C(sl3.s1), kind: 'pole', label: `s₁ = ${Math.round(sl3.s1)} 1/s`, dy: -12, anchor: 'middle' },
    { id: 'p2', z: C(sl3.s2), kind: 'pole', label: `s₂ = ${Math.round(sl3.s2)} 1/s`, dy: -12, anchor: 'middle' },
    { id: 'b1', z: sl3.sb, kind: 'pole', cls: 'c', label: 'R = 40 Ω', dy: -10, anchor: 'middle' },
    { id: 'b2', z: C(sl3.sb.re, -sl3.sb.im), kind: 'pole', cls: 'c', label: '', dy: 0 },
  ] }, hl);
const SL3 = {
  id: 'sl3', topic: 'schalt', title: 'Reihenschwingkreis: zwei reelle Pole, kein Überschwingen', src: 'Teil 3, Folien 143–169 (Systeme mit 2 Energiespeichern)',
  task: S`<p>Eine Gleichspannung $U_0 = ${tq(sl3.U0, 'V')}$ wird bei $t = 0$ auf die Reihenschaltung $R = ${tq(sl3.R, 'Ω')}$, $L = ${tq(sl3.L, 'H')}$, $C = ${tq(sl3.Cc, 'F')}$ geschaltet. Der Kondensator ist entladen.</p>
  <p>(a) Bestimmen Sie $U_C(s)$, $\omega_0$ und $D$. (b) Berechnen Sie $u_C(t)$. (c) Wie ändert sich der Verlauf bei $R = ${tq(sl3.Rb, 'Ω')}$?</p>`,
  fig: (hl) => (hl.view === 'plane' ? `<figure class="xfig">${sl3Circ(hl)}</figure>${sl3Plane(hl)}` : `<figure class="xfig">${sl3Circ(hl)}</figure>${sl3Plot(hl)}`),
  steps: [
    { h: 'Anfangswerte', hl: { els: ['C', 'L'] },
      why: 'Zwei Speicher, also zwei Anfangswerte. Beide sind null: C entladen, durch L floss vorher kein Strom. Damit gibt es keine Anfangswert-Quellen im Bildbereich.',
      work: S`$u_C(-0) = 0$, $\;i_L(-0) = 0$. Beide Größen sind stetig, also auch $u_C(+0) = 0$ und $i(+0) = 0$.` },
    { h: 'Impedanzen im Bildbereich', hl: { bild: true, els: ['R', 'L', 'C'] },
      why: 'Im Bildbereich ist jedes Bauteil eine Impedanz in s. Die Reihenschaltung ist dann ein einfacher Spannungsteiler wie in der Gleichstromtechnik.',
      work: S`\[ R,\qquad sL,\qquad \frac{1}{sC} \]` },
    { h: 'Spannungsteiler für U_C(s)', hl: { bild: true, els: ['C', 'uC'] },
      why: 'Spannungsteiler: Anteil von 1/(sC) an der Gesamtimpedanz. Mit sC erweitern ergibt den Standardnenner der Vorlesung.',
      work: S`\[ U_C(s) = \frac{U_0}{s}\cdot\frac{\frac1{sC}}{R + sL + \frac1{sC}} = \frac{U_0}{s}\cdot\frac{1}{LC\,s^2 + RC\,s + 1} \]
      $LC = ${tn(sl3.L * sl3.Cc)}\,\text{s}^2$, $RC = ${tq(sl3.R * sl3.Cc, 's')}$.` },
    { h: 'Kenngrößen ω₀ und D', hl: { view: 'plane', show: ['p1', 'p2'] },
      why: 'Koeffizientenvergleich mit 1/ω₀²·s² + 2D/ω₀·s + 1 sagt sofort, welcher Fall vorliegt. D > 1 heißt: kein Schwingen, zwei reelle Pole.',
      work: S`\[ \omega_0 = \frac1{\sqrt{LC}} = ${tn(sl3.w0)}\,\text{s}^{-1},\qquad D = \frac R2\sqrt{\frac CL} = ${tn(sl3.D)} > 1 \]` },
    { h: 'Pole und Zeitkonstanten', hl: { view: 'plane', show: ['p1', 'p2'], on: ['p1', 'p2'] },
      why: 'Die Nullstellen des Nenners sind die Pole. Ihr Kehrwert (negativ) ergibt die zwei Zeitkonstanten, mit denen die Tabelle arbeitet.',
      work: S`\[ s_{1,2} = -\omega_0\big(D \mp \sqrt{D^2-1}\big) = ${tn(sl3.s1)}\,\text{s}^{-1},\; ${tn(sl3.s2)}\,\text{s}^{-1} \]
      \[ T_1 = -\frac1{s_1} = ${tq(sl3.T1, 's')},\qquad T_2 = -\frac1{s_2} = ${tq(sl3.T2, 's')} \]
      Kontrolle: $T_1T_2 = LC$, $T_1 + T_2 = RC$ ✓.` },
    { h: 'Korrespondenz aus der Tabelle', hl: { Tm: true, curve: true },
      why: 'Der Nenner faktorisiert zu (T₁s+1)(T₂s+1). Genau diese Zeile steht in der Formelsammlung: 1/(s(T₁s+1)(T₂s+1)).',
      work: S`\[ U_C(s) = \frac{U_0}{s\,(T_1s+1)(T_2s+1)}\;\bullet\!\!-\!\!\circ\; u_C(t) = U_0\Big[1 - \frac{T_1e^{-t/T_1} - T_2e^{-t/T_2}}{T_1 - T_2}\Big] \]` },
    { h: 'Kontrolle: Anfang, Steigung, Ende', hl: { curve: true, tang: true, els: ['i'] },
      why: 'u_C(0) = 0 und die Anfangssteigung ist i(0)/C = 0: Die Kurve startet waagerecht (S-Form). Für t → ∞ liegt die volle Quellenspannung an C.',
      work: S`\[ u_C(0) = U_0\Big[1 - \frac{T_1 - T_2}{T_1 - T_2}\Big] = 0\;✓,\qquad \dot u_C(0) = \frac{i(0)}{C} = 0\;✓,\qquad u_C(\infty) = U_0\;✓ \]
      Größter Strom bei $t^* = \frac{T_1T_2}{T_1-T_2}\ln\frac{T_1}{T_2} = ${tq(sl3.tmax, 's')}$: $i_{max} = ${tq(sl3.imax, 'A')}$.` },
    { h: 'Vergleich: R = 40 Ω schwingt', hl: { curve: true, cmp: true },
      why: 'Mit kleinerem R wird D < 1: Die Pole werden konjugiert komplex, u_C schwingt über U₀ hinaus. Das zeigt, warum man D immer zuerst ausrechnet.',
      work: S`$D = ${tn(sl3.Db)}$, $\omega_D = \omega_0\sqrt{1-D^2} = ${tn(sl3.wd)}\,\text{s}^{-1}$. Maximum: $U_0\big(1 + e^{-\pi D/\sqrt{1-D^2}}\big) = ${tq(sl3.ubMax, 'V')}$.` },
    { h: 'Pole beider Fälle', hl: { view: 'plane', on: ['b1', 'b2'] },
      why: 'Im Pol-Plan sieht man den Unterschied sofort: reelle Pole → Kriechfall, Pole mit Imaginärteil → Schwingung mit ω_D.',
      work: S`$R = 40\,\Omega$: $s_{1,2} = ${tn(sl3.sb.re)} \pm j\,${tn(sl3.sb.im)}\,\text{s}^{-1}$.` },
  ],
  result: S`\[ \omega_0 = ${tn(sl3.w0)}\,\text{s}^{-1},\; D = ${tn(sl3.D)},\; T_1 = ${tq(sl3.T1, 's')},\; T_2 = ${tq(sl3.T2, 's')},\quad u_C(t) = U_0\Big[1 - \tfrac{T_1e^{-t/T_1} - T_2e^{-t/T_2}}{T_1 - T_2}\Big] \]`,
};

export const EX_SCHALT = [SL1, SL2, SL3];
export const SCHALT_EX_DATA = { sl1, sl2, sl3 };
