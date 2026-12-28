// Durchgerechnete Beispiele: Leitungstheorie (Kapitel 6; Klausur A7). Notation wie die Formelsammlung:
// U(z) = U₀⁺e^{−γz} + U₀⁻e^{+γz}, verlustlos γ = jβ, Reflexionsfaktor r = (Z₂ − Z_W)/(Z₂ + Z_W).
import { S, tn, tq } from './tex.js';
import { C, cabs, carg, deg, cmul, cconj, lineInputImpedance } from './core.js';
import { stepLine, steadyLine } from './line.js';
import { W, res, src, zbox, lab, txt, svg, hsub } from './schem.js';
import { plot } from './plot.js';
import { part } from './figs.js';

const PI = Math.PI;
const pf = (n, fn) => Array.from({ length: n + 1 }, (_, i) => [i / n, fn(i / n)]);
const prof = (o) => `<figure class="xfig">${o.legend ? `<div class="legend">${o.legend.map(([l, c]) => `<span class="lg ${c}">${hsub(l)}</span>`).join('')}</div>` : ''}${plot({ W: 640, H: o.H || 190, t0: 0, t1: 1, xu: { f: 1, u: '' }, xl: o.xl || 'x / l', unit: o.unit || 'V', series: o.series, marks: o.marks || {}, ylo: o.ylo ?? 0, yhi: o.yhi ?? null }).svg}</figure>`;

// Leitungsskizze: Quelle mit Innenwiderstand, Leitungsabschnitte, Abschluss
function lineDraw(hl, o) {
  let s = part(hl, 'src', src(40, 60, 160, 'dc') + lab(16, 114, 'U', '0', { anchor: 'end' })) + W([40, 60], [60, 60]);
  s += part(hl, 'Ri', res(60, 60, 130, 60, 'Ri') + txt(95, 44, o.ri, { cls: 'blk' })) + W([130, 60], [150, 60]) + W([40, 160], [150, 160]);
  const x0 = 150, x1 = 520;
  const tot = o.segs.reduce((a, g) => a + g.w, 0);
  let x = x0;
  o.segs.forEach((g, i) => {
    const xe = x + ((x1 - x0) * g.w) / tot;
    s += part(hl, `seg${i}`, `<rect class="tline" x="${x}" y="56" width="${xe - x}" height="8"/><rect class="tline" x="${x}" y="156" width="${xe - x}" height="8"/>` + txt((x + xe) / 2, 116, g.label, { cls: 'blk' }) + (g.sub ? txt((x + xe) / 2, 134, g.sub, { cls: 'vl' }) : ''));
    if (i) s += `<line class="segsep" x1="${x}" x2="${x}" y1="50" y2="170"/>`;
    x = xe;
  });
  s += W([520, 60], [560, 60]) + W([520, 160], [560, 160]);
  if (o.load === 'short') s += part(hl, 'load', W([560, 60], [560, 160]) + txt(575, 114, 'Kurzschluss', { anchor: 'start', cls: 'blk' }));
  else s += part(hl, 'load', zbox(560, 60, 560, 160, 'Z2') + txt(585, 114, o.load, { anchor: 'start', cls: 'blk' }));
  if (hl.front !== undefined) { const xf = x0 + (x1 - x0) * hl.front; s += `<line class="front" x1="${xf}" x2="${xf}" y1="40" y2="180"/>`; }
  if (hl.wp) s += `<line class="ua wp" x1="200" y1="32" x2="300" y2="32" marker-end="url(#ah)"/>` + txt(250, 24, 'u⁺', { cls: 'big wpl' });
  if (hl.wm) s += `<line class="ua wm" x1="470" y1="32" x2="370" y2="32" marker-end="url(#ah)"/>` + txt(420, 24, 'u⁻', { cls: 'big wml' });
  for (const m of hl.marks || []) { const xm = x0 + (x1 - x0) * m.xi; s += `<line class="lim" x1="${xm}" x2="${xm}" y1="44" y2="176"/>` + txt(xm, 196, m.label, { cls: 'flb' }); }
  return svg(660, 205, s);
}

// ---------------------------------------------------------------- LT1 Spannungssprung, R_i = Z_W
const lt1 = (() => {
  const U0 = 10, Ri = 50, ZW = 50, R2 = 150;
  const L = stepLine({ U0, Ri, ZW, R2, T: 1 });
  const Up = (U0 * ZW) / (Ri + ZW), r2 = (R2 - ZW) / (R2 + ZW), r1 = (Ri - ZW) / (Ri + ZW);
  const Um = r2 * Up;
  return { U0, Ri, ZW, R2, L, Up, r2, r1, Um, u: Up + Um, i: (Up - Um) / ZW, uInf: (U0 * R2) / (Ri + R2), iInf: U0 / (Ri + R2), at: L.at };
})();
const snap = (t) => [
  { k: 'up', cls: 'wp', pts: pf(400, (xi) => lt1.at(xi, t).up) },
  { k: 'um', cls: 'wm', pts: pf(400, (xi) => lt1.at(xi, t).um) },
  { k: 'u', cls: 'c1 sum', pts: pf(400, (xi) => lt1.at(xi, t).u) },
];
const LT1 = {
  id: 'lt1', topic: 'leitung', title: 'Spannungssprung auf der Leitung: hin, Reflexion, zurück', src: 'Kapitel 6, Seiten 6-13 bis 6-15 (Reflexion, R_i = Z_W)',
  task: S`<p>Eine Gleichspannung $U_0 = ${tq(lt1.U0, 'V')}$ mit $R_i = ${tq(lt1.Ri, 'Ω')}$ wird bei $t = 0$ auf eine verlustlose Leitung ($Z_W = ${tq(lt1.ZW, 'Ω')}$, Laufzeit $T$) geschaltet. Abschluss $R_2 = ${tq(lt1.R2, 'Ω')}$.</p>
  <p>(a) Wie groß ist die hinlaufende Spannungswelle? (b) Was passiert bei $t = T$ am Ende? (c) Welche Spannung und welcher Strom stellen sich ein, und ab wann?</p>`,
  fig: (hl) => {
    const L = `<figure class="xfig">${lineDraw(hl, { ri: 'R_i = 50 Ω', load: 'R₂ = 150 Ω', segs: [{ w: 1, label: 'Z_W = 50 Ω' }] })}</figure>`;
    if (hl.t === undefined) return L;
    return L + prof({ series: snap(hl.t), yhi: 10.5, legend: [[`u(x) bei t = ${String(hl.t).replace('.', ',')}·T`, 'c1'], ['u⁺-Anteil', 'wp'], ['u⁻-Anteil', 'wm']] });
  },
  steps: [
    { h: 'Am Anfang sieht die Quelle nur Z_W', hl: { els: ['Ri', 'seg0'] },
      why: 'Die Welle weiß noch nicht, was am Ende hängt: Die Information kann frühestens nach 2T zurück sein. Bis dahin wirkt die Leitung am Eingang wie ein Widerstand Z_W (Seite 6-14).',
      work: S`\[ U^+ = U_0\,\frac{Z_W}{R_i + Z_W} = ${tn(lt1.U0)}\,\text{V}\cdot\frac{${tn(lt1.ZW)}}{${tn(lt1.Ri + lt1.ZW)}} = ${tq(lt1.Up, 'V')},\qquad I^+ = \frac{U^+}{Z_W} = ${tq(lt1.Up / lt1.ZW, 'A')} \]` },
    { h: 'Die Front läuft zum Ende', hl: { t: 0.5, front: 0.5, wp: true, els: ['seg0'] },
      why: 'Hinter der Front liegt U⁺ an, davor ist die Leitung noch spannungslos. Die Front braucht genau T bis zum Ende.',
      work: S`Bei $t = T/2$: $u = ${tq(lt1.Up, 'V')}$ für $x \lt l/2$, $u = 0$ für $x \gt l/2$.` },
    { h: 'Am Ende: Reflexionsfaktor', hl: { t: 1.001, front: 1, els: ['load'] },
      why: 'Am Abschluss muss u/i = R₂ gelten. Die hinlaufende Welle allein hat aber u/i = Z_W. Den Unterschied gleicht eine rücklaufende Welle aus; ihr Anteil ist der Reflexionsfaktor.',
      work: S`\[ r_2 = \frac{R_2 - Z_W}{R_2 + Z_W} = \frac{${tn(lt1.R2)} - ${tn(lt1.ZW)}}{${tn(lt1.R2)} + ${tn(lt1.ZW)}} = ${tn(lt1.r2)},\qquad U^- = r_2\,U^+ = ${tq(lt1.Um, 'V')} \]` },
    { h: 'Die reflektierte Welle läuft zurück', hl: { t: 1.5, front: 0.5, wp: true, wm: true },
      why: 'Wo u⁻ schon angekommen ist, addieren sich beide Wellen zur Spannung; beim Strom wird abgezogen, weil u⁻ in die andere Richtung läuft.',
      work: S`\[ u = U^+ + U^- = ${tq(lt1.u, 'V')},\qquad i = \frac{U^+ - U^-}{Z_W} = \frac{${tn(lt1.Up)} - ${tn(lt1.Um)}}{${tn(lt1.ZW)}}\,\text{A} = ${tq(lt1.i, 'A')} \]` },
    { h: 'Am Anfang: keine zweite Reflexion', hl: { t: 2.001, front: 0, els: ['Ri'] },
      why: 'Bei R_i = Z_W ist der Reflexionsfaktor an der Quelle null. Die rücklaufende Welle wird vollständig geschluckt, und nach 2T ist alles stationär.',
      work: S`\[ r_1 = \frac{R_i - Z_W}{R_i + Z_W} = ${tn(lt1.r1)}\;\Rightarrow\;\text{ab } t = 2T\text{ stationär} \]` },
    { h: 'Kontrolle: Gleichstrom-Spannungsteiler', hl: { t: 3, els: ['Ri', 'load'] },
      why: 'Im Endzustand ist die Leitung nur noch ein Draht: R_i und R₂ teilen U₀. Kommt dasselbe heraus wie aus den Wellen, war die Rechnung richtig.',
      work: S`\[ u(\infty) = U_0\,\frac{R_2}{R_i + R_2} = ${tq(lt1.uInf, 'V')}\;✓,\qquad i(\infty) = \frac{U_0}{R_i + R_2} = ${tq(lt1.iInf, 'A')}\;✓ \]` },
  ],
  result: S`\[ U^+ = ${tq(lt1.Up, 'V')},\quad r_2 = ${tn(lt1.r2)},\quad U^- = ${tq(lt1.Um, 'V')},\quad \text{ab } 2T:\; u = ${tq(lt1.u, 'V')},\; i = ${tq(lt1.i, 'A')} \]`,
};

// ---------------------------------------------------------------- LT2 λ/4-Transformator und Frequenzverdopplung
const lt2 = (() => {
  const ZS = 75, Z2 = 300;
  const ZWT = Math.sqrt(ZS * Z2);
  const Ze1 = lineInputImpedance(C(Z2), ZWT, PI / 2);
  const Ze2 = lineInputImpedance(C(Z2), ZWT, PI);
  const r = (Ze2.re - ZS) / (Ze2.re + ZS);
  const L1 = steadyLine({ Uq: 2, Ri: ZS, ZW: ZWT, Z2: C(Z2), betaL: PI / 2 });
  const L2 = steadyLine({ Uq: 2, Ri: ZS, ZW: ZWT, Z2: C(Z2), betaL: PI });
  const Pin = (L) => 0.5 * cmul(L.U(0), cconj(L.I(0))).re;
  const Pmax = 2 ** 2 / (8 * ZS); // Scheitelwert-Zeiger: P = |Uq|²/(8 R)
  return { ZS, Z2, ZWT, Ze1, Ze2, r, L1, L2, P1: Pin(L1), P2: Pin(L2), Pmax, frac2: 1 - r * r, rT: (Z2 - ZWT) / (Z2 + ZWT) };
})();
const LT2 = {
  id: 'lt2', topic: 'leitung', title: 'λ/4-Transformator: anpassen, und was bei doppelter Frequenz passiert', src: 'Kapitel 6, Seiten 6-22 bis 6-23 (λ/4, λ/2); Klausur SS 2026 A7',
  task: S`<p>Ein Sender mit $Z_S = ${tq(lt2.ZS, 'Ω')}$ soll an $Z_2 = ${tq(lt2.Z2, 'Ω')}$ leistungsangepasst werden. Dazu wird eine verlustlose $\lambda/4$-Leitung dazwischengeschaltet.</p>
  <p>(a) Welchen Wellenwiderstand $Z_{WT}$ braucht sie? (b) Was ändert eine zusätzliche $\lambda/2$-Leitung zwischen Sender und Transformator? (c) Wie groß ist $Z_e$ bei doppelter Frequenz, und wie viel Leistung kommt dann noch an?</p>`,
  fig: (hl) => {
    const segs = hl.half ? [{ w: 1, label: 'λ/2', sub: 'beliebiges Z_W' }, { w: 0.5, label: 'Z_WT', sub: hl.f2 ? 'jetzt λ/2' : 'λ/4' }] : [{ w: 1, label: 'Z_WT', sub: hl.f2 ? 'bei 2f₀: λ/2' : 'λ/4 bei f₀' }];
    const L = `<figure class="xfig">${lineDraw(hl, { ri: 'Z_S = 75 Ω', load: 'Z₂ = 300 Ω', segs })}</figure>`;
    if (!hl.prof) return L;
    const Lx = hl.f2 ? lt2.L2 : lt2.L1;
    return L + prof({ unit: 'V', yhi: 1.6, series: [{ k: 'U', cls: 'c1', pts: pf(300, (xi) => cabs(Lx.U(xi))) }], legend: [[`|U(x)| auf der Transformationsleitung (${hl.f2 ? '2f₀' : 'f₀'})`, 'c1']] });
  },
  steps: [
    { h: 'Was λ/4 mit einer Impedanz macht', hl: { els: ['seg0'] },
      why: 'Bei βl = π/2 ist tan βl unendlich. In der Formel für Z_e bleibt dann nur Z_W²/Z₂ übrig: Die Leitung "dreht" die Impedanz um (Seite 6-23).',
      work: S`\[ \underline Z_e = Z_W\frac{\underline Z_2 + jZ_W\tan\beta l}{Z_W + j\underline Z_2\tan\beta l}\;\xrightarrow{\;\beta l = \pi/2\;}\; \underline Z_e = \frac{Z_W^2}{\underline Z_2} \]` },
    { h: 'Bedingung für Anpassung', hl: { els: ['src', 'seg0', 'load'] },
      why: 'Leistungsanpassung bei reellem Innenwiderstand heißt Z_e = Z_S. Einsetzen und nach Z_W auflösen: das geometrische Mittel.',
      work: S`\[ \frac{Z_{WT}^2}{Z_2} \overset{!}{=} Z_S\;\Rightarrow\; Z_{WT} = \sqrt{Z_S\,Z_2} = \sqrt{${tn(lt2.ZS)}\cdot${tn(lt2.Z2)}}\,\Omega = ${tq(lt2.ZWT, 'Ω')} \]` },
    { h: 'Kontrolle und Stehwelle auf dem Transformator', hl: { prof: true, els: ['seg0'] },
      why: 'Auf der Transformationsleitung selbst ist nicht angepasst (r ≠ 0), deshalb gibt es dort eine Stehwelle. Nach außen zum Sender hin sieht man aber genau 75 Ω.',
      work: S`\[ \underline Z_e = \frac{${tn(lt2.ZWT)}^2}{${tn(lt2.Z2)}}\,\Omega = ${tq(lt2.Ze1.re, 'Ω')}\;✓,\qquad r_T = \frac{Z_2 - Z_{WT}}{Z_2 + Z_{WT}} = ${tn(lt2.rT)} \]
      Am Sender: $P = ${tq(lt2.P1, 'W')}$ von maximal $${tq(lt2.Pmax, 'W')}$ (bei $\hat U_q = 2\,\text{V}$).` },
    { h: 'Zusätzliche λ/2-Leitung', hl: { half: true, els: ['seg0'] },
      why: 'Bei βl = π ist tan βl = 0, die Formel liefert Z_e = Z₂, egal wie groß Z_W ist. Eine λ/2-Leitung wiederholt die Impedanz: Die Anpassung bleibt.',
      work: S`\[ \beta l = \pi:\quad \underline Z_e = Z_W\frac{\underline Z + 0}{Z_W + 0} = \underline Z \;\Rightarrow\; \text{weiterhin } ${tq(lt2.ZS, 'Ω')} \]` },
    { h: 'Doppelte Frequenz', hl: { f2: true, prof: true, els: ['seg0'] },
      why: 'Die Länge bleibt, die Wellenlänge halbiert sich. Aus der λ/4-Leitung wird eine λ/2-Leitung, und die transformiert nicht mehr.',
      work: S`\[ \beta l = 2\cdot\frac{\pi}{2} = \pi\;\Rightarrow\;\underline Z_e = Z_2 = ${tq(lt2.Ze2.re, 'Ω')} \ne Z_S \]` },
    { h: 'Wie viel Leistung geht verloren?', hl: { f2: true, els: ['src', 'load'] },
      why: 'Der Sender sieht jetzt 300 Ω statt 75 Ω. Der Reflexionsfaktor an dieser Stelle sagt, welcher Anteil der verfügbaren Leistung zurückgeworfen wird: |r|².',
      work: S`\[ r = \frac{Z_e - Z_S}{Z_e + Z_S} = ${tn(lt2.r)},\qquad \frac{P}{P_{max}} = 1 - r^2 = ${tn(lt2.frac2)}\quad(\text{gerechnet: } ${tn(lt2.P2 / lt2.Pmax)}) \]
      Die $\lambda/4$-Anpassung ist schmalbandig: Sie wirkt nur bei $f_0$ und ungeraden Vielfachen.` },
  ],
  result: S`\[ Z_{WT} = ${tq(lt2.ZWT, 'Ω')};\quad \lambda/2 \text{ ändert nichts};\quad \text{bei } 2f_0:\; Z_e = ${tq(lt2.Ze2.re, 'Ω')},\; r = ${tn(lt2.r)},\; P/P_{max} = ${tn(lt2.frac2)} \]`,
};

// ---------------------------------------------------------------- LT3 kurzgeschlossene Stichleitung als L und C
const lt3 = (() => {
  const ZW = 60, f = 100e6, w = 2 * PI * f;
  const X1 = ZW * Math.tan(PI / 4), X3 = ZW * Math.tan((3 * PI) / 4);
  const Ze1 = lineInputImpedance(C(0), ZW, PI / 4), Ze3 = lineInputImpedance(C(0), ZW, (3 * PI) / 4);
  const Lx = X1 / w, Cx = -1 / (w * X3);
  const S0 = steadyLine({ Uq: 1, Ri: ZW, ZW, Z2: C(0), betaL: PI }); // Leitung λ/2 lang, um alle Punkte zu zeigen
  return { ZW, f, w, X1, X3, Ze1, Ze3, Lx, Cx, S0, lam: 3e8 / f };
})();
const LT3 = {
  id: 'lt3', topic: 'leitung', title: 'Kurzgeschlossene Stichleitung: mal Spule, mal Kondensator', src: 'Kapitel 6, Seiten 6-32 bis 6-35 (Kurzschluss am Ende); Formelsammlung Kettenform',
  task: S`<p>Eine verlustlose Leitung $Z_W = ${tq(lt3.ZW, 'Ω')}$ ist am Ende kurzgeschlossen; $f = ${tq(lt3.f, 'Hz')}$.</p>
  <p>(a) Leiten Sie aus der Kettenform der Formelsammlung $\underline Z(l)$ her. (b) Welches Bauteil ersetzt die Leitung bei $l = \lambda/8$ und bei $l = 3\lambda/8$ (Wert angeben)? (c) Was gilt bei $l = \lambda/4$?</p>`,
  fig: (hl) => {
    const L = `<figure class="xfig">${lineDraw(hl, { ri: 'Messung', load: 'short', segs: [{ w: 1, label: 'Z_W = 60 Ω', sub: 'Länge bis λ/2' }] })}</figure>`;
    if (!hl.prof) return L;
    return L + prof({ unit: '', xl: 'Abstand vom Anfang (Kurzschluss bei 1)', yhi: 1.1, series: [{ k: 'U', cls: 'c1', pts: pf(300, (xi) => cabs(lt3.S0.U(xi))) }, { k: 'I', cls: 'c3', pts: pf(300, (xi) => lt3.ZW * cabs(lt3.S0.I(xi))) }], legend: [['|U(x)|', 'c1'], ['Z_W·|I(x)|', 'c3']] });
  },
  steps: [
    { h: 'Kettenform mit Randbedingung am Ende', hl: { els: ['load'] },
      why: 'Die Formelsammlung zählt l vom Ende aus. Am Kurzschluss ist die Spannung null, nur der Strom I(0) ist unbekannt. Das vereinfacht die Matrix sofort.',
      work: S`\[ \begin{pmatrix}\underline U(l)\\ \underline I(l)\end{pmatrix} = \begin{pmatrix}\cos\beta l & jZ_W\sin\beta l\\ \frac{j\sin\beta l}{Z_W} & \cos\beta l\end{pmatrix}\begin{pmatrix}0\\ \underline I(0)\end{pmatrix} = \begin{pmatrix} jZ_W\sin\beta l\;\underline I(0)\\ \cos\beta l\;\underline I(0)\end{pmatrix} \]
      (verlustlos: $\cosh j\beta l = \cos\beta l$, $\sinh j\beta l = j\sin\beta l$)` },
    { h: 'Eingangsimpedanz', hl: { prof: true, marks: [{ xi: 1, label: 'Kurzschluss' }] },
      why: 'U durch I teilen: I(0) kürzt sich heraus. Die Impedanz ist rein imaginär, die Leitung verbraucht keine Wirkleistung.',
      work: S`\[ \underline Z(l) = \frac{\underline U(l)}{\underline I(l)} = jZ_W\tan\beta l,\qquad \beta = \frac{2\pi}{\lambda} \]` },
    { h: 'l = λ/8: wirkt wie eine Spule', hl: { prof: true, marks: [{ xi: 0.75, label: 'λ/8 vor dem Ende' }] },
      why: 'βl = π/4, tan = 1. Positive Reaktanz heißt induktiv. Die passende Spule hat dieselbe Reaktanz bei dieser Frequenz.',
      work: S`\[ \underline Z = jZ_W\tan 45^\circ = j\,${tn(lt3.X1)}\,\Omega\;\Rightarrow\; L = \frac{X}{\omega} = \frac{${tn(lt3.X1)}\,\Omega}{2\pi\cdot${tq(lt3.f, 'Hz')}} = ${tq(lt3.Lx, 'H')} \]` },
    { h: 'l = λ/4: wirkt wie ein Leerlauf', hl: { prof: true, marks: [{ xi: 0.5, label: 'λ/4' }] },
      why: 'tan 90° → ∞. Der Strom hat hier eine Nullstelle, die Spannung ein Maximum: Der Kurzschluss wird zum Leerlauf transformiert.',
      work: S`\[ \beta l = \frac\pi2:\quad |\underline Z| \to \infty \]` },
    { h: 'l = 3λ/8: wirkt wie ein Kondensator', hl: { prof: true, marks: [{ xi: 0.25, label: '3λ/8' }] },
      why: 'Zwischen λ/4 und λ/2 ist tan βl negativ: kapazitiv. Wert aus X = −1/(ωC).',
      work: S`\[ \underline Z = jZ_W\tan 135^\circ = -j\,${tn(-lt3.X3)}\,\Omega\;\Rightarrow\; C = \frac{1}{\omega\,|X|} = ${tq(lt3.Cx, 'F')} \]` },
    { h: 'Kontrolle mit der allgemeinen Formel', hl: { prof: true, marks: [{ xi: 0.75, label: 'λ/8' }, { xi: 0.25, label: '3λ/8' }] },
      why: 'Die allgemeine Formel für Z_e mit Z₂ = 0 muss dasselbe liefern. Merkregel aus der Tabelle der Vorlesung: Kurzschluss → Spule → Leerlauf → Kondensator, alle λ/4 ein Wechsel.',
      work: S`\[ \underline Z_e(\underline Z_2 = 0) = Z_W\frac{0 + jZ_W\tan\beta l}{Z_W + 0} = jZ_W\tan\beta l:\quad j\,${tn(lt3.Ze1.im)}\,\Omega\;\text{und}\;-j\,${tn(-lt3.Ze3.im)}\,\Omega\;✓ \]` },
  ],
  result: S`\[ \underline Z(l) = jZ_W\tan\beta l;\quad \lambda/8:\; L = ${tq(lt3.Lx, 'H')};\quad \lambda/4:\;\text{Leerlauf};\quad 3\lambda/8:\; C = ${tq(lt3.Cx, 'F')} \]`,
};

export const EX_LEITUNG = [LT1, LT2, LT3];
export const LEITUNG_DATA = { lt1, lt2, lt3 };
