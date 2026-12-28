// Durchgerechnete Beispiele: Fourier-Reihe (Vorlesung Teil 2, Folien 7–57 und 111–122).
// Alle Zahlen werden hier gerechnet; tests/examples.test.js rechnet sie unabhängig nach.
import { S, tn, tq } from './tex.js';
import { C, cabs, carg, deg } from './core.js';
import { sigFig, specFig } from './figs.js';

const PI = Math.PI;
const mod = (t, T) => ((t % T) + T) % T;

// ---------------------------------------------------------------- FR1 Rechteck, ungerade, Halbwelle
const fr1 = (() => {
  const U0 = 5, T = 2e-3, w = (2 * PI) / T;
  const u = (t) => (mod(t, T) < T / 2 ? U0 : -U0);
  const b = (k) => (k % 2 ? (4 * U0) / (k * PI) : 0);
  const partial = (N, t) => { let s = 0; for (let k = 1; k <= N; k += 2) s += b(k) * Math.sin(k * w * t); return s; };
  // Überschwinger der Teilsumme N = 25 direkt nach dem Sprung (Gibbs)
  let peak = 0;
  for (let i = 1; i <= 4000; i++) peak = Math.max(peak, partial(25, (i / 4000) * (T / 4)));
  return { U0, T, w, u, b, partial, b1: b(1), b3: b(3), b5: b(5), peak25: peak, over: (peak - U0) / (2 * U0) };
})();

const FR1 = {
  id: 'fr1', topic: 'fourier', title: 'Rechteckspannung: ungerade mit Halbwellensymmetrie', src: 'Teil 2, Folien 7–20 und 31–37',
  task: S`<p>Die Rechteckspannung springt zwischen $+U_0$ und $-U_0$ mit $U_0 = ${tq(fr1.U0, 'V')}$ und der Periodendauer $T = ${tq(fr1.T, 's')}$ (bei $t=0$ von $-U_0$ auf $+U_0$).</p>
  <p>(a) Bestimmen Sie die Fourier-Koeffizienten $a_0$, $a_k$, $b_k$. (b) Geben Sie die Amplituden der ersten drei von null verschiedenen Harmonischen an. (c) Skizzieren Sie, wie die Teilsummen die Rechteckspannung annähern.</p>`,
  fig: (hl) => (hl.view === 'spec'
    ? specFig({ kmax: 9, unit: 'V', rows: [{ label: 'Amplitude A_k = |b_k|', cls: 'c2', A: fr1.b }] }, hl)
    : sigFig({ f: fr1.u, T: fr1.T, ylo: -7.5, yhi: 7.5, name: 'u(t)', partial: fr1.partial, harm: (k, t) => fr1.b(k) * Math.sin(k * fr1.w * t) }, hl)),
  steps: [
    { h: 'Periode ablesen', hl: { period: [0, fr1.T] },
      why: 'Jedes Koeffizienten-Integral läuft über genau eine Periode, und die Kreisfrequenz steckt in jedem Sinus und Kosinus. Ohne T geht nichts.',
      work: S`Eine volle Wiederholung dauert $T = ${tq(fr1.T, 's')}$:
      \[ \omega = \frac{2\pi}{T} = \frac{2\pi}{${tq(fr1.T, 's')}} = ${tn(fr1.w)}\,\text{s}^{-1} \]
      Für später: $\omega\cdot\tfrac T2 = \pi$ und $\omega T = 2\pi$.` },
    { h: 'Gleichanteil a₀ als Mittelwert', hl: { area: [0, fr1.T], period: [0, fr1.T] },
      why: 'a₀ ist der zeitliche Mittelwert (Folie 10). Man muss ihn nicht integrieren, wenn man die Flächen sieht: Blau über null und Orange unter null sind gleich groß.',
      work: S`\[ a_0 = \frac1T\int_0^T u(t)\,dt = \frac1T\Big(U_0\cdot\tfrac T2 - U_0\cdot\tfrac T2\Big) = 0 \]` },
    { h: 'Symmetrie 1: ungerade Funktion', hl: { odd: true, ghost: { fn: (t) => -fr1.u(-t), label: '−u(−t)' } },
      why: 'Kosinus ist gerade, Sinus ungerade (Folie 31). Eine ungerade Funktion lässt sich nur aus Sinus-Anteilen bauen. Wer das vorher prüft, spart die Hälfte der Integrale.',
      work: S`Dreht man die Kurve um den Ursprung (gestrichelt: $-u(-t)$), liegt sie wieder auf sich selbst: $u(-t) = -u(t)$.
      \[ \Rightarrow\quad a_k = 0\quad\text{für alle } k \]` },
    { h: 'Symmetrie 2: Halbwellensymmetrie', hl: { half: true },
      why: 'Wenn die zweite Halbperiode das Spiegelbild der ersten ist, löschen sich alle geraden Harmonischen aus (Folie 34). Das heißt: nur k = 1, 3, 5 … ausrechnen.',
      work: S`Um $T/2$ verschoben und gespiegelt (gestrichelt) ergibt sich dieselbe Kurve: $u(t + \tfrac T2) = -u(t)$.
      \[ \Rightarrow\quad b_{2n} = 0,\qquad \text{nur ungerade } k \]` },
    { h: 'Integral ansetzen: halbe Periode reicht', hl: { limits: [0, fr1.T / 2, '0', 'T/2'], integrand: { g: (t) => fr1.u(t) * Math.sin(fr1.w * t), a: 0, b: fr1.T / 2, label: 'u(t)·sin(ωt)' } },
      why: 'u ist ungerade und sin ist ungerade, das Produkt also gerade: Beide Hälften der Periode liefern gleich viel Fläche. Deshalb nur von 0 bis T/2 integrieren und mit 4/T statt 2/T multiplizieren (Folie 33).',
      work: S`\[ b_k = \frac2T\int_0^T u(t)\sin(k\omega t)\,dt = \frac4T\int_0^{T/2} U_0\,\sin(k\omega t)\,dt \]
      Im Bild ist der Integrand für $k=1$ gezeichnet: Die Fläche zwischen $0$ und $T/2$ ist komplett positiv.` },
    { h: 'Integrieren und Grenzen einsetzen', hl: { limits: [0, fr1.T / 2, '0', 'T/2'], integrand: { g: (t) => fr1.u(t) * Math.sin(3 * fr1.w * t), a: 0, b: fr1.T / 2, label: 'u(t)·sin(3ωt)' } },
      why: 'Die Stammfunktion von sin ist −cos. Mit ω·T/2 = π wird die obere Grenze zu cos(kπ) = (−1)^k. Dieser Schritt ist in jeder Klausur derselbe.',
      work: S`\[ b_k = \frac{4U_0}{T}\Big[-\frac{\cos(k\omega t)}{k\omega}\Big]_0^{T/2} = \frac{4U_0}{k\omega T}\big(1 - \cos k\pi\big) = \frac{2U_0}{k\pi}\big(1-(-1)^k\big) \]
      \[ b_k = \begin{cases} \dfrac{4U_0}{k\pi} & k \text{ ungerade}\\[4pt] 0 & k \text{ gerade}\end{cases} \]
      Für $k=3$ (Bild) heben sich zwei der drei Bögen auf, übrig bleibt ein Drittel der Fläche von $k=1$.` },
    { h: 'Zahlen und Spektrum', hl: { view: 'spec', k: [1, 3, 5] },
      why: 'Die Amplituden fallen mit 1/k. Das Linienspektrum (Folie 56) zeigt sofort, welche Harmonischen wichtig sind.',
      work: S`\[ b_1 = \frac{4\cdot${tn(fr1.U0)}\,\text{V}}{\pi} = ${tq(fr1.b1, 'V')},\quad b_3 = \frac{b_1}{3} = ${tq(fr1.b3, 'V')},\quad b_5 = \frac{b_1}{5} = ${tq(fr1.b5, 'V')} \]
      Weil $a_k = 0$, ist $A_k = \sqrt{a_k^2+b_k^2} = b_k$.` },
    { h: 'Teilsumme bis k = 1', hl: { sum: 1 },
      why: 'Jetzt wird die Reihe Schritt für Schritt zusammengesetzt. Die Grundschwingung allein hat schon die richtige Periode und das richtige Vorzeichen.',
      work: S`\[ u(t) \approx ${tn(fr1.b1)}\,\text{V}\cdot\sin(\omega t) \]` },
    { h: 'Teilsumme bis k = 3', hl: { sum: 3 },
      why: 'Die 3. Harmonische drückt die Kuppe in der Mitte herunter und steilt die Flanken auf.',
      work: S`\[ u(t) \approx ${tn(fr1.b1)}\,\text{V}\big(\sin\omega t + \tfrac13\sin 3\omega t\big) \]` },
    { h: 'Teilsumme bis k = 5', hl: { sum: 5 },
      why: 'Mit jeder weiteren Harmonischen wird das Dach flacher und die Flanke steiler.',
      work: S`\[ u(t) \approx \frac{4U_0}{\pi}\big(\sin\omega t + \tfrac13\sin 3\omega t + \tfrac15\sin 5\omega t\big) \]` },
    { h: 'Teilsumme bis k = 25: Gibbs-Überschwinger', hl: { sum: 25 },
      why: 'Die Reihe trifft das Rechteck immer besser, aber am Sprung bleibt ein Überschwinger von etwa 9 % der Sprunghöhe. Er wird schmaler, verschwindet aber nicht (gut zu wissen für Single-Choice-Fragen).',
      work: S`Spitze der Teilsumme: $${tq(fr1.peak25, 'V')}$, also $${tn(100 * fr1.over, 3)}\,\%$ der Sprunghöhe $2U_0$ über $U_0$.` },
  ],
  result: S`\[ u(t) = \frac{4U_0}{\pi}\sum_{k=1,3,5,\dots}\frac{\sin(k\omega t)}{k},\qquad a_0 = 0,\; a_k = 0,\; b_1 = ${tq(fr1.b1, 'V')},\; b_3 = ${tq(fr1.b3, 'V')},\; b_5 = ${tq(fr1.b5, 'V')} \]`,
};

// ---------------------------------------------------------------- FR2 gerade Pulsfolge mit Gleichanteil
const fr2 = (() => {
  const U0 = 10, T = 4e-3, tp = T / 4, w = (2 * PI) / T;
  const u = (t) => { const x = mod(t + T / 2, T) - T / 2; return Math.abs(x) < tp / 2 ? U0 : 0; };
  const a0 = (U0 * tp) / T;
  const a = (k) => ((2 * U0) / (k * PI)) * Math.sin((k * PI * tp) / T);
  const partial = (N, t) => { let s = a0; for (let k = 1; k <= N; k++) s += a(k) * Math.cos(k * w * t); return s; };
  return { U0, T, tp, w, u, a0, a, partial, a1: a(1), a2: a(2), a3: a(3), a4: a(4), a5: a(5) };
})();
const z = (x) => (Math.abs(x) < 1e-12 ? 0 : x);

const FR2 = {
  id: 'fr2', topic: 'fourier', title: 'Gerade Pulsfolge: Gleichanteil und Spaltfunktion', src: 'Teil 2, Folien 10–19, 31–33 und 56–57',
  task: S`<p>Eine Pulsfolge hat die Höhe $U_0 = ${tq(fr2.U0, 'V')}$, die Pulsbreite $t_p = ${tq(fr2.tp, 's')}$ und die Periodendauer $T = ${tq(fr2.T, 's')}$. Die Pulse liegen symmetrisch um $t = 0$.</p>
  <p>(a) Berechnen Sie $a_0$ und eine allgemeine Formel für $a_k$. (b) Geben Sie $a_1$ bis $a_5$ an. Welche Harmonische fehlt und warum?</p>`,
  fig: (hl) => (hl.view === 'spec'
    ? specFig({ kmax: 10, unit: 'V', rows: [{ label: 'Amplitude |a_k|  (a₀ bei k = 0)', cls: 'c2', A: (k) => (k === 0 ? fr2.a0 : z(fr2.a(k))) }] }, hl)
    : sigFig({ f: fr2.u, T: fr2.T, t0: -0.75 * fr2.T, t1: 1.25 * fr2.T, ylo: -11, yhi: 12, partial: fr2.partial, ticks: [[-fr2.T / 2, '−T/2'], [-fr2.tp / 2, '−tₚ/2'], [0, '0'], [fr2.tp / 2, 'tₚ/2'], [fr2.T / 2, 'T/2'], [fr2.T, 'T']] }, hl)),
  steps: [
    { h: 'Periode geschickt wählen', hl: { period: [-fr2.T / 2, fr2.T / 2] },
      why: 'Das Integral darf über jede volle Periode laufen. Liegt der Puls in der Mitte des Fensters (von −T/2 bis T/2), sieht man die Symmetrie sofort und die Grenzen werden einfach.',
      work: S`Fenster $-\tfrac T2 \le t \lt \tfrac T2$ mit $T = ${tq(fr2.T, 's')}$, $\omega = 2\pi/T = ${tn(fr2.w)}\,\text{s}^{-1}$. Im Fenster ist $u = U_0$ nur für $|t| \lt t_p/2$.` },
    { h: 'Symmetrie: gerade Funktion', hl: { even: true },
      why: 'Spiegelt man an der senkrechten Achse, bleibt die Kurve gleich. Eine gerade Funktion braucht keine Sinus-Anteile (Folie 32).',
      work: S`$u(-t) = u(t)\;\Rightarrow\; b_k = 0$ für alle $k$.` },
    { h: 'Keine Halbwellensymmetrie', hl: { half: true },
      why: 'Die gestrichelte Kurve −u(t+T/2) liegt nicht auf u(t). Also darf man die geraden k nicht streichen: Alle a_k müssen berechnet werden.',
      work: S`$u(t + \tfrac T2) \ne -u(t)$, außerdem hat $u$ einen Gleichanteil. Gerade und ungerade $k$ kommen beide vor.` },
    { h: 'Gleichanteil a₀', hl: { area: [-fr2.T / 2, fr2.T / 2], dc: fr2.a0 },
      why: 'Mittelwert = Fläche einer Periode geteilt durch T. Die Fläche ist ein Rechteck: Höhe U₀ mal Breite tₚ.',
      work: S`\[ a_0 = \frac1T\int_{-T/2}^{T/2}u\,dt = \frac{U_0\,t_p}{T} = \frac{${tn(fr2.U0)}\,\text{V}\cdot${tq(fr2.tp, 's')}}{${tq(fr2.T, 's')}} = ${tq(fr2.a0, 'V')} \]
      Die gestrichelte Linie im Bild ist dieser Mittelwert.` },
    { h: 'Integral für a_k ansetzen', hl: { limits: [0, fr2.tp / 2, '0', 'tₚ/2'], integrand: { g: (t) => fr2.u(t) * Math.cos(fr2.w * t), a: 0, b: fr2.tp / 2, label: 'u(t)·cos(ωt)' } },
      why: 'Gerade Funktion: halbe Periode und Faktor 4/T (Folie 33). Weil u zwischen tₚ/2 und T/2 null ist, schrumpft die obere Grenze auf tₚ/2.',
      work: S`\[ a_k = \frac4T\int_0^{T/2}u(t)\cos(k\omega t)\,dt = \frac4T\int_0^{t_p/2}U_0\cos(k\omega t)\,dt \]` },
    { h: 'Integrieren', hl: { limits: [0, fr2.tp / 2, '0', 'tₚ/2'], integrand: { g: (t) => fr2.u(t) * Math.cos(fr2.w * t), a: 0, b: fr2.tp / 2, label: 'u(t)·cos(ωt)' } },
      why: 'Stammfunktion von cos ist sin; an der unteren Grenze ist sin(0) = 0. Mit ωT = 2π wird der Vorfaktor zu 2U₀/(kπ).',
      work: S`\[ a_k = \frac{4U_0}{T}\Big[\frac{\sin(k\omega t)}{k\omega}\Big]_0^{t_p/2} = \frac{4U_0}{k\omega T}\sin\!\Big(\frac{k\omega t_p}{2}\Big) = \frac{2U_0}{k\pi}\,\sin\!\Big(k\pi\frac{t_p}{T}\Big) \]
      Mit $t_p/T = \tfrac14$: $\;a_k = \dfrac{${tn(2 * fr2.U0)}\,\text{V}}{k\pi}\,\sin\!\big(k\tfrac{\pi}{4}\big)$.` },
    { h: 'Koeffizienten ausrechnen', hl: { view: 'spec', k: [0, 1, 2, 3, 4, 5] },
      why: 'Das Spektrum hat Nullstellen, wo sin(kπ tₚ/T) = 0 ist. Bei tₚ = T/4 fällt jede 4. Harmonische weg. Das ist eine typische Single-Choice-Falle.',
      work: S`\[ a_1 = ${tq(fr2.a1, 'V')},\; a_2 = ${tq(fr2.a2, 'V')},\; a_3 = ${tq(fr2.a3, 'V')},\; a_4 = ${tn(z(fr2.a4))},\; a_5 = ${tq(fr2.a5, 'V')} \]
      $a_4 = 0$, weil $\sin(4\cdot\tfrac\pi4) = \sin\pi = 0$. Negatives $a_5$ heißt: Phase $180^\circ$, Amplitude $A_5 = |a_5|$.` },
    { h: 'Teilsumme a₀ + k = 1', hl: { sum: 1, dc: fr2.a0 },
      why: 'Gleichanteil plus Grundschwingung: schon der richtige Mittelwert und die Lage des Pulses.',
      work: S`\[ u(t) \approx ${tn(fr2.a0)}\,\text{V} + ${tn(fr2.a1)}\,\text{V}\cos(\omega t) \]` },
    { h: 'Teilsumme bis k = 3', hl: { sum: 3, dc: fr2.a0 },
      why: 'k = 2 und k = 3 machen den Puls schmaler und die Pause flacher.',
      work: S`\[ u(t) \approx a_0 + a_1\cos\omega t + a_2\cos 2\omega t + a_3\cos 3\omega t \]` },
    { h: 'Teilsumme bis k = 8', hl: { sum: 8, dc: fr2.a0 },
      why: 'k = 4 und k = 8 tragen nichts bei (Nullstellen des Spektrums). Die Form wird trotzdem deutlich rechteckiger.',
      work: S`Beiträge von $k = 4$ und $k = 8$ sind null, der Rest verschärft die Kanten.` },
    { h: 'Teilsumme bis k = 40', hl: { sum: 40, dc: fr2.a0 },
      why: 'Mit vielen Harmonischen liegt die Summe auf dem Puls, nur an den Sprüngen bleibt der Gibbs-Überschwinger.',
      work: S`Die Teilsumme trifft $u(t)$ bis auf die Sprungstellen. An einem Sprung liefert jede Fourier-Reihe den Mittelwert $\tfrac{U_0}{2}$.` },
  ],
  result: S`\[ u(t) = \frac{U_0 t_p}{T} + \sum_{k=1}^{\infty}\frac{2U_0}{k\pi}\sin\!\Big(k\pi\frac{t_p}{T}\Big)\cos(k\omega t),\quad a_0 = ${tq(fr2.a0, 'V')},\; a_1 = ${tq(fr2.a1, 'V')},\; a_4 = 0 \]`,
};

// ---------------------------------------------------------------- FR3 Rampe mit Pause, keine Symmetrie, komplexe Reihe
const fr3 = (() => {
  const U0 = 8, T = 1e-3, w = (2 * PI) / T;
  const u = (t) => { const x = mod(t, T); return x < T / 2 ? (2 * U0 * x) / T : 0; };
  const c = (k) => {
    if (k === 0) return C(U0 / 4);
    if (k % 2) return C((-U0 * 2) / (2 * PI * PI * k * k), (-U0 * k * PI) / (2 * PI * PI * k * k));
    return C(0, U0 / (2 * PI * k));
  };
  const partial = (N, t) => { let s = c(0).re; for (let k = 1; k <= N; k++) { const ck = c(k); s += 2 * (ck.re * Math.cos(k * w * t) - ck.im * Math.sin(k * w * t)); } return s; };
  const A = (k) => (k === 0 ? U0 / 4 : 2 * cabs(c(k)));
  return { U0, T, w, u, c, partial, A, c1: c(1), c2: c(2), c3: c(3), A1: A(1), A2: A(2), A3: A(3), phi1: deg(carg(c(1))) };
})();
const ctex = (z0, unit = 'V') => `(${tn(z0.re)} ${z0.im < 0 ? '-' : '+'} j\\,${tn(Math.abs(z0.im))})\\,\\text{${unit}}`;

const FR3 = {
  id: 'fr3', topic: 'fourier', title: 'Rampe mit Pause: komplexe Fourier-Reihe ohne Symmetrie', src: 'Teil 2, Folien 111–122 (komplexe Reihe), Klausur SS 2026 A1',
  task: S`<p>Die Spannung steigt in der ersten Halbperiode linear von $0$ auf $U_0 = ${tq(fr3.U0, 'V')}$ und ist in der zweiten Halbperiode null; $T = ${tq(fr3.T, 's')}$.</p>
  <p>(a) Prüfen Sie auf Symmetrien. (b) Berechnen Sie die komplexen Koeffizienten $\underline c_k$. Hinweis: $\int t\,e^{ct}dt = \frac{e^{ct}}{c^2}(ct-1)$. (c) Geben Sie $A_1$, $A_2$, $A_3$ an.</p>`,
  fig: (hl) => (hl.view === 'spec'
    ? specFig({ kmax: 8, unit: 'V', rows: [{ label: 'A_k = 2|c_k|  (a₀ bei k = 0)', cls: 'c2', A: fr3.A }] }, hl)
    : sigFig({ f: fr3.u, T: fr3.T, t0: -0.5 * fr3.T, t1: 1.5 * fr3.T, ylo: -9, yhi: 10, partial: fr3.partial }, hl)),
  steps: [
    { h: 'Periode und Abschnitte', hl: { period: [0, fr3.T] },
      why: 'Die Funktion ist stückweise definiert. Man braucht für jedes Stück die Formel und die Grenzen, sonst stimmt das Integral nicht.',
      work: S`\[ u(t) = \begin{cases} \dfrac{2U_0}{T}\,t & 0 \le t \lt \tfrac T2\\[4pt] 0 & \tfrac T2 \le t \lt T \end{cases},\qquad \omega = \frac{2\pi}{T} = ${tn(fr3.w)}\,\text{s}^{-1} \]` },
    { h: 'Symmetrie prüfen: gerade? ungerade?', hl: { ghost: { fn: (t) => fr3.u(-t), label: 'u(−t)' } },
      why: 'Erst prüfen, dann rechnen. Hier liegt das Spiegelbild u(−t) nicht auf u(t), und auch −u(−t) nicht. Also gibt es weder nur Sinus noch nur Kosinus.',
      work: S`$u(-t) \ne u(t)$ und $u(-t) \ne -u(t)$: keine gerade, keine ungerade Funktion. Auch eine Verschiebung um den Gleichanteil hilft nicht, die Rampe ist unsymmetrisch.` },
    { h: 'Halbwellensymmetrie?', hl: { half: true },
      why: 'Auch −u(t+T/2) passt nicht. Also kommen alle k vor. In diesem Fall ist die komplexe Reihe am kürzesten: ein Integral statt zwei (Folie 115).',
      work: S`Keine Symmetrie $\Rightarrow$ alle $a_k$ und $b_k$ können von null verschieden sein. Wir rechnen $\underline c_k = \frac1T\int_0^T u\,e^{-jk\omega t}dt$ und erhalten beide auf einmal: $a_k = 2\,\text{Re}\,\underline c_k$, $b_k = -2\,\text{Im}\,\underline c_k$.` },
    { h: 'Gleichanteil c₀ = a₀', hl: { area: [0, fr3.T], dc: fr3.U0 / 4 },
      why: 'k = 0 nicht in die allgemeine Formel einsetzen (dort steht k im Nenner). Die Fläche ist ein Dreieck.',
      work: S`\[ a_0 = \underline c_0 = \frac1T\cdot\frac12\cdot\frac T2\cdot U_0 = \frac{U_0}{4} = ${tq(fr3.U0 / 4, 'V')} \]` },
    { h: 'Ansatz: nur bis T/2 integrieren', hl: { limits: [0, fr3.T / 2, '0', 'T/2'], integrand: { g: (t) => fr3.u(t) * Math.cos(fr3.w * t), a: 0, b: fr3.T / 2, label: 'Re-Teil: u·cos(ωt)' } },
      why: 'In der zweiten Halbperiode ist u = 0, das Integral dort liefert nichts. Die obere Grenze wird T/2.',
      work: S`\[ \underline c_k = \frac1T\int_0^{T/2}\frac{2U_0}{T}\,t\,e^{-jk\omega t}\,dt = \frac{2U_0}{T^2}\int_0^{T/2}t\,e^{ct}\,dt,\qquad c = -jk\omega \]` },
    { h: 'Stammfunktion aus dem Hinweis', hl: { limits: [0, fr3.T / 2, '0', 'T/2'] },
      why: 'Partielle Integration ist hier schon erledigt: Der Hinweis der Klausur gibt die Stammfunktion. Man setzt nur c = −jkω ein.',
      work: S`\[ \int_0^{T/2}t\,e^{ct}dt = \Big[\frac{e^{ct}}{c^2}(ct-1)\Big]_0^{T/2} = \frac{e^{cT/2}\big(c\tfrac T2 - 1\big) + 1}{c^2} \]` },
    { h: 'Grenzen mit ωT = 2π vereinfachen', hl: { limits: [0, fr3.T / 2, '0', 'T/2'] },
      why: 'Die Abkürzungen sparen hier die meiste Zeit: c·T/2 = −jkπ und e^{−jkπ} = (−1)^k. Außerdem c² = −k²ω² = −4π²k²/T².',
      work: S`\[ \underline c_k = \frac{2U_0}{T^2}\cdot\frac{(-1)^k(-jk\pi - 1) + 1}{-4\pi^2k^2/T^2} = -\frac{U_0}{2\pi^2k^2}\Big[(-1)^k(-jk\pi-1)+1\Big] \]` },
    { h: 'Fallunterscheidung gerade/ungerade k', hl: {},
      why: 'Wegen (−1)^k gibt es zwei Formeln. In der Klausur wird oft nur ein bestimmtes k gefragt, dann setzt man direkt ein.',
      work: S`\[ k \text{ ungerade: } \underline c_k = -\frac{U_0\,(2 + jk\pi)}{2\pi^2k^2},\qquad k \text{ gerade: } \underline c_k = j\,\frac{U_0}{2\pi k} \]` },
    { h: 'Zahlen: c₁, c₂, c₃ und Amplituden', hl: { view: 'spec', k: [0, 1, 2, 3] },
      why: 'Die Amplitude der reellen Reihe ist A_k = 2|c_k| (Folie 115). Der Faktor 2 wird am häufigsten vergessen.',
      work: S`\[ \underline c_1 = ${ctex(fr3.c1)},\quad \underline c_2 = ${ctex(fr3.c2)},\quad \underline c_3 = ${ctex(fr3.c3)} \]
      \[ A_1 = 2|\underline c_1| = ${tq(fr3.A1, 'V')},\quad A_2 = ${tq(fr3.A2, 'V')},\quad A_3 = ${tq(fr3.A3, 'V')} \]` },
    { h: 'Teilsumme bis k = 1', hl: { sum: 1, dc: fr3.U0 / 4 },
      why: 'Gleichanteil plus Grundschwingung zeigt schon, wo die Spannung groß und wo sie null ist.',
      work: S`\[ u(t) \approx a_0 + 2\,\text{Re}\{\underline c_1 e^{j\omega t}\} = ${tn(fr3.U0 / 4)}\,\text{V} + ${tn(fr3.A1)}\,\text{V}\cos(\omega t ${fr3.phi1 < 0 ? '-' : '+'} ${tn(Math.abs(fr3.phi1), 4)}^\circ) \]` },
    { h: 'Teilsumme bis k = 2', hl: { sum: 2, dc: fr3.U0 / 4 },
      why: 'Die gerade Harmonische k = 2 kommt hier vor, weil es keine Halbwellensymmetrie gibt. Sie macht die Rampe schiefer.',
      work: S`$k=2$ ergänzt: $A_2 = ${tq(fr3.A2, 'V')}$.` },
    { h: 'Teilsumme bis k = 5', hl: { sum: 5, dc: fr3.U0 / 4 },
      why: 'Ab hier sieht man die Rampe und die Pause deutlich.',
      work: S`Die ungeraden $k$ fallen mit $1/k$ bis $1/k^2$, die geraden mit $1/k$.` },
    { h: 'Teilsumme bis k = 40', hl: { sum: 40, dc: fr3.U0 / 4 },
      why: 'Am Sprung bei T/2 (von U₀ auf 0) landet die Reihe beim Mittelwert U₀/2 und zeigt den Gibbs-Überschwinger. An der Knickstelle bei t = 0 gibt es keinen Sprung, dort passt die Reihe sofort.',
      work: S`Die Teilsumme liegt auf $u(t)$, nur am Sprung bei $T/2$ schwingt sie über.` },
  ],
  result: S`\[ \underline c_0 = \frac{U_0}{4},\quad \underline c_k = \begin{cases}-\dfrac{U_0(2+jk\pi)}{2\pi^2k^2} & k\text{ ungerade}\\[4pt] j\dfrac{U_0}{2\pi k} & k\text{ gerade}\end{cases},\qquad A_1 = ${tq(fr3.A1, 'V')},\; A_2 = ${tq(fr3.A2, 'V')},\; A_3 = ${tq(fr3.A3, 'V')} \]`,
};

export const EX_FOURIER = [FR1, FR2, FR3];
export const FOURIER_DATA = { fr1, fr2, fr3 };
