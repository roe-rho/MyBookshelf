// Durchgerechnete Beispiele: Netzwerk mit periodischer Anregung (Vorlesung Teil 2, Folien 58–78).
// Schema der Vorlesung (Folie 71): Fourier-Reihe → Frequenzgang → Reaktion je Harmonische → Überlagerung.
import { S, tn, tq } from './tex.js';
import { C, cadd, cdiv, cmul, cabs, carg, deg } from './core.js';
import { W, dot, term, res, cap, ind, src, uArrow, iArrow, lab, txt, svg } from './schem.js';
import { sigFig, specFig, planeFig, part } from './figs.js';

const PI = Math.PI;
const mod = (t, T) => ((t % T) + T) % T;
const polar = (z) => ({ r: cabs(z), p: deg(carg(z)) });

// ---------------------------------------------------------------- FA1 Rechteck am RC-Tiefpass
const fa1 = (() => {
  const U0 = 5, T = 2e-3, w = (2 * PI) / T, R = 1e3, Cc = 0.5e-6, RC = R * Cc;
  const b = (k) => (k % 2 ? (4 * U0) / (k * PI) : 0);
  const G = (k) => cdiv(C(1), C(1, k * w * RC));
  const out = (k) => b(k) * cabs(G(k));
  const ph = (k) => deg(carg(G(k)));
  const uin = (t) => (mod(t, T) < T / 2 ? U0 : -U0);
  const yN = (N, t) => { let s = 0; for (let k = 1; k <= N; k += 2) s += out(k) * Math.sin(k * w * t + carg(G(k))); return s; };
  return { U0, T, w, R, Cc, RC, wRC: w * RC, b, G, out, ph, uin, yN, G1: cabs(G(1)), G3: cabs(G(3)), G5: cabs(G(5)),
    p1: ph(1), p3: ph(3), p5: ph(5), A1: out(1), A3: out(3), A5: out(5), peakExact: U0 * Math.tanh(T / (4 * RC)), peak199: yN(199, T / 2) };
})();

const rcFig = (hl) => svg(330, 200,
  part(hl, 'src', src(40, 45, 165, 'ac') + uArrow(14, 80, 14, 130, 'u', 'E', { left: true })) +
  W([40, 45], [80, 45]) + part(hl, 'R', res(80, 45, 160, 45, 'R') + lab(120, 31, 'R')) + W([160, 45], [210, 45]) +
  part(hl, 'C', cap(210, 45, 210, 165, 'C') + lab(232, 110, 'C', '', { anchor: 'start' })) +
  W([210, 45], [290, 45]) + term(290, 45) + W([210, 165], [290, 165]) + term(290, 165) + W([40, 165], [210, 165]) +
  dot(210, 45) + dot(210, 165) + part(hl, 'out', uArrow(290, 62, 290, 148, 'u', 'A')));

const FA1 = {
  id: 'fa1', topic: 'analyse', title: 'Rechteckspannung am RC-Tiefpass', src: 'Teil 2, Folien 58–78 (Schema Folie 71)',
  task: S`<p>Die Rechteckspannung aus Beispiel 1 der Fourier-Reihen ($\pm${tq(fa1.U0, 'V')}$, $T = ${tq(fa1.T, 's')}$) liegt am RC-Tiefpass mit $R = ${tq(fa1.R, 'Ω')}$ und $C = ${tq(fa1.Cc, 'F')}$.</p>
  <p>(a) Stellen Sie den Frequenzgang $\underline G(j\omega) = \underline U_A/\underline U_E$ auf. (b) Berechnen Sie Amplitude und Phase der Grundschwingung und der 3. und 5. Harmonischen am Ausgang. (c) Wie sieht $u_A(t)$ aus?</p>`,
  fig: (hl) => {
    if (hl.view === 'spec') return specFig({ kmax: 9, unit: 'V', G: (k) => cabs(fa1.G(k)), Glabel: '|G(jkω)| (rechte Achse)', rows: [{ label: 'Eingang A_k', cls: 'c1', A: fa1.b }, { label: 'Ausgang A_k·|G|', cls: 'c2', A: fa1.out }] }, hl);
    if (hl.view === 'time') return sigFig({ f: fa1.uin, T: fa1.T, ylo: -7, yhi: 7, name: 'u_E(t)', partial: fa1.yN }, hl);
    return `<figure class="xfig">${rcFig(hl)}</figure>`;
  },
  hl0: {},
  steps: [
    { h: 'Schema der Vorlesung', hl: { els: [] },
      why: 'Das Netzwerk ist linear. Deshalb darf man jede Harmonische einzeln durchschicken und die Ergebnisse addieren (Superposition, Folie 58). Das funktioniert nur im eingeschwungenen Zustand.',
      work: S`<ol><li>$u_E(t)$ als Fourier-Reihe schreiben.</li><li>Frequenzgang $\underline G(j\omega)$ des Netzwerks aufstellen.</li><li>Für jede Spektralfrequenz $k\omega$: Amplitude mal $|\underline G|$, Phase plus $\angle\underline G$.</li><li>Alle Teilreaktionen überlagern.</li></ol>` },
    { h: 'Schritt 1: Fourier-Reihe der Anregung', hl: { view: 'spec', rows: [0], k: [1, 3, 5] },
      why: 'Die Reihe ist schon bekannt (ungerade, Halbwelle). Nur ungerade k kommen vor, also muss man auch nur dort den Frequenzgang auswerten.',
      work: S`\[ u_E(t) = \sum_{k=1,3,5,\dots}\frac{4U_0}{k\pi}\sin(k\omega t),\qquad \omega = ${tn(fa1.w)}\,\text{s}^{-1} \]
      $A_1 = ${tq(fa1.b(1), 'V')}$, $A_3 = ${tq(fa1.b(3), 'V')}$, $A_5 = ${tq(fa1.b(5), 'V')}$.` },
    { h: 'Schritt 2: Frequenzgang aus dem Spannungsteiler', hl: { els: ['R', 'C', 'out'] },
      why: 'Ohne Last am Ausgang fließt durch R und C derselbe Strom: Spannungsteiler. Die Kondensator-Impedanz ist 1/(jωC).',
      work: S`\[ \underline G(j\omega) = \frac{\frac{1}{j\omega C}}{R + \frac{1}{j\omega C}} = \frac{1}{1 + j\omega RC},\qquad RC = ${tq(fa1.RC, 's')} \]
      \[ |\underline G| = \frac{1}{\sqrt{1 + (\omega RC)^2}},\qquad \angle\underline G = -\arctan(\omega RC) \]` },
    { h: 'Betragsgang über den Spektrallinien', hl: { view: 'spec', rows: [0], showG: true, k: [1, 3, 5] },
      why: 'Der Tiefpass lässt kleine Frequenzen durch und dämpft große. Die rote Kurve zeigt, mit welchem Faktor jede Linie multipliziert wird.',
      work: S`Grenzfrequenz $\omega_g = 1/RC = ${tn(1 / fa1.RC)}\,\text{s}^{-1}$ liegt knapp unter der Grundschwingung ($\omega RC = ${tn(fa1.wRC)} = \pi/2$).` },
    { h: 'Schritt 3a: Grundschwingung k = 1', hl: { view: 'spec', showG: true, k: [1] },
      why: 'Für jede Linie wird G bei genau ihrer Frequenz kω eingesetzt. Bei k = 1 ist ωRC = π/2.',
      work: S`\[ |\underline G(j\omega)| = \frac{1}{\sqrt{1+(\pi/2)^2}} = ${tn(fa1.G1)},\qquad \angle\underline G = ${tn(fa1.p1)}^\circ \]
      \[ A_{1,A} = ${tn(fa1.b(1))}\,\text{V}\cdot${tn(fa1.G1)} = ${tq(fa1.A1, 'V')} \]` },
    { h: 'Schritt 3b: k = 3 und k = 5', hl: { view: 'spec', showG: true, rows: [0, 1], k: [3, 5] },
      why: 'Die Oberschwingungen sind am Eingang schon kleiner (1/k) und werden zusätzlich stärker gedämpft (etwa 1/k). Am Ausgang fallen sie deshalb ungefähr mit 1/k².',
      work: S`<table class="tab"><thead><tr><th>$k$</th><th>$k\omega RC$</th><th>$|\underline G|$</th><th>$\angle\underline G$</th><th>$A_{k,A}$</th></tr></thead><tbody>
      <tr><td>1</td><td>${tn(fa1.wRC)}</td><td>${tn(fa1.G1)}</td><td>${tn(fa1.p1)}°</td><td>${tq(fa1.A1, 'V')}</td></tr>
      <tr><td>3</td><td>${tn(3 * fa1.wRC)}</td><td>${tn(fa1.G3)}</td><td>${tn(fa1.p3)}°</td><td>${tq(fa1.A3, 'V')}</td></tr>
      <tr><td>5</td><td>${tn(5 * fa1.wRC)}</td><td>${tn(fa1.G5)}</td><td>${tn(fa1.p5)}°</td><td>${tq(fa1.A5, 'V')}</td></tr></tbody></table>` },
    { h: 'Ausgangsspektrum', hl: { view: 'spec', rows: [0, 1], k: [1, 3, 5] },
      why: 'Vergleich Eingang (schwarz) und Ausgang (blau): Die Grundschwingung dominiert am Ausgang. Deshalb sieht u_A schon fast sinusförmig aus.',
      work: S`Verhältnis $A_{3,A}/A_{1,A} = ${tn(fa1.A3 / fa1.A1)}$ (am Eingang: $1/3$).` },
    { h: 'Schritt 4: Überlagerung, nur Grundschwingung', hl: { view: 'time', sum: 1, sumLabel: 'u_A bis k = 1' },
      why: 'Die Teilreaktionen werden mit ihrer Phase addiert. Die Phase verschiebt jede Linie nach rechts (Verzögerung).',
      work: S`\[ u_A(t) \approx ${tn(fa1.A1)}\,\text{V}\,\sin(\omega t ${tn(fa1.p1)}^\circ) \]` },
    { h: 'Überlagerung bis k = 5', hl: { view: 'time', sum: 5, sumLabel: 'u_A bis k = 5' },
      why: 'Die 3. und 5. Harmonische machen aus dem Sinus die bekannte Lade-Entlade-Kurve des RC-Glieds.',
      work: S`\[ u_A(t) \approx \sum_{k=1,3,5} A_{k,A}\,\sin\big(k\omega t + \angle\underline G(jk\omega)\big) \]` },
    { h: 'Kontrolle im Zeitbereich', hl: { view: 'time', sum: 99, sumLabel: 'u_A bis k = 99', mark: [{ t: fa1.T / 2, y: fa1.peakExact, label: 'U₀·tanh(T/4RC)' }] },
      why: 'Eine unabhängige Kontrolle: Im eingeschwungenen Zustand lädt und entlädt C abwechselnd. Der Scheitelwert dieser e-Funktionen ist U₀·tanh(T/(4RC)). Die Reihe muss denselben Wert treffen.',
      work: S`\[ \hat u_A = U_0\tanh\frac{T}{4RC} = ${tn(fa1.U0)}\,\text{V}\cdot\tanh(1) = ${tq(fa1.peakExact, 'V')} \]
      Reihe bis $k = 199$ bei $t = T/2$: $${tq(fa1.peak199, 'V')}$ ✓.` },
  ],
  result: S`\[ \underline G = \frac{1}{1+j\omega RC};\quad A_{1,A} = ${tq(fa1.A1, 'V')}\;(${tn(fa1.p1)}^\circ),\; A_{3,A} = ${tq(fa1.A3, 'V')}\;(${tn(fa1.p3)}^\circ),\; A_{5,A} = ${tq(fa1.A5, 'V')}\;(${tn(fa1.p5)}^\circ) \]`,
};

// ---------------------------------------------------------------- FA2 Netzwerk als DGL, Ortskurve, Effektivwert
const fa2 = (() => {
  const tau = 1e-3, w = 1000, U0 = 4, U1 = 6, U3 = 2;
  const G = (wx) => cdiv(C(0, wx * tau), C(1, wx * tau));
  const g1 = polar(G(w)), g3 = polar(G(3 * w));
  const A1 = U1 * g1.r, A3 = U3 * g3.r;
  const T = (2 * PI) / w;
  const uE = (t) => U0 + U1 * Math.cos(w * t) + U3 * Math.sin(3 * w * t);
  const uA = (t) => A1 * Math.cos(w * t + (g1.p * PI) / 180) + A3 * Math.sin(3 * w * t + (g3.p * PI) / 180);
  const effE = Math.sqrt(U0 ** 2 + U1 ** 2 / 2 + U3 ** 2 / 2);
  const effA = Math.sqrt(A1 ** 2 / 2 + A3 ** 2 / 2);
  const curve = Array.from({ length: 241 }, (_, i) => { const z0 = G(10 ** (-3 + (i / 240) * 6) / tau); return [z0.re, z0.im]; });
  return { tau, w, U0, U1, U3, G, g1, g3, A1, A3, T, uE, uA, effE, effA, curve, G1: G(w), G3: G(3 * w) };
})();

const blockFig = (hl) => `<figure class="xfig"><div class="blockfig${(hl.els || []).includes('box') ? ' hl' : ''}"><span class="bio">$u_E(t)$ →</span><span class="bbox">$\\tau\\,\\dot u_A + u_A = \\tau\\,\\dot u_E$<br><small>$\\tau = 1\\,\\text{ms}$</small></span><span class="bio">→ $u_A(t)$</span></div></figure>`;
const fa2Plane = (hl) => planeFig({
  R: 1.15, W: 420, H: 300, cx: 70, cy: 250, curve: fa2.curve,
  items: [
    { id: 'g1', z: fa2.G1, label: 'G(jω₁)', cls: 'b' },
    { id: 'g3', z: fa2.G3, label: 'G(j3ω₁)', cls: 'c' },
    { id: 'w0', z: C(0), kind: 'pt', label: 'ω = 0', dy: 16 },
    { id: 'wi', z: C(1), kind: 'pt', label: 'ω → ∞', dy: 16 },
  ] }, hl);

const FA2 = {
  id: 'fa2', topic: 'analyse', title: 'Netzwerk als DGL: Ortskurve, Ausgang und Effektivwert', figTex: true, src: 'Teil 2, Folien 59–71; Klausur SS 2026 A1',
  task: S`<p>Ein Netzwerk wird durch $\tau\,\dot u_A + u_A = \tau\,\dot u_E$ mit $\tau = ${tq(fa2.tau, 's')}$ beschrieben. Am Eingang liegt
  \[ u_E(t) = ${tn(fa2.U0)}\,\text{V} + ${tn(fa2.U1)}\,\text{V}\cos(\omega_1 t) + ${tn(fa2.U3)}\,\text{V}\sin(3\omega_1 t),\qquad \omega_1 = ${tn(fa2.w)}\,\text{s}^{-1}. \]</p>
  <p>(a) Bestimmen Sie $\underline G(j\omega)$ und skizzieren Sie die Ortskurve. (b) Berechnen Sie $u_A(t)$. (c) Berechnen Sie die Effektivwerte von $u_E$ und $u_A$.</p>`,
  fig: (hl) => {
    if (hl.view === 'plane') return fa2Plane(hl);
    if (hl.view === 'spec') return specFig({ kmax: 4, unit: 'V', rows: [{ label: 'Eingang', cls: 'c1', A: (k) => [fa2.U0, fa2.U1, 0, fa2.U3, 0][k] }, { label: 'Ausgang', cls: 'c2', A: (k) => [0, fa2.A1, 0, fa2.A3, 0][k] }] }, hl);
    if (hl.view === 'time') return sigFig({ f: fa2.uE, T: fa2.T, t0: 0, t1: 2 * fa2.T, ylo: -8, yhi: 13, name: 'u_E(t)', partial: (N, t) => fa2.uA(t) }, hl);
    return blockFig(hl);
  },
  steps: [
    { h: 'Von der DGL zum Frequenzgang', hl: { els: ['box'] },
      why: 'Im eingeschwungenen Zustand ist jede Größe ein Zeiger mal e^{jωt}. Ableiten heißt dann: mit jω multiplizieren. So wird aus der DGL eine algebraische Gleichung.',
      work: S`\[ \tfrac{d}{dt} \;\to\; j\omega:\qquad j\omega\tau\,\underline U_A + \underline U_A = j\omega\tau\,\underline U_E \]
      \[ \underline G(j\omega) = \frac{\underline U_A}{\underline U_E} = \frac{j\omega\tau}{1 + j\omega\tau}\qquad\text{(Hochpass)} \]` },
    { h: 'Ortskurve zeichnen', hl: { view: 'plane', curve: true, show: ['w0', 'wi'] },
      why: 'Die Ortskurve zeigt Betrag (Länge) und Phase (Winkel) für alle Frequenzen auf einmal (Folie 65). Zwei Grenzwerte und ein Punkt reichen zum Skizzieren.',
      work: S`$\omega = 0$: $\underline G = 0$. $\;\omega\to\infty$: $\underline G \to 1$. $\;\omega\tau = 1$: $\underline G = \frac{j}{1+j} = 0{,}5 + j\,0{,}5$. Dazwischen liegt ein Halbkreis um $0{,}5$ mit Radius $0{,}5$.` },
    { h: 'Gleichanteil: G(0) = 0', hl: { view: 'spec', k: [0] },
      why: 'Der Gleichanteil ist die Harmonische mit k = 0. Ein Hochpass sperrt ihn komplett: G(0) = 0. Rechnung über die DGL: Bei konstanten Größen ist u̇ = 0, also u_A = 0.',
      work: S`\[ a_{0,A} = a_{0,E}\cdot\underline G(0) = ${tn(fa2.U0)}\,\text{V}\cdot 0 = 0 \]` },
    { h: 'Grundschwingung ω₁', hl: { view: 'plane', curve: true, on: ['g1'], show: ['g1', 'w0', 'wi'] },
      why: 'Den Zeiger G(jω₁) liest man direkt aus der Ortskurve: Länge = Faktor für die Amplitude, Winkel = Phasenvorlauf.',
      work: S`\[ \underline G(j\omega_1) = \frac{j\cdot 1}{1 + j\cdot 1} = ${tn(fa2.g1.r)}\,\angle\,${tn(fa2.g1.p)}^\circ \]
      \[ \hat u_{A,1} = ${tn(fa2.U1)}\,\text{V}\cdot${tn(fa2.g1.r)} = ${tq(fa2.A1, 'V')},\qquad \varphi = +${tn(fa2.g1.p)}^\circ \]` },
    { h: '3. Harmonische 3ω₁', hl: { view: 'plane', curve: true, on: ['g3'], show: ['g1', 'g3', 'w0', 'wi'] },
      why: 'Höhere Frequenz → Punkt weiter rechts auf dem Halbkreis: Der Hochpass lässt sie fast ungedämpft durch, die Phase wird kleiner.',
      work: S`\[ \underline G(j3\omega_1) = \frac{j3}{1 + j3} = ${tn(fa2.g3.r)}\,\angle\,${tn(fa2.g3.p)}^\circ,\qquad \hat u_{A,3} = ${tn(fa2.U3)}\,\text{V}\cdot${tn(fa2.g3.r)} = ${tq(fa2.A3, 'V')} \]` },
    { h: 'Spektren vergleichen', hl: { view: 'spec', k: [0, 1, 3] },
      why: 'Am Ausgang fehlt der Gleichanteil; die 3. Harmonische hat relativ an Gewicht gewonnen. Die Funktion (cos oder sin) bleibt bei jeder Linie erhalten, nur Amplitude und Phase ändern sich.',
      work: S`Eingang: $${tn(fa2.U0)}$ / $${tn(fa2.U1)}$ / $${tn(fa2.U3)}$ V. Ausgang: $0$ / $${tn(fa2.A1)}$ / $${tn(fa2.A3)}$ V.` },
    { h: 'Überlagern: u_A(t)', hl: { view: 'time', sum: 1, sumLabel: 'u_A(t)' },
      why: 'Jede Teilreaktion behält ihre Funktion und bekommt Faktor und Phase. Zum Schluss addieren.',
      work: S`\[ u_A(t) = ${tn(fa2.A1)}\,\text{V}\cos(\omega_1 t + ${tn(fa2.g1.p)}^\circ) + ${tn(fa2.A3)}\,\text{V}\sin(3\omega_1 t + ${tn(fa2.g3.p)}^\circ) \]` },
    { h: 'Effektivwerte', hl: { view: 'spec', k: [0, 1, 3] },
      why: 'Verschiedene Frequenzen sind orthogonal (Folie 20): Ihre Leistungen addieren sich, nicht die Spannungen. Gleichanteil zählt voll, jede Sinusamplitude mit Û²/2.',
      work: S`\[ U_{E} = \sqrt{a_0^2 + \sum\tfrac{A_k^2}{2}} = \sqrt{${tn(fa2.U0 ** 2)} + \tfrac{${tn(fa2.U1 ** 2)}}{2} + \tfrac{${tn(fa2.U3 ** 2)}}{2}}\,\text{V} = ${tq(fa2.effE, 'V')} \]
      \[ U_{A} = \sqrt{\tfrac{${tn(fa2.A1)}^2}{2} + \tfrac{${tn(fa2.A3)}^2}{2}}\,\text{V} = ${tq(fa2.effA, 'V')} \]` },
  ],
  result: S`\[ \underline G = \frac{j\omega\tau}{1+j\omega\tau};\quad u_A(t) = ${tn(fa2.A1)}\,\text{V}\cos(\omega_1 t + ${tn(fa2.g1.p)}^\circ) + ${tn(fa2.A3)}\,\text{V}\sin(3\omega_1 t + ${tn(fa2.g3.p)}^\circ);\quad U_E = ${tq(fa2.effE, 'V')},\; U_A = ${tq(fa2.effA, 'V')} \]`,
};

// ---------------------------------------------------------------- FA3 RL-Reihenschaltung, Strom, Effektivwert, Wirkleistung
const fa3 = (() => {
  const R = 10, f = 50, w = 2 * PI * f, XL = 10, L = XL / w, U0 = 10, U1 = 8, U3 = 3;
  const Z = (k) => C(R, k * XL);
  const I0 = U0 / R;
  const I1 = U1 / cabs(Z(1)), I3 = U3 / cabs(Z(3));
  const p1 = -deg(carg(Z(1))), p3 = -deg(carg(Z(3)));
  const Ieff = Math.sqrt(I0 ** 2 + I1 ** 2 / 2 + I3 ** 2 / 2);
  const Ueff = Math.sqrt(U0 ** 2 + U1 ** 2 / 2 + U3 ** 2 / 2);
  const P = Ieff ** 2 * R;
  const Psum = U0 * I0 + ((U1 * I1) / 2) * Math.cos((p1 * PI) / 180) + ((U3 * I3) / 2) * Math.cos((p3 * PI) / 180);
  const T = 1 / f;
  const i = (t) => I0 + I1 * Math.sin(w * t + (p1 * PI) / 180) + I3 * Math.sin(3 * w * t + (p3 * PI) / 180);
  const iN = (N, t) => I0 + (N >= 1 ? I1 * Math.sin(w * t + (p1 * PI) / 180) : 0) + (N >= 3 ? I3 * Math.sin(3 * w * t + (p3 * PI) / 180) : 0);
  return { R, f, w, XL, L, U0, U1, U3, Z, I0, I1, I3, p1, p3, Ieff, Ueff, P, Psum, S: Ueff * Ieff, lam: P / (Ueff * Ieff), T, i, iN, Z1: cabs(Z(1)), Z3: cabs(Z(3)) };
})();

const rlFig = (hl) => svg(330, 200,
  part(hl, 'src', src(40, 45, 165, 'ac') + uArrow(14, 80, 14, 130, 'u', '', { left: true })) +
  W([40, 45], [90, 45]) + part(hl, 'i', iArrow(70, 45, 'r', 'i', '')) + part(hl, 'R', res(90, 45, 170, 45, 'R') + lab(130, 31, 'R')) + W([170, 45], [250, 45]) +
  part(hl, 'L', ind(250, 45, 250, 165, 'L') + lab(272, 110, 'L', '', { anchor: 'start' })) + W([40, 165], [250, 165]));

const FA3 = {
  id: 'fa3', topic: 'analyse', title: 'Mischspannung an RL: Strom, Effektivwert, Wirkleistung', src: 'Teil 2, Folien 58–71',
  task: S`<p>An der Reihenschaltung aus $R = ${tq(fa3.R, 'Ω')}$ und $L = ${tq(fa3.L, 'H')}$ liegt
  \[ u(t) = ${tn(fa3.U0)}\,\text{V} + ${tn(fa3.U1)}\,\text{V}\sin(\omega t) + ${tn(fa3.U3)}\,\text{V}\sin(3\omega t),\qquad f = ${tn(fa3.f)}\,\text{Hz}. \]</p>
  <p>(a) Berechnen Sie $i(t)$. (b) Berechnen Sie die Effektivwerte $U$ und $I$. (c) Berechnen Sie die Wirkleistung $P$ auf zwei Wegen.</p>`,
  fig: (hl) => {
    if (hl.view === 'spec') return specFig({ kmax: 4, unit: 'A', rows: [{ label: 'Strom Î_k (I₀ bei k = 0)', cls: 'c2', A: (k) => [fa3.I0, fa3.I1, 0, fa3.I3, 0][k] }] }, hl);
    if (hl.view === 'time') return sigFig({ f: fa3.i, T: fa3.T, t0: 0, t1: 2 * fa3.T, ylo: 0, yhi: 1.8, unit: 'A', name: 'i(t)', partial: fa3.iN }, hl);
    return `<figure class="xfig">${rlFig(hl)}</figure>`;
  },
  steps: [
    { h: 'Zerlegen: drei Quellen in Reihe', hl: { els: ['src'] },
      why: 'Die Mischspannung ist schon eine Fourier-Reihe. Jeder Summand wirkt wie eine eigene Quelle; das RL-Glied ist linear, also Superposition.',
      work: S`$u = U_0 + \hat u_1\sin\omega t + \hat u_3\sin 3\omega t$ mit $\omega = ${tn(fa3.w)}\,\text{s}^{-1}$, $\omega L = ${tq(fa3.XL, 'Ω')}$.` },
    { h: 'Gleichanteil: Spule ist Kurzschluss', hl: { els: ['R', 'i'] },
      why: 'Bei ω = 0 ist die Impedanz der Spule jωL = 0. Den Gleichstrom begrenzt nur R.',
      work: S`\[ I_0 = \frac{U_0}{R} = \frac{${tn(fa3.U0)}\,\text{V}}{${tn(fa3.R)}\,\Omega} = ${tq(fa3.I0, 'A')} \]` },
    { h: 'Grundschwingung: Z bei ω', hl: { els: ['R', 'L', 'i'] },
      why: 'Für jede Frequenz eine eigene Impedanz. Der Strom eilt der Spannung um den Winkel von Z nach.',
      work: S`\[ \underline Z_1 = R + j\omega L = (${tn(fa3.R)} + j\,${tn(fa3.XL)})\,\Omega = ${tn(fa3.Z1)}\,\Omega\angle 45^\circ \]
      \[ \hat i_1 = \frac{${tn(fa3.U1)}\,\text{V}}{${tn(fa3.Z1)}\,\Omega} = ${tq(fa3.I1, 'A')},\qquad \varphi_1 = ${tn(fa3.p1)}^\circ \]` },
    { h: '3. Harmonische: Z bei 3ω', hl: { els: ['L'] },
      why: 'Der Blindwiderstand der Spule wächst mit k: 3ωL = 30 Ω. Oberschwingungen im Strom werden deshalb stärker gedämpft als in der Spannung.',
      work: S`\[ \underline Z_3 = R + j3\omega L = (${tn(fa3.R)} + j\,${tn(3 * fa3.XL)})\,\Omega = ${tn(fa3.Z3)}\,\Omega\angle ${tn(-fa3.p3)}^\circ \]
      \[ \hat i_3 = \frac{${tn(fa3.U3)}\,\text{V}}{${tn(fa3.Z3)}\,\Omega} = ${tq(fa3.I3, 'A')},\qquad \varphi_3 = ${tn(fa3.p3)}^\circ \]` },
    { h: 'Stromspektrum', hl: { view: 'spec', k: [0, 1, 3] },
      why: 'Im Strom ist die 3. Harmonische relativ viel kleiner als in der Spannung: Spannung 3/8, Strom nur noch etwa 1/6 der Grundschwingung.',
      work: S`$I_0 = ${tq(fa3.I0, 'A')}$, $\hat i_1 = ${tq(fa3.I1, 'A')}$, $\hat i_3 = ${tq(fa3.I3, 'A')}$.` },
    { h: 'i(t) zusammensetzen', hl: { view: 'time', sum: 3, sumLabel: 'Summe' },
      why: 'Zeitfunktionen addieren, jeweils mit der eigenen Phase. Der Gleichanteil hebt alles an.',
      work: S`\[ i(t) = ${tn(fa3.I0)}\,\text{A} + ${tn(fa3.I1)}\,\text{A}\sin(\omega t ${tn(fa3.p1)}^\circ) + ${tn(fa3.I3)}\,\text{A}\sin(3\omega t ${tn(fa3.p3)}^\circ) \]` },
    { h: 'Effektivwerte', hl: { view: 'spec', k: [0, 1, 3] },
      why: 'Effektivwert = Wurzel aus der Summe der Quadrate (Gleichanteil voll, Scheitelwerte durch √2). Die Phasen spielen keine Rolle.',
      work: S`\[ I = \sqrt{${tn(fa3.I0)}^2 + \tfrac{${tn(fa3.I1)}^2}{2} + \tfrac{${tn(fa3.I3)}^2}{2}}\,\text{A} = ${tq(fa3.Ieff, 'A')},\qquad U = \sqrt{${tn(fa3.U0 ** 2)} + \tfrac{${tn(fa3.U1 ** 2)}}{2} + \tfrac{${tn(fa3.U3 ** 2)}}{2}}\,\text{V} = ${tq(fa3.Ueff, 'V')} \]` },
    { h: 'Wirkleistung auf zwei Wegen', hl: { els: ['R'] },
      why: 'Leistung entsteht nur im Widerstand, also P = I²R. Gegenprobe: Nur Spannung und Strom gleicher Frequenz liefern Wirkleistung; gemischte Produkte mitteln sich weg.',
      work: S`\[ P = I^2R = ${tn(fa3.Ieff)}^2\cdot${tn(fa3.R)}\,\Omega = ${tq(fa3.P, 'W')} \]
      \[ P = U_0I_0 + \tfrac{\hat u_1\hat i_1}{2}\cos 45^\circ + \tfrac{\hat u_3\hat i_3}{2}\cos ${tn(-fa3.p3)}^\circ = ${tq(fa3.Psum, 'W')}\;✓ \]
      Leistungsfaktor $\lambda = P/(UI) = ${tn(fa3.lam)}$.` },
  ],
  result: S`\[ i(t) = ${tn(fa3.I0)}\,\text{A} + ${tn(fa3.I1)}\,\text{A}\sin(\omega t ${tn(fa3.p1)}^\circ) + ${tn(fa3.I3)}\,\text{A}\sin(3\omega t ${tn(fa3.p3)}^\circ);\quad I = ${tq(fa3.Ieff, 'A')},\; U = ${tq(fa3.Ueff, 'V')},\; P = ${tq(fa3.P, 'W')} \]`,
};

export const EX_ANALYSE = [FA1, FA2, FA3];
export const ANALYSE_DATA = { fa1, fa2, fa3 };
