// Durchgerechnete Beispiele: Leitungsdimensionierung (Kapitel 5: Spannungsfall, Leitungsberechnung, LS-Schalter; Klausur A6).
import { S, tn, tq } from './tex.js';
import { W, res, src, zbox, uArrow, lab, txt, svg } from './schem.js';
import { lineFig, part } from './figs.js';

const kap = 56; // m/(Ω·mm²), Kupfer
const pct = (x) => `${tn(100 * x, 3)}\\,\\%`;

// Leitung zwischen Quelle und Verbraucher (einphasig: Hin- und Rückleiter; dreiphasig: drei Außenleiter)
function cableDraw(hl, o) {
  let s = part(hl, 'src', src(40, 40, 160, 'ac') + lab(16, 104, 'U', '', { anchor: 'end' }));
  const ys = o.three ? [40, 100, 160] : [40, 160];
  const names = o.three ? ['L1', 'L2', 'L3'] : ['L', 'N'];
  ys.forEach((y, i) => {
    s += W([40, y], [140, y]) + part(hl, `R${i}`, res(140, y, 330, y, `R${i}`) + txt(235, y - 12, `${names[i]}: R = l/(κA)`, { cls: 'vl' })) + W([330, y], [440, y]);
  });
  if (o.three) s += txt(40, 186, '(Sternpunkt der Quelle)', { anchor: 'start', cls: 'vl' });
  s += part(hl, 'load', zbox(440, 40, 440, 160, 'load') + txt(470, 104, o.load, { anchor: 'start', cls: 'blk' }));
  if (o.three) s += W([440, 100], [440, 100]);
  if (hl.dU) s += uArrow(140, o.three ? 22 : 22, 330, 22, 'ΔU', '', {});
  s += txt(235, 196, `l = ${o.l} m`, { cls: 'vl' });
  return svg(560, 205, s);
}
// Querschnitt einer Mantelleitung mit Wärmeabgabe
function crossDraw(hl) {
  let s = `<g class="el body"><circle cx="150" cy="105" r="70"/></g>`;
  [[125, 85], [175, 85], [150, 128]].forEach(([x, y], i) => { s += part(hl, `c${i}`, `<g class="el"><circle class="cu" cx="${x}" cy="${y}" r="18"/></g>`); });
  if (hl.heat) for (let a = 0; a < 8; a++) { const t = (a * Math.PI) / 4; s += `<line class="heat" x1="${150 + 78 * Math.cos(t)}" y1="${105 + 78 * Math.sin(t)}" x2="${150 + 108 * Math.cos(t)}" y2="${105 + 108 * Math.sin(t)}" marker-end="url(#ah)"/>`; }
  s += txt(150, 205, 'd = 10 mm', { cls: 'vl' }) + txt(300, 70, 'P = 3·I²·R (Wärme in den Adern)', { anchor: 'start', cls: 'blk' }) + txt(300, 100, 'P_ab = α·A·ΔT (Oberfläche)', { anchor: 'start', cls: 'blk' }) + txt(300, 130, 'A = π·d·l', { anchor: 'start', cls: 'blk' });
  return svg(560, 215, s);
}

// ---------------------------------------------------------------- LD1 Wechselstrom: Spannungsfall prüfen
const ld1 = (() => {
  const P = 2300, U = 230, l = 25, A = 1.5, A2 = 2.5, lim = 0.03;
  const I = P / U, R = (2 * l) / (kap * A), dU = I * R, du = dU / U, PV = I * I * R;
  const dU2 = (I * 2 * l) / (kap * A2);
  const Amin = (2 * l * I) / (kap * lim * U);
  return { P, U, l, A, A2, lim, I, R, dU, du, PV, dU2, du2: dU2 / U, Amin };
})();
const LD1 = {
  id: 'ld1', topic: 'dim', title: 'Wechselstrom-Zuleitung: Spannungsfall und Verlustleistung', src: 'Kapitel 5, Aufgaben zum Spannungsfall (DIN 18015-1: höchstens 3 %)',
  task: S`<p>Ein Heizgerät $P = ${tq(ld1.P, 'W')}$ an $U = ${tq(ld1.U, 'V')}$ hängt an einer $l = ${tn(ld1.l)}\,\text{m}$ langen Leitung NYM-J $3\times${tn(ld1.A)}\,\text{mm}^2$ (Kupfer, $\kappa = ${kap}\,\tfrac{\text{m}}{\Omega\,\text{mm}^2}$).</p>
  <p>(a) Spannungsfall $\Delta U$ und $\Delta u$ in Prozent. (b) Verlustleistung in der Leitung. (c) Mindestquerschnitt für $3\,\%$, und was ändert $2{,}5\,\text{mm}^2$?</p>`,
  fig: (hl) => `<figure class="xfig">${cableDraw(hl, { load: 'Heizgerät', l: ld1.l })}</figure>` + (hl.lineO ? lineFig(hl.lineO, hl) : ''),
  steps: [
    { h: 'Betriebsstrom', hl: { els: ['load'] },
      why: 'Heizgerät ist ohmsch, cos φ = 1. Der Strom folgt direkt aus P = U·I.',
      work: S`\[ I = \frac{P}{U} = \frac{${tn(ld1.P)}\,\text{W}}{${tn(ld1.U)}\,\text{V}} = ${tq(ld1.I, 'A')} \]` },
    { h: 'Widerstand von Hin- und Rückleiter', hl: { els: ['R0', 'R1'] },
      why: 'Der Strom fließt über L hin und über N zurück. Beide Leiter verursachen Spannungsfall, deshalb die doppelte Länge.',
      work: S`\[ R = \frac{2\,l}{\kappa A} = \frac{2\cdot${tn(ld1.l)}\,\text{m}}{${kap}\cdot${tn(ld1.A)}\,\text{m}/\Omega} = ${tq(ld1.R, 'Ω')} \]` },
    { h: 'Spannungsfall', hl: { els: ['R0', 'R1'], dU: true },
      why: 'Spannungsfall = Strom mal Leitungswiderstand. Bezogen auf die Nennspannung ergibt sich der Prozentwert, mit dem man die Norm vergleicht.',
      work: S`\[ \Delta U = I\cdot R = ${tn(ld1.I)}\,\text{A}\cdot${tn(ld1.R)}\,\Omega = ${tq(ld1.dU, 'V')},\qquad \Delta u = \frac{\Delta U}{U} = ${pct(ld1.du)} \]` },
    { h: 'Mit dem Grenzwert vergleichen', hl: { lineO: { lo: 0, hi: 4, unit: '%', items: [{ id: 'a', v: 100 * ld1.du, label: `1,5 mm²: ${tn(100 * ld1.du, 3).replace('{,}', ',')} %`, cls: 'c2', up: true }], zones: [{ a: 0, b: 3, cls: 'ok', label: 'zulässig (≤ 3 %)' }, { a: 3, b: 4, cls: 'no', label: 'zu viel' }] }, on: ['a'] },
      why: 'Nach DIN 18015-1 sind vom Zähler bis zum Verbraucher höchstens 3 % erlaubt. Zu viel Spannungsfall heißt weniger Leistung am Gerät und mehr Wärme in der Leitung.',
      work: S`$${pct(ld1.du)} \le 3\,\%$ ✓.` },
    { h: 'Verlustleistung', hl: { els: ['R0', 'R1'] },
      why: 'Was in der Leitung abfällt, wird dort in Wärme umgesetzt. Diese Wärme bestimmt später die Erwärmung der Leitung.',
      work: S`\[ P_V = I^2R = (${tn(ld1.I)}\,\text{A})^2\cdot${tn(ld1.R)}\,\Omega = ${tq(ld1.PV, 'W')}\;\;(= \Delta U\cdot I) \]` },
    { h: 'Mindestquerschnitt und dickere Leitung', hl: { lineO: { lo: 0, hi: 4, unit: '%', items: [{ id: 'a', v: 100 * ld1.du, label: '1,5 mm²', cls: 'c2', up: true }, { id: 'b', v: 100 * ld1.du2, label: '2,5 mm²', cls: 'c4' }], zones: [{ a: 0, b: 3, cls: 'ok', label: 'zulässig' }] }, on: ['b'] },
      why: 'ΔU ist umgekehrt proportional zu A. Nach A umstellen liefert den Mindestquerschnitt; dann die nächste Normgröße wählen.',
      work: S`\[ A_{min} = \frac{2\,l\,I}{\kappa\cdot 0{,}03\,U} = ${tn(ld1.Amin)}\,\text{mm}^2 \;\Rightarrow\; 1{,}5\,\text{mm}^2\;✓ \]
      Mit $2{,}5\,\text{mm}^2$: $\Delta U = ${tq(ld1.dU2, 'V')}$, $\Delta u = ${pct(ld1.du2)}$ (Faktor $1{,}5/2{,}5$).` },
  ],
  result: S`\[ I = ${tq(ld1.I, 'A')},\; R = ${tq(ld1.R, 'Ω')},\; \Delta U = ${tq(ld1.dU, 'V')}\;(${pct(ld1.du)}),\; P_V = ${tq(ld1.PV, 'W')},\; A_{min} = ${tn(ld1.Amin)}\,\text{mm}^2 \]`,
};

// ---------------------------------------------------------------- LD2 Drehstrom: Mindestquerschnitt
const ld2 = (() => {
  const P = 15e3, U = 400, cphi = 0.85, l = 60, lim = 0.03;
  const I = P / (Math.sqrt(3) * U * cphi);
  const dUmax = lim * U;
  const Amin = (P * l) / (kap * dUmax * U);
  const A = 4;
  const RL = l / (kap * A);
  const dU = Math.sqrt(3) * I * RL * cphi;
  return { P, U, cphi, l, lim, I, dUmax, Amin, A, RL, dU, du: dU / U, dUformula: (P * l) / (kap * A * U) };
})();
const LD2 = {
  id: 'ld2', topic: 'dim', title: 'Drehstrommotor: Mindestquerschnitt aus dem Spannungsfall', src: 'Kapitel 5, Leitungsberechnung; Klausur SS 2026 A6 (a)',
  task: S`<p>Ein Motor $P = ${tq(ld2.P, 'W')}$, $\cos\varphi = ${tn(ld2.cphi)}$ wird über $l = ${tn(ld2.l)}\,\text{m}$ Kupferleitung am Netz $U = ${tq(ld2.U, 'V')}$ betrieben. Der Spannungsfall darf $3\,\%$ nicht überschreiten.</p>
  <p>(a) Leiterstrom. (b) Mindestquerschnitt. (c) Spannungsfall mit dem gewählten Normquerschnitt.</p>`,
  fig: (hl) => `<figure class="xfig">${cableDraw(hl, { three: true, load: 'Motor', l: ld2.l })}</figure>` + (hl.lineO ? lineFig(hl.lineO, hl) : ''),
  steps: [
    { h: 'Leiterstrom', hl: { els: ['load'] },
      why: 'Drehstromleistung mit Leitergrößen: P = √3·U·I·cos φ. U ist die Leiterspannung.',
      work: S`\[ I = \frac{P}{\sqrt3\,U\cos\varphi} = \frac{${tn(ld2.P)}\,\text{W}}{\sqrt3\cdot${tn(ld2.U)}\,\text{V}\cdot${tn(ld2.cphi)}} = ${tq(ld2.I, 'A')} \]` },
    { h: 'Warum √3 statt 2?', hl: { els: ['R0', 'R1', 'R2'] },
      why: 'Bei symmetrischer Last fließt kein Strom im Neutralleiter zurück; jeder Außenleiter trägt seinen eigenen Spannungsfall. Auf die Leiterspannung bezogen ergibt sich √3·I·R_L·cos φ (Wirkanteil, Blindwiderstand der Leitung vernachlässigt).',
      work: S`\[ \Delta U = \sqrt3\,I\,R_L\cos\varphi,\qquad R_L = \frac{l}{\kappa A} \]` },
    { h: 'cos φ kürzt sich heraus', hl: { els: ['R0', 'R1', 'R2'], dU: true },
      why: 'I einsetzen: √3 und cos φ stehen einmal im Zähler und einmal im Nenner. Übrig bleibt eine Formel, die nur von P abhängt. Das ist die Pointe der Klausuraufgabe SS 2026.',
      work: S`\[ \Delta U = \sqrt3\cdot\frac{P}{\sqrt3\,U\cos\varphi}\cdot\frac{l}{\kappa A}\cdot\cos\varphi = \frac{P\,l}{\kappa\,A\,U} \]` },
    { h: 'Mindestquerschnitt', hl: { lineO: { lo: 0, hi: 7, unit: 'mm²', items: [{ id: 'Am', v: ld2.Amin, label: `A_min = ${tn(ld2.Amin, 4).replace('{,}', ',')} mm²`, cls: 'c3', up: true }, { id: 'a15', v: 1.5, label: '1,5', cls: 'c1' }, { id: 'a25', v: 2.5, label: '2,5', cls: 'c1' }, { id: 'a4', v: 4, label: '4', cls: 'c2' }, { id: 'a6', v: 6, label: '6', cls: 'c1' }], zones: [{ a: ld2.Amin, b: 7, cls: 'ok', label: 'Spannungsfall eingehalten' }] }, on: ['Am', 'a4'] },
      why: 'Nach A umstellen mit ΔU = 3 % von 400 V = 12 V. Dann den nächstgrößeren Normquerschnitt nehmen: 1,5 / 2,5 / 4 / 6 / 10 mm².',
      work: S`\[ A_{min} = \frac{P\,l}{\kappa\,\Delta U_{max}\,U} = \frac{${tn(ld2.P)}\cdot${tn(ld2.l)}}{${kap}\cdot${tn(ld2.dUmax)}\cdot${tn(ld2.U)}}\,\text{mm}^2 = ${tn(ld2.Amin)}\,\text{mm}^2\;\Rightarrow\; A = ${ld2.A}\,\text{mm}^2 \]` },
    { h: 'Kontrolle mit 4 mm²', hl: { els: ['R0', 'R1', 'R2'], dU: true },
      why: 'Mit dem gewählten Querschnitt auf beiden Wegen rechnen: Die kurze Formel und √3·I·R·cos φ müssen gleich sein.',
      work: S`\[ R_L = \frac{${tn(ld2.l)}}{${kap}\cdot${ld2.A}}\,\Omega = ${tq(ld2.RL, 'Ω')},\qquad \Delta U = \sqrt3\cdot${tn(ld2.I)}\cdot${tn(ld2.RL)}\cdot${tn(ld2.cphi)}\,\text{V} = ${tq(ld2.dU, 'V')} = ${pct(ld2.du)}\;✓ \]` },
  ],
  result: S`\[ I = ${tq(ld2.I, 'A')},\quad A_{min} = ${tn(ld2.Amin)}\,\text{mm}^2 \Rightarrow ${ld2.A}\,\text{mm}^2,\quad \Delta U = ${tq(ld2.dU, 'V')}\;(${pct(ld2.du)}) \]`,
};

// ---------------------------------------------------------------- LD3 Erwärmung und Auswahl des LS-Schalters
const ld3 = (() => {
  const l = 20, A = 2.5, Tmax = 70, Tamb = 30, alpha = 6, d = 0.01, IB = 14, IN = 16, U = 400, cphi = 0.9;
  const R = l / (kap * A);
  const Asurf = Math.PI * d * l;
  const Pab = alpha * Asurf * (Tmax - Tamb);
  const IZ = Math.sqrt(Pab / (3 * R));
  const I2 = 1.45 * IN;
  const Pmax = Math.sqrt(3) * U * IZ * cphi;
  return { l, A, Tmax, Tamb, alpha, d, IB, IN, U, cphi, R, Asurf, Pab, IZ, I2, I2lim: 1.45 * IZ, Pmax };
})();
const LD3 = {
  id: 'ld3', topic: 'dim', title: 'Erwärmung: zulässiger Strom und passender LS-Schalter', src: 'Kapitel 5 (Leitungsberechnung, LS-Schalter); Klausur SS 2026 A6 (b)',
  task: S`<p>Drehstromleitung $5\times${tn(ld3.A)}\,\text{mm}^2$ Kupfer, $l = ${tn(ld3.l)}\,\text{m}$, drei belastete Adern, Außendurchmesser $d = ${tn(ld3.d * 1000)}\,\text{mm}$. Erlaubt sind $T_{max} = ${ld3.Tmax}\,^\circ\text{C}$ bei $T_{amb} = ${ld3.Tamb}\,^\circ\text{C}$. Nur Konvektion: $P_{ab} = \alpha A\,\Delta T$ mit $\alpha = ${ld3.alpha}\,\tfrac{\text{W}}{\text{m}^2\text{K}}$.</p>
  <p>(a) Höchster Dauerstrom $I_Z$. (b) Der Verbraucher braucht $I_B = ${ld3.IB}\,\text{A}$. Passt ein LS-Schalter $I_N = ${ld3.IN}\,\text{A}$? (c) Welche Wirkleistung ist bei $\cos\varphi = ${tn(ld3.cphi)}$ höchstens übertragbar?</p>`,
  fig: (hl) => `<figure class="xfig">${crossDraw(hl)}</figure>` + (hl.lineO ? lineFig(hl.lineO, hl) : ''),
  steps: [
    { h: 'Zulässige Übertemperatur', hl: { heat: true },
      why: 'Die Wärmeabgabe wächst mit dem Temperaturunterschied zur Umgebung. Je wärmer die Umgebung, desto weniger darf die Leitung selbst heizen.',
      work: S`\[ \Delta T = T_{max} - T_{amb} = ${ld3.Tmax}\,^\circ\text{C} - ${ld3.Tamb}\,^\circ\text{C} = ${ld3.Tmax - ld3.Tamb}\,\text{K} \]` },
    { h: 'Wärmeabgebende Oberfläche', hl: { heat: true },
      why: 'Die Wärme verlässt die Leitung über ihren Mantel: Zylinderoberfläche π·d·l (Stirnflächen vernachlässigbar).',
      work: S`\[ A = \pi\,d\,l = \pi\cdot${tn(ld3.d)}\,\text{m}\cdot${tn(ld3.l)}\,\text{m} = ${tn(ld3.Asurf)}\,\text{m}^2,\qquad P_{ab} = \alpha A\,\Delta T = ${tq(ld3.Pab, 'W')} \]` },
    { h: 'Wärme in den Adern', hl: { els: ['c0', 'c1', 'c2'] },
      why: 'Drei Adern tragen Strom, jede setzt I²·R in Wärme um. Neutralleiter und PE führen bei symmetrischer Last keinen Strom.',
      work: S`\[ R = \frac{l}{\kappa A} = \frac{${tn(ld3.l)}}{${kap}\cdot${tn(ld3.A)}}\,\Omega = ${tq(ld3.R, 'Ω')},\qquad P_{zu} = 3\,I^2R \]` },
    { h: 'Gleichgewicht → höchster Dauerstrom', hl: { els: ['c0', 'c1', 'c2'], heat: true },
      why: 'Im Dauerbetrieb stellt sich die Temperatur ein, bei der zugeführte und abgegebene Wärme gleich sind. Bei genau T_max ist der Strom der höchste zulässige.',
      work: S`\[ 3\,I_Z^2R = \alpha A\,\Delta T\;\Rightarrow\; I_Z = \sqrt{\frac{\alpha A\,\Delta T}{3R}} = \sqrt{\frac{${tn(ld3.Pab)}}{3\cdot${tn(ld3.R)}}}\,\text{A} = ${tq(ld3.IZ, 'A')} \]` },
    { h: 'LS-Schalter: I_B ≤ I_N ≤ I_Z', hl: { lineO: { lo: 10, hi: 30, unit: 'A', items: [{ id: 'B', v: ld3.IB, label: 'I_B = 14 A', cls: 'c1' }, { id: 'N', v: ld3.IN, label: 'I_N = 16 A', cls: 'c2', up: true }, { id: 'Z', v: ld3.IZ, label: `I_Z = ${tn(ld3.IZ, 4).replace('{,}', ',')} A`, cls: 'c3' }], zones: [{ a: ld3.IB, b: ld3.IZ, cls: 'ok', label: 'Bereich für I_N' }] }, on: ['N'] },
      why: 'Der Schutzschalter muss den Betriebsstrom dauerhaft durchlassen (I_B ≤ I_N) und darf die Leitung nicht überlasten (I_N ≤ I_Z). Das ist die Grundregel aus der Leitungsauswahl.',
      work: S`$${ld3.IB}\,\text{A} \le ${ld3.IN}\,\text{A} \le ${tq(ld3.IZ, 'A')}$ ✓.` },
    { h: 'Zweite Bedingung: großer Prüfstrom', hl: { lineO: { lo: 10, hi: 30, unit: 'A', items: [{ id: 'I2', v: ld3.I2, label: 'I₂ = 1,45·I_N', cls: 'c2', up: true }, { id: 'L', v: ld3.I2lim, label: '1,45·I_Z', cls: 'c3' }], zones: [{ a: 0, b: ld3.I2lim, cls: 'ok', label: 'erfüllt' }] }, on: ['I2'] },
      why: 'Ein LS-Schalter löst bei leichter Überlast erst beim großen Prüfstrom I₂ ≈ 1,45·I_N sicher aus. Auch der darf die Leitung nur kurz überlasten: I₂ ≤ 1,45·I_Z. Für LS-Schalter folgt das automatisch aus I_N ≤ I_Z.',
      work: S`\[ I_2 = 1{,}45\cdot${ld3.IN}\,\text{A} = ${tq(ld3.I2, 'A')} \le 1{,}45\cdot I_Z = ${tq(ld3.I2lim, 'A')}\;✓ \]` },
    { h: 'Übertragbare Leistung', hl: { els: ['c0', 'c1', 'c2'] },
      why: 'Mit I_Z ist die thermische Grenze bekannt. Die Leistung folgt aus der Drehstromformel.',
      work: S`\[ P_{max} = \sqrt3\,U\,I_Z\cos\varphi = \sqrt3\cdot${tn(ld3.U)}\,\text{V}\cdot${tn(ld3.IZ)}\,\text{A}\cdot${tn(ld3.cphi)} = ${tq(ld3.Pmax, 'W')} \]` },
  ],
  result: S`\[ P_{ab} = ${tq(ld3.Pab, 'W')},\quad I_Z = ${tq(ld3.IZ, 'A')},\quad I_B \le I_N = ${ld3.IN}\,\text{A} \le I_Z\;✓,\quad P_{max} = ${tq(ld3.Pmax, 'W')} \]`,
};

export const EX_DIM = [LD1, LD2, LD3];
export const DIM_DATA = { ld1, ld2, ld3, kap };
