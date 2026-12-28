// Durchgerechnete Beispiele: Netzformen und Schutz durch automatische Abschaltung (Kapitel 4 und 5, Klausur A3/A4).
import { S, tn, tq } from './tex.js';
import { W, dot, res, cap, src, zbox, uArrow, lab, txt, svg } from './schem.js';
import { lineFig, part, loop } from './figs.js';

const earth = (x, y) => `<path class="w" d="M${x - 12},${y} h24 M${x - 8},${y + 5} h16 M${x - 4},${y + 10} h8"/>`;
const zig = (x1, y, x2) => { const n = 5, dx = (x2 - x1) / n; let d = `M${x1},${y}`; for (let i = 1; i <= n; i++) d += ` L${x1 + dx * i},${y + (i % 2 ? -7 : 7) * (i < n ? 1 : 0)}`; return `<path class="fault" d="${d}"/>`; };

// TN-S und TT: einphasig gezeichnet (L1, N, PE), Gerät mit Körperschluss
function netDraw(kind, hl, o) {
  const tt = kind === 'TT';
  let s = '';
  s += part(hl, 'src', src(60, 40, 160, 'ac', 'trafo') + lab(34, 104, 'U', '0', { anchor: 'end' }));
  s += W([60, 40], [180, 40]) + part(hl, 'LS', zbox(180, 40, 250, 40, 'LS') + txt(215, 24, o.ls, { cls: 'blk' })) + W([250, 40], [480, 40], [480, 110]);
  s += part(hl, 'RL', txt(400, 32, 'R_L', { cls: 'blk' }));
  s += W([60, 160], [110, 160]) + part(hl, 'N', W([110, 160], [110, 80], [540, 80], [540, 110]) + txt(300, 74, 'N', { cls: 'blk' }));
  s += txt(300, 34, 'L1', { cls: 'blk' });
  if (o.rcd) s += part(hl, 'RCD', `<g class="el"><rect x="290" y="28" width="56" height="64"/></g>` + txt(318, 64, 'RCD', { cls: 'blk' }) + txt(318, 106, o.rcd, { cls: 'vl' }));
  // Betriebserder R_B am Sternpunkt
  s += part(hl, 'RB', W([60, 160], [60, 205]) + res(60, 205, 60, 265, 'RB') + earth(60, 270) + lab(80, 240, 'R', 'B', { anchor: 'start' }));
  s += dot(60, 160) + dot(110, 160);
  // Gerät
  s += part(hl, 'body', `<g class="el body"><rect x="450" y="110" width="150" height="100"/></g>` + txt(525, 228, 'Körper (Gehäuse)', { cls: 'vl' }));
  s += W([480, 110], [480, 150]) + res(480, 150, 540, 150, 'Z') + W([540, 150], [540, 110]) + txt(510, 172, 'Last', { cls: 'vl' });
  if (hl.fault || o.fault) s += part(hl, 'fault', zig(480, 130, 452) + txt(500, 128, 'Körperschluss', { anchor: 'start', cls: 'vl' }));
  if (!tt) {
    s += part(hl, 'PE', W([110, 160], [140, 160], [140, 250], [470, 250], [470, 210]) + txt(300, 244, 'PE', { cls: 'blk' }) + txt(300, 268, 'R_PE', { cls: 'blk' }));
    s += dot(140, 160);
  } else {
    s += part(hl, 'RA', W([570, 210], [570, 222]) + res(570, 222, 570, 270, 'RA') + earth(570, 275) + lab(590, 250, 'R', 'A', { anchor: 'start' }));
    s += part(hl, 'earth', `<line class="soil" x1="60" x2="570" y1="292" y2="292"/>` + txt(320, 306, 'Erdreich', { cls: 'vl' }));
  }
  if (hl.loop) {
    const P = tt
      ? [[60, 40], [480, 40], [480, 130], [452, 130], [452, 205], [570, 205], [570, 292], [60, 292], [60, 160], [60, 40]]
      : [[60, 40], [480, 40], [480, 130], [452, 130], [452, 205], [470, 205], [470, 250], [140, 250], [140, 160], [60, 160], [60, 40]];
    s += loop(P, '', 0, 0, 'run');
  }
  if (hl.UB) s += uArrow(620, 160, 620, tt ? 285 : 245, 'U', 'B') + (tt ? '' : earth(620, 252));
  return svg(650, 312, s);
}

// IT: dreiphasig, isolierter Sternpunkt, Ableitkapazitäten, zwei Geräte über PE verbunden
function itDraw(hl) {
  let s = '';
  s += part(hl, 'src', `<g class="el"><rect x="14" y="26" width="70" height="72"/></g>` + txt(49, 58, 'Trafo', { cls: 'blk' }) + txt(49, 76, 'Y isoliert', { cls: 'vl' }));
  const ys = [40, 62, 84];
  ['L1', 'L2', 'L3'].forEach((n, i) => { s += W([84, ys[i]], [630, ys[i]]) + txt(100, ys[i] - 4, n, { anchor: 'start', cls: 'vl' }); });
  s += part(hl, 'IMD', W([49, 98], [49, 130]) + `<g class="el"><rect x="22" y="130" width="54" height="30"/></g>` + txt(49, 150, 'IMD', { cls: 'blk' }) + W([49, 160], [49, 280]) + earth(49, 284));
  s += part(hl, 'CE', [250, 285, 320].map((x, i) => W([x, ys[i]], [x, 160]) + cap(x, 160, x, 240) + W([x, 240], [x, 280]) + dot(x, ys[i])).join('') + txt(285, 150, 'C_E', { cls: 'blk' }));
  s += `<line class="soil" x1="49" x2="520" y1="285" y2="285"/>` + txt(160, 300, 'Erdreich', { cls: 'vl' });
  // Gerät 1 an L1-L2, Gerät 2 an L2-L3
  s += part(hl, 'body', `<g class="el body"><rect x="400" y="120" width="100" height="90"/><rect x="540" y="120" width="100" height="90"/></g>` + txt(450, 226, 'Gerät 1', { cls: 'vl' }) + txt(590, 226, 'Gerät 2', { cls: 'vl' }));
  s += W([420, 40], [420, 160]) + W([480, 62], [480, 160]) + res(420, 160, 480, 160, 'Z1') + dot(420, 40) + dot(480, 62);
  s += W([560, 62], [560, 160]) + W([620, 84], [620, 160]) + res(560, 160, 620, 160, 'Z2') + dot(560, 62) + dot(620, 84);
  s += part(hl, 'fault', zig(420, 140, 402));
  if (hl.fault2) s += part(hl, 'fault2', zig(620, 140, 638));
  s += part(hl, 'PE', W([450, 210], [450, 245], [590, 245], [590, 210]) + txt(520, 240, 'PE', { cls: 'blk' }));
  s += part(hl, 'RA', W([520, 245], [520, 252]) + res(520, 252, 520, 280, 'RA') + earth(520, 285) + lab(538, 272, 'R', 'A', { anchor: 'start' }));
  if (hl.loop === 1) s += loop([[84, 40], [420, 40], [420, 140], [402, 140], [402, 205], [450, 245], [520, 245], [520, 285], [285, 285], [285, 62]], '', 0, 0, 'run');
  if (hl.loop === 2) s += loop([[84, 40], [420, 40], [420, 140], [402, 140], [402, 205], [450, 245], [590, 245], [638, 205], [638, 140], [620, 140], [620, 84], [84, 84]], '', 0, 0, 'run');
  if (hl.UB) s += uArrow(660, 150, 660, 280, 'U', 'B');
  return svg(680, 312, s);
}

// ---------------------------------------------------------------- NS1 TN-S
const ns1 = (() => {
  const U0 = 230, Zv = 0.2, l = 30, A = 1.5, kap = 56, IN = 16;
  const RL = l / (kap * A), RPE = RL, ZS = Zv + RL + RPE, IF = U0 / ZS, UB = IF * RPE;
  const Ia = 5 * IN, ZSmax = U0 / Ia, lmax = ((ZSmax - Zv) * kap * A) / 2;
  return { U0, Zv, l, A, kap, IN, RL, RPE, ZS, IF, UB, Ia, ZSmax, lmax };
})();
const NS1 = {
  id: 'ns1', topic: 'netz', title: 'TN-S: Körperschluss, Berührungsspannung, Abschaltbedingung', src: 'Kapitel 4 (Netzformen), Kapitel 5 (LS-Schalter); Klausur SS 2026 A3',
  task: S`<p>TN-S-System, $U_0 = ${tq(ns1.U0, 'V')}$. Impedanz bis zum Verteiler (Trafo und Vornetz) $Z_v = ${tq(ns1.Zv, 'Ω')}$, ohmsch. Endstromkreis: $l = ${tn(ns1.l)}\,\text{m}$ NYM-J $3\times${tn(ns1.A)}\,\text{mm}^2$ Kupfer ($\kappa = ${tn(ns1.kap)}\,\tfrac{\text{m}}{\Omega\,\text{mm}^2}$), LS-Schalter B${ns1.IN}.</p>
  <p>(a) Berechnen Sie bei einem satten Körperschluss $I_F$ und die Berührungsspannung $U_B$. (b) Ist die Abschaltbedingung erfüllt? (c) Wie lang darf die Leitung höchstens sein?</p>`,
  fig: (hl) => (hl.view === 'line'
    ? `<figure class="xfig">${netDraw('TNS', { ...hl, view: null }, { ls: 'B16', fault: true })}</figure>` + lineFig(hl.lineO, hl)
    : `<figure class="xfig">${netDraw('TNS', hl, { ls: 'B16' })}</figure>`),
  steps: [
    { h: 'Netzform lesen: T, N, S', hl: { els: ['RB', 'PE', 'N'] },
      why: 'Die Buchstaben sagen, wo die Erdung liegt. Daraus folgt, über welchen Weg der Fehlerstrom zurückfließt, und das bestimmt die ganze Rechnung.',
      work: S`<b>T</b>: Sternpunkt direkt geerdet ($R_B$). <b>N</b>: Körper über den Schutzleiter mit dem Sternpunkt verbunden. <b>S</b>: Neutralleiter und Schutzleiter getrennt geführt.` },
    { h: 'Fehlerschleife verfolgen', hl: { fault: true, loop: true, els: ['fault', 'PE'] },
      why: 'Beim Körperschluss fließt der Strom vom Außenleiter über das Gehäuse in den PE und zurück zum Sternpunkt. Das Erdreich ist nicht beteiligt, deshalb ist die Schleife niederohmig.',
      work: S`Schleife: Quelle → L1 → Körperschluss → Gehäuse → PE → Sternpunkt → Quelle.
      \[ Z_S = Z_v + R_L + R_{PE} \]` },
    { h: 'Leitungswiderstände', hl: { fault: true, els: ['RL', 'PE'] },
      why: 'R = l/(κA) mit der einfachen Länge pro Leiter: Außenleiter und Schutzleiter sind je 30 m lang und gleich dick.',
      work: S`\[ R_L = R_{PE} = \frac{l}{\kappa A} = \frac{${tn(ns1.l)}\,\text{m}}{${tn(ns1.kap)}\cdot${tn(ns1.A)}\,\text{m}/\Omega} = ${tq(ns1.RL, 'Ω')} \]` },
    { h: 'Schleifenimpedanz und Fehlerstrom', hl: { fault: true, loop: true },
      why: 'Satter Körperschluss heißt: kein Übergangswiderstand an der Fehlerstelle. Dann begrenzt nur die Schleife den Strom.',
      work: S`\[ Z_S = ${tn(ns1.Zv)} + ${tn(ns1.RL)} + ${tn(ns1.RPE)}\,\Omega = ${tq(ns1.ZS, 'Ω')},\qquad I_F = \frac{U_0}{Z_S} = \frac{${tn(ns1.U0)}\,\text{V}}{${tn(ns1.ZS)}\,\Omega} = ${tq(ns1.IF, 'A')} \]` },
    { h: 'Berührungsspannung', hl: { fault: true, UB: true, els: ['PE', 'body'] },
      why: 'Das Gehäuse liegt um den Spannungsfall am PE über dem Sternpunkt (≈ Erdpotential). Wer das Gehäuse berührt, überbrückt genau diesen Spannungsfall.',
      work: S`\[ U_B = I_F\cdot R_{PE} = ${tn(ns1.IF)}\,\text{A}\cdot${tn(ns1.RPE)}\,\Omega = ${tq(ns1.UB, 'V')} \]
      Das ist mehr als $50\,\text{V}$ (zulässige Dauer-Berührungsspannung AC). Schutz gibt es nur durch schnelles Abschalten.` },
    { h: 'Abschaltbedingung prüfen', hl: { view: 'line', fault: true, els: ['LS'], on: ['IF'], lineO: { lo: 0, hi: 300, unit: 'A', items: [{ id: 'Ia', v: ns1.Ia, label: `I_a = 5·I_N = ${Math.round(ns1.Ia)} A`, cls: 'c3' }, { id: 'IF', v: ns1.IF, label: `I_F = ${tn(ns1.IF).replace('{,}', ',')} A`, cls: 'c2', up: true }], zones: [{ a: ns1.Ia, b: 300, cls: 'ok', label: 'Schnellauslösung ≤ 0,4 s' }] } },
      why: 'Ein LS-Schalter Typ B löst spätestens bei 5·I_N magnetisch aus (Kapitel 5). Liegt der Fehlerstrom darüber, ist in TN-Endstromkreisen ≤ 32 A die Abschaltzeit 0,4 s sicher eingehalten.',
      work: S`\[ I_a = 5\,I_N = 5\cdot${ns1.IN}\,\text{A} = ${tq(ns1.Ia, 'A')},\qquad I_F = ${tq(ns1.IF, 'A')} \ge I_a\;✓ \]
      Gleichwertig: $Z_S \le U_0/I_a = ${tq(ns1.ZSmax, 'Ω')}$ ✓.` },
    { h: 'Maximale Leitungslänge', hl: { view: 'line', els: ['RL', 'PE'], on: ['l'], lineO: { lo: 0, hi: 140, unit: 'm', items: [{ id: 'l', v: ns1.l, label: 'l = 30 m', cls: 'c2' }, { id: 'lm', v: ns1.lmax, label: `l_max = ${tn(ns1.lmax, 4).replace('{,}', ',')} m`, cls: 'c3', up: true }], zones: [{ a: 0, b: ns1.lmax, cls: 'ok', label: 'Abschaltung gesichert' }, { a: ns1.lmax, b: 140, cls: 'no', label: 'zu lang' }] } },
      why: 'Länger heißt größeres Z_S, kleineres I_F. An der Grenze ist Z_S genau U₀/I_a. Außenleiter und PE wachsen beide mit l, daher der Faktor 2.',
      work: S`\[ Z_v + \frac{2\,l_{max}}{\kappa A} = \frac{U_0}{I_a}\;\Rightarrow\; l_{max} = \Big(\frac{U_0}{I_a} - Z_v\Big)\frac{\kappa A}{2} = (${tn(ns1.ZSmax)} - ${tn(ns1.Zv)})\,\Omega\cdot\frac{${tn(ns1.kap * ns1.A)}}{2}\,\frac{\text{m}}{\Omega} = ${tn(ns1.lmax)}\,\text{m} \]` },
  ],
  result: S`\[ Z_S = ${tq(ns1.ZS, 'Ω')},\quad I_F = ${tq(ns1.IF, 'A')},\quad U_B = ${tq(ns1.UB, 'V')},\quad I_F \ge I_a = ${tq(ns1.Ia, 'A')}\;✓,\quad l_{max} = ${tn(ns1.lmax)}\,\text{m} \]`,
};

// ---------------------------------------------------------------- NS2 TT mit RCD
const ns2 = (() => {
  const U0 = 230, RB = 2, RA = 30, RL = 0.3, IN = 16, IdN = 0.03, UL = 50;
  const IF = U0 / (RL + RA + RB), UB = IF * RA, Ia = 5 * IN;
  return { U0, RB, RA, RL, IN, IdN, UL, IF, UB, Ia, RAmaxLS: UL / Ia, RAmaxRCD: UL / IdN, ratio: IF / IdN };
})();
const NS2 = {
  id: 'ns2', topic: 'netz', title: 'TT-System: warum der LS-Schalter nicht reicht', src: 'Kapitel 4 (TT-System), Kapitel 5 (RCD)',
  task: S`<p>TT-System, $U_0 = ${tq(ns2.U0, 'V')}$, Betriebserder $R_B = ${tq(ns2.RB, 'Ω')}$, Anlagenerder $R_A = ${tq(ns2.RA, 'Ω')}$, Außenleiter bis zum Gerät $R_L = ${tq(ns2.RL, 'Ω')}$. Der Stromkreis ist mit B${ns2.IN} und einem RCD $I_{\Delta n} = ${tn(ns2.IdN * 1000)}\,\text{mA}$ geschützt.</p>
  <p>(a) Berechnen Sie $I_F$ und $U_B$ bei Körperschluss. (b) Löst der LS-Schalter aus? (c) Prüfen Sie die Bedingung für den RCD.</p>`,
  fig: (hl) => (hl.view === 'line'
    ? `<figure class="xfig">${netDraw('TT', { ...hl }, { ls: 'B16', rcd: '30 mA', fault: true })}</figure>` + lineFig(hl.lineO, hl)
    : `<figure class="xfig">${netDraw('TT', hl, { ls: 'B16', rcd: '30 mA' })}</figure>`),
  steps: [
    { h: 'Netzform lesen: T, T', hl: { els: ['RB', 'RA'] },
      why: 'Im TT-System hat das Gerät seinen eigenen Erder R_A, getrennt vom Betriebserder R_B. Es gibt keinen PE zurück zum Trafo.',
      work: S`Erstes <b>T</b>: Sternpunkt geerdet. Zweites <b>T</b>: Körper direkt mit einem eigenen Anlagenerder verbunden.` },
    { h: 'Fehlerschleife über das Erdreich', hl: { fault: true, loop: true, els: ['RA', 'earth', 'RB'] },
      why: 'Der Fehlerstrom muss durch beide Erder und das Erdreich. Erderwiderstände liegen im Bereich von Ohm bis zig Ohm, das ist viel mehr als ein Kupferleiter.',
      work: S`\[ Z_S = R_L + R_A + R_B = ${tn(ns2.RL)} + ${tn(ns2.RA)} + ${tn(ns2.RB)}\,\Omega = ${tq(ns2.RL + ns2.RA + ns2.RB, 'Ω')} \]` },
    { h: 'Fehlerstrom', hl: { fault: true, loop: true },
      why: 'Wegen der großen Erderwiderstände bleibt der Fehlerstrom klein, nur wenige Ampere.',
      work: S`\[ I_F = \frac{U_0}{Z_S} = \frac{${tn(ns2.U0)}\,\text{V}}{${tn(ns2.RL + ns2.RA + ns2.RB)}\,\Omega} = ${tq(ns2.IF, 'A')} \]` },
    { h: 'Berührungsspannung', hl: { fault: true, UB: true, els: ['RA', 'body'] },
      why: 'Das Gehäuse liegt um den Spannungsfall an R_A über der Erde. Weil R_A den größten Teil der Schleife ausmacht, fällt fast die ganze Spannung dort ab.',
      work: S`\[ U_B = I_F\cdot R_A = ${tn(ns2.IF)}\,\text{A}\cdot${tn(ns2.RA)}\,\Omega = ${tq(ns2.UB, 'V')} \gg 50\,\text{V} \]` },
    { h: 'Löst der LS-Schalter aus?', hl: { view: 'line', els: ['LS'], on: ['IF'], lineO: { lo: 0, hi: 100, unit: 'A', items: [{ id: 'IF', v: ns2.IF, label: `I_F = ${tn(ns2.IF).replace('{,}', ',')} A`, cls: 'c2', up: true }, { id: 'Ia', v: ns2.Ia, label: 'I_a = 80 A', cls: 'c3' }], zones: [{ a: 0, b: ns2.Ia, cls: 'no', label: 'keine Schnellauslösung' }] } },
      why: 'Für die Schnellauslösung braucht B16 mindestens 80 A. 7 A sind sogar weniger als der Nennstrom-Überlastbereich auslösen würde: Der LS merkt den Fehler gar nicht.',
      work: S`$I_F = ${tq(ns2.IF, 'A')} \lt I_a = ${tq(ns2.Ia, 'A')}$: <b>keine Abschaltung</b>. Mit LS allein müsste $R_A \le U_L/I_a = 50\,\text{V}/80\,\text{A} = ${tq(ns2.RAmaxLS, 'Ω')}$ sein, das schafft kein realer Erder.` },
    { h: 'Bedingung für den RCD', hl: { view: 'line', els: ['RCD', 'RA'], on: ['RA'], lineO: { lo: 0, hi: 2000, unit: 'Ω', items: [{ id: 'RA', v: ns2.RA, label: 'R_A = 30 Ω', cls: 'c2', up: true }, { id: 'RM', v: ns2.RAmaxRCD, label: 'R_A,max = 1667 Ω', cls: 'c3' }], zones: [{ a: 0, b: ns2.RAmaxRCD, cls: 'ok', label: 'Bedingung erfüllt' }] } },
      why: 'Der RCD vergleicht Hin- und Rückstrom. Schon 30 mA Differenz reichen zum Auslösen. Die Bedingung sagt: Bei diesem kleinen Strom darf am Erder höchstens 50 V abfallen.',
      work: S`\[ R_A\cdot I_{\Delta n} \le U_L\;\Rightarrow\; R_A \le \frac{50\,\text{V}}{${tn(ns2.IdN)}\,\text{A}} = ${tq(ns2.RAmaxRCD, 'Ω')},\qquad R_A = ${tq(ns2.RA, 'Ω')}\;✓ \]` },
    { h: 'Wie sicher löst der RCD aus?', hl: { fault: true, loop: true, els: ['RCD'] },
      why: 'Der Fehlerstrom ist ein Vielfaches des Bemessungsfehlerstroms. Ein RCD löst bei 5·I_Δn in wenigen zehn Millisekunden aus.',
      work: S`\[ \frac{I_F}{I_{\Delta n}} = \frac{${tn(ns2.IF)}\,\text{A}}{${tn(ns2.IdN)}\,\text{A}} = ${tn(ns2.ratio)} \gg 5 \]` },
  ],
  result: S`\[ I_F = ${tq(ns2.IF, 'A')},\quad U_B = ${tq(ns2.UB, 'V')},\quad \text{LS löst nicht aus};\quad R_A \le ${tq(ns2.RAmaxRCD, 'Ω')}\;✓\;\text{(RCD 30 mA)} \]`,
};

// ---------------------------------------------------------------- NS3 IT-System: erster und zweiter Fehler
const ns3 = (() => {
  const U0 = 230, UL = 400, f = 50, w = 2 * Math.PI * f, CE = 0.5e-6, RA = 20, IN = 16;
  const Id = 3 * w * CE * U0, UB = Id * RA;
  const RL = 0.35, RPE = 0.3, Zs = RL + RPE, Ia = 10 * IN, Zsmax = UL / (2 * Ia), IF2 = UL / (2 * Zs);
  return { U0, UL, f, w, CE, RA, IN, Id, UB, RL, RPE, Zs, Ia, Zsmax, IF2, XC: 1 / (w * CE) };
})();
const NS3 = {
  id: 'ns3', topic: 'netz', title: 'IT-System: erster Fehler melden, zweiter Fehler abschalten', src: 'Kapitel 4 (IT-System, Isolationsüberwachung)',
  task: S`<p>IT-System $${tn(ns3.UL)}/${tn(ns3.U0)}\,\text{V}$, $f = ${tn(ns3.f)}\,\text{Hz}$, Sternpunkt isoliert, Neutralleiter nicht mitgeführt. Jeder Außenleiter hat die Ableitkapazität $C_E = ${tq(ns3.CE, 'F')}$ gegen Erde. Die Körper sind über PE verbunden und über $R_A = ${tq(ns3.RA, 'Ω')}$ geerdet.</p>
  <p>(a) Berechnen Sie beim ersten Fehler (L1 an Körper) den Fehlerstrom und $U_B$. Muss abgeschaltet werden? (b) Ein zweiter Fehler tritt an L3 in Gerät 2 auf. Je Stromkreis gilt $R_L + R_{PE} = ${tq(ns3.Zs, 'Ω')}$, Schutz durch C${ns3.IN}. Ist die Abschaltbedingung erfüllt?</p>`,
  fig: (hl) => `<figure class="xfig">${itDraw(hl)}</figure>` + (hl.lineO ? lineFig(hl.lineO, hl) : ''),
  steps: [
    { h: 'Netzform lesen: I, T', hl: { els: ['src', 'IMD', 'RA'] },
      why: 'I heißt: aktive Leiter sind nicht (oder nur hochohmig) geerdet. Es gibt keinen direkten Rückweg für einen Fehlerstrom, nur über die kleinen Leitungskapazitäten.',
      work: S`<b>I</b>: Sternpunkt isoliert. <b>T</b>: Körper geerdet ($R_A$). Eine Isolationsüberwachung (IMD) ist vorgeschrieben.` },
    { h: 'Erster Fehler: Rückweg nur über C_E', hl: { loop: 1, els: ['fault', 'CE', 'RA'] },
      why: 'Mit L1 am geerdeten Körper liegt L1 auf Erdpotential. Die beiden anderen Leiter treiben dann einen Strom über ihre Kapazitäten gegen Erde, und der fließt über R_A zur Fehlerstelle.',
      work: S`Blindwiderstand einer Ableitkapazität: $X_C = \frac{1}{\omega C_E} = ${tq(ns3.XC, 'Ω')}$, sehr groß gegen $R_A$.` },
    { h: 'Fehlerstrom beim ersten Fehler', hl: { loop: 1, els: ['CE'] },
      why: 'Die Spannung von L2 und L3 gegen Erde steigt auf die Leiterspannung √3·U₀. Die beiden kapazitiven Ströme stehen 60° zueinander; ihre Summe ist 3·ω·C_E·U₀.',
      work: S`\[ I_d = 3\,\omega C_E\,U_0 = 3\cdot${tn(ns3.w)}\,\text{s}^{-1}\cdot${tq(ns3.CE, 'F')}\cdot${tn(ns3.U0)}\,\text{V} = ${tq(ns3.Id, 'A')} \]` },
    { h: 'Berührungsspannung beim ersten Fehler', hl: { loop: 1, UB: true, els: ['RA', 'body'] },
      why: 'U_B = I_d·R_A. Weil I_d nur etwa 0,1 A ist, bleibt U_B weit unter 50 V. Deshalb darf und soll der Betrieb weiterlaufen: Das ist der Vorteil des IT-Netzes (OP-Säle, Industrie).',
      work: S`\[ U_B = I_d\cdot R_A = ${tn(ns3.Id)}\,\text{A}\cdot${tn(ns3.RA)}\,\Omega = ${tq(ns3.UB, 'V')} \le 50\,\text{V} \]
      Kein Abschalten nötig. Das IMD meldet den Fehler, er muss bald behoben werden.` },
    { h: 'Zweiter Fehler: Kurzschluss über PE', hl: { loop: 2, fault2: true, els: ['fault', 'fault2', 'PE'] },
      why: 'Jetzt verbindet der PE zwei verschiedene Außenleiter: Es fließt ein Kurzschlussstrom wie im TN-System, getrieben von der Leiterspannung U = 400 V.',
      work: S`Schleife: L1 → Gerät 1 → PE → Gerät 2 → L3. Sie enthält zwei Stromkreise, also etwa $2\,Z_s$.` },
    { h: 'Abschaltbedingung im IT-System', hl: { loop: 2, fault2: true, lineO: { lo: 0, hi: 1.6, unit: 'Ω', items: [{ id: 'Zs', v: ns3.Zs, label: 'Z_s = 0,65 Ω', cls: 'c2', up: true }, { id: 'Zm', v: ns3.Zsmax, label: 'U/(2·I_a) = 1,25 Ω', cls: 'c3' }], zones: [{ a: 0, b: ns3.Zsmax, cls: 'ok', label: 'Abschaltung gesichert' }] }, on: ['Zs'] },
      why: 'Z_s ist die Schleife eines Stromkreises (Außenleiter + PE). Die ganze Doppelfehler-Schleife ist rund doppelt so groß, deshalb steht 2·I_a in der Bedingung (ohne mitgeführten N).',
      work: S`\[ Z_s \le \frac{U}{2\,I_a} = \frac{${tn(ns3.UL)}\,\text{V}}{2\cdot ${tn(ns3.Ia)}\,\text{A}} = ${tq(ns3.Zsmax, 'Ω')},\qquad Z_s = ${tq(ns3.Zs, 'Ω')}\;✓ \]
      Strom bei gleichen Stromkreisen: $I_F \approx U/(2Z_s) = ${tq(ns3.IF2, 'A')} \ge I_a = 10\cdot I_N = ${tq(ns3.Ia, 'A')}$.` },
  ],
  result: S`\[ \text{1. Fehler: } I_d = ${tq(ns3.Id, 'A')},\; U_B = ${tq(ns3.UB, 'V')}\;(\text{melden});\qquad \text{2. Fehler: } Z_s = ${tq(ns3.Zs, 'Ω')} \le ${tq(ns3.Zsmax, 'Ω')}\;✓ \]`,
};

export const EX_NETZ = [NS1, NS2, NS3];
export const NETZ_DATA = { ns1, ns2, ns3 };
