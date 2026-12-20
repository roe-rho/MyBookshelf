// Aufgaben zu Fourier (Aufgabe 1), Drehstrom, Leitungen, Spannungsfall und Schutzmaßnahmen.
// Anteil an der Sammlung ungefähr wie in den sieben Altklausuren.
import { S, tn, tq, tu, ans } from './tex.js';
import { C, cabs, carg, cdiv, csub, cadd, cmul, deg, phaseVoltages, starPointVoltage, chainFactor, voltageDrop3ph } from './core.js';

const PI = Math.PI;
const hyp = Math.hypot;
const tc = (z, unit, sig = 4) => S`${tn(cabs(z), sig)}\,\text{${unit}}\angle ${tn(deg(carg(z)), sig)}^\circ`;

// ------------------------------------------------------------------ F1 Rechteck mit Gleichanteil, RC-Tiefpass
const f1 = (() => {
  const U0 = 12, T = 2e-3, R = 1e3, Cc = 0.47e-6;
  const w1 = (2 * PI) / T;
  const tau = R * Cc;
  const a0 = U0 / 4;
  const ak = (k) => (U0 / (k * PI)) * Math.sin((k * PI) / 2);
  const bk = (k) => (U0 / (k * PI)) * (1 - Math.cos((k * PI) / 2));
  const Ak = (k) => ((2 * U0) / (k * PI)) * Math.abs(Math.sin((k * PI) / 4));
  const G = (k) => 1 / Math.sqrt(1 + (k * w1 * tau) ** 2);
  return { U0, T, R, Cc, w1, tau, a0, ak, bk, Ak, G, A1o: Ak(1) * G(1), A2o: Ak(2) * G(2), f: (t) => (((t % T) + T) % T < T / 4 ? U0 : 0) };
})();

const F1 = {
  id: 'F1', topic: 'fourier', title: 'Rechteckpuls mit Gleichanteil am RC-Tiefpass',
  sig: { kind: 'periodic', T: f1.T, f: f1.f, ymax: 14, yticks: [0, f1.U0], tlabels: [[f1.T / 4, 'T/4'], [f1.T, 'T']] },
  fig: { type: 'fig', id: 'rcTiefpass' },
  text: S`Ein RC-Tiefpass ($R=${tq(f1.R, 'Ω')}$, $C=${tq(f1.Cc, 'F')}$) wird mit der dargestellten periodischen Pulsfolge angeregt: $u_E = ${tq(f1.U0, 'V')}$ für $0\le t\lt T/4$, sonst $0$. Die Periodendauer beträgt $T=${tq(f1.T, 's')}$.`,
  parts: [
    {
      l: 'a', pts: 10,
      q: S`Berechnen Sie die Koeffizienten $a_0$, $a_k$ und $b_k$ der Fourier-Reihe in Normalform. Geben Sie $a_1$, $b_1$, $a_2$ und $b_2$ als Zahlen an.`,
      answers: [ans('a0', 'a_0', f1.a0, 'V'), ans('a1', 'a_1', f1.ak(1), 'V'), ans('b1', 'b_1', f1.bk(1), 'V'), ans('a2', 'a_2', f1.ak(2), 'V', 1, 0.01), ans('b2', 'b_2', f1.bk(2), 'V')],
      sol: [
        S`Symmetrie prüfen: Das Signal ist weder gerade noch ungerade und hat keine Halbwellensymmetrie. Es bleiben also alle Koeffizienten zu berechnen. Mit $\omega T = 2\pi$ wird $\omega\cdot T/4 = \pi/2$.`,
        S`Gleichanteil (Mittelwert):
        \[ a_0 = \frac1T\int_0^{T/4} U_0\,dt = \frac{U_0}{4} = ${tu(f1.a0, 'V')} \]`,
        S`\[ a_k = \frac2T\int_0^{T/4}U_0\cos(k\omega t)\,dt = \frac{2U_0}{T}\cdot\frac{\sin(k\omega t)}{k\omega}\Big|_0^{T/4} = \frac{U_0}{k\pi}\,\sin\!\Big(\frac{k\pi}{2}\Big) \]`,
        S`\[ b_k = \frac2T\int_0^{T/4}U_0\sin(k\omega t)\,dt = \frac{2U_0}{T}\cdot\frac{-\cos(k\omega t)}{k\omega}\Big|_0^{T/4} = \frac{U_0}{k\pi}\Big(1-\cos\frac{k\pi}{2}\Big) \]`,
        S`Abkürzung: $\sin(k\pi/2)$ läuft $1,0,-1,0,\dots$ und $\cos(k\pi/2)$ läuft $0,-1,0,1,\dots$
        \[ a_1 = \frac{U_0}{\pi} = ${tu(f1.ak(1), 'V')},\quad b_1 = \frac{U_0}{\pi} = ${tu(f1.bk(1), 'V')},\quad a_2 = 0,\quad b_2 = \frac{U_0}{2\pi}\cdot 2 = ${tu(f1.bk(2), 'V')} \]`,
      ],
    },
    {
      l: 'b', pts: 8,
      q: S`Berechnen Sie die Amplitude der Grundschwingung der Ausgangsspannung $u_A(t)$.`,
      answers: [ans('A1', S`A_{1,uA}`, f1.A1o, 'V')],
      sol: [
        S`Amplitude der Grundschwingung am Eingang: $A_1 = \sqrt{a_1^2+b_1^2} = \dfrac{U_0}{\pi}\sqrt2 = ${tu(f1.Ak(1), 'V')}$.
        Allgemein (mit $\sin^2+(1-\cos)^2 = 2-2\cos = 4\sin^2(x/2)$): $A_k = \dfrac{2U_0}{k\pi}\,\big|\sin\tfrac{k\pi}{4}\big|$.`,
        S`Frequenzgang: $G(j\omega) = \dfrac{1}{1+j\omega RC}$, $\;|G(j\omega)| = \dfrac{1}{\sqrt{1+(\omega RC)^2}}$. Mit $\omega_1 = 2\pi/T = ${tu(f1.w1, '1/s')}$ und $\tau = RC = ${tq(f1.tau, 's')}$: $\omega_1\tau = ${tn(f1.w1 * f1.tau)}$, $|G(j\omega_1)| = ${tn(f1.G(1))}$.`,
        S`\[ A_{1,uA} = A_{1,uE}\cdot|G(j\omega_1)| = ${tn(f1.Ak(1))}\,\text{V}\cdot${tn(f1.G(1))} = ${tu(f1.A1o, 'V')} \]`,
      ],
    },
    {
      l: 'c', pts: 7,
      q: S`Geben Sie den Gleichanteil von $u_A$ und die Amplitude der ersten Oberschwingung ($k=2$) von $u_A$ an. Welche Harmonischen fehlen im Spektrum ganz?`,
      answers: [ans('A0', S`A_{0,uA}`, f1.a0, 'V'), ans('A2', S`A_{2,uA}`, f1.A2o, 'V')],
      sol: [
        S`Gleichanteil: $|G(0)|=1$, der Kondensator sperrt Gleichstrom nicht am Ausgang ab, sondern lädt sich auf den Mittelwert auf: $A_{0,uA} = a_0 = ${tu(f1.a0, 'V')}$.`,
        S`$k=2$: $A_2 = \dfrac{2U_0}{2\pi}|\sin\tfrac\pi2| = ${tu(f1.Ak(2), 'V')}$, $|G(j2\omega_1)| = ${tn(f1.G(2))}$:
        \[ A_{2,uA} = ${tn(f1.Ak(2))}\,\text{V}\cdot${tn(f1.G(2))} = ${tu(f1.A2o, 'V')} \]`,
        S`$A_k = 0$, wenn $\sin(k\pi/4)=0$, also für $k = 4, 8, 12,\dots$ Bei Tastgrad $1/4$ fehlt jede vierte Harmonische.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ F2 Sägezahn, komplexe Reihe
const f2 = (() => {
  const U0 = 10, T = 5e-3, R1 = 1e3, R2 = 1e3, Cc = 1e-6;
  const w1 = (2 * PI) / T;
  const Gabs = (w) => R2 / hyp(R1 + R2, w * R1 * R2 * Cc);
  const Ak = (k) => U0 / (PI * k);
  return { U0, T, R1, R2, Cc, w1, Gabs, Ak, c0: U0 / 2, c1im: U0 / (2 * PI), A0o: (U0 / 2) * (R2 / (R1 + R2)), A1o: Ak(1) * Gabs(w1), A3o: Ak(3) * Gabs(3 * w1), f: (t) => U0 * ((((t % T) + T) % T) / T) };
})();

const F2 = {
  id: 'F2', topic: 'fourier', title: 'Sägezahn: komplexe Fourier-Reihe',
  sig: { kind: 'periodic', T: f2.T, f: f2.f, ymax: 12, yticks: [0, f2.U0], tlabels: [[f2.T, 'T']] },
  fig: { type: 'fig', id: 'rcLast' },
  text: S`Die Sägezahnspannung $u_E(t) = U_0\cdot t/T$ für $0\le t\lt T$ (periodisch fortgesetzt) mit $U_0=${tq(f2.U0, 'V')}$ und $T=${tq(f2.T, 's')}$ speist das dargestellte Netzwerk mit $R_1=R_2=${tq(f2.R1, 'Ω')}$ und $C=${tq(f2.Cc, 'F')}$.
  <br>Hinweis: $\displaystyle\int t\,e^{ct}\,dt = \frac{e^{ct}}{c^2}(ct-1)$.`,
  parts: [
    {
      l: 'a', pts: 8,
      q: S`Berechnen Sie die Koeffizienten $c_0$ und $c_k$ ($k\neq0$) der komplexen Fourier-Reihe.`,
      answers: [ans('c0', 'c_0', f2.c0, 'V'), ans('c1', S`\mathrm{Im}\{c_1\}`, f2.c1im, 'V')],
      sol: [
        S`$c_0$ ist der Mittelwert: $c_0 = \dfrac1T\displaystyle\int_0^T U_0\frac tT\,dt = \frac{U_0}{2} = ${tu(f2.c0, 'V')}$.`,
        S`Für $k\ne0$ mit $c = -jk\omega$:
        \[ c_k = \frac{U_0}{T^2}\int_0^T t\,e^{-jk\omega t}dt = \frac{U_0}{T^2}\left[\frac{e^{ct}}{c^2}(ct-1)\right]_0^T \]`,
        S`<b>Abkürzung:</b> $e^{cT} = e^{-jk\omega T} = e^{-jk2\pi} = 1$ für jedes ganze $k$. Damit:
        \[ \left[\dots\right]_0^T = \frac{(cT-1) - (-1)}{c^2} = \frac{T}{c} = \frac{T}{-jk\omega} = \frac{jT}{k\omega} \]
        (denn $1/(-j) = j$).`,
        S`\[ c_k = \frac{U_0}{T^2}\cdot\frac{jT}{k\omega} = \frac{jU_0}{k\,\omega T} = j\,\frac{U_0}{2\pi k},\qquad \mathrm{Im}\{c_1\} = ${tu(f2.c1im, 'V')} \]`,
      ],
    },
    {
      l: 'b', pts: 4,
      q: S`Geben Sie das Amplitudenspektrum $A_k$ (inkl. Gleichanteil) der Eingangsspannung an.`,
      answers: [ans('A1', 'A_1', f2.Ak(1), 'V')],
      sol: [
        S`$A_0 = c_0 = ${tu(f2.c0, 'V')}$, $\;A_k = 2|c_k| = \dfrac{U_0}{\pi k}$, also $A_1 = ${tu(f2.Ak(1), 'V')}$, $A_2 = ${tu(f2.Ak(2), 'V')}$, $A_3 = ${tu(f2.Ak(3), 'V')}$ … Die Amplituden fallen mit $1/k$, weil das Signal einen Sprung hat.`,
      ],
    },
    {
      l: 'c', pts: 9,
      q: S`Bestimmen Sie den Frequenzgang $G(j\omega)$ und berechnen Sie Gleichanteil und Grundschwingungsamplitude von $u_A$.`,
      answers: [ans('A0o', S`A_{0,uA}`, f2.A0o, 'V'), ans('A1o', S`A_{1,uA}`, f2.A1o, 'V')],
      sol: [
        S`Spannungsteiler mit $Z_A = R_2\parallel\dfrac{1}{j\omega C} = \dfrac{R_2}{1+j\omega R_2C}$:
        \[ G(j\omega) = \frac{Z_A}{R_1+Z_A} = \frac{R_2}{R_1(1+j\omega R_2C)+R_2} = \frac{R_2}{R_1+R_2+j\omega R_1R_2C} \]`,
        S`Gleichanteil: $G(0) = \dfrac{R_2}{R_1+R_2} = ${tn(f2.R2 / (f2.R1 + f2.R2))}$, also $A_{0,uA} = ${tu(f2.A0o, 'V')}$.`,
        S`$\omega_1 = 2\pi/T = ${tu(f2.w1, '1/s')}$, $\;\omega_1R_1R_2C = ${tu(f2.w1 * f2.R1 * f2.R2 * f2.Cc, 'Ω')}$:
        \[ |G(j\omega_1)| = \frac{R_2}{\sqrt{(R_1+R_2)^2+(\omega_1R_1R_2C)^2}} = ${tn(f2.Gabs(f2.w1))},\qquad A_{1,uA} = ${tn(f2.Ak(1))}\,\text{V}\cdot${tn(f2.Gabs(f2.w1))} = ${tu(f2.A1o, 'V')} \]`,
      ],
    },
    {
      l: 'd', pts: 4,
      q: S`Berechnen Sie die Amplitude der zweiten Oberschwingung ($k=3$) von $u_A$.`,
      answers: [ans('A3o', S`A_{3,uA}`, f2.A3o, 'V')],
      sol: [
        S`$A_3 = \dfrac{U_0}{3\pi} = ${tu(f2.Ak(3), 'V')}$, $\;|G(j3\omega_1)| = ${tn(f2.Gabs(3 * f2.w1))}$
        \[ A_{3,uA} = ${tu(f2.A3o, 'V')} \]
        Achtung Zählweise: $k=2$ ist die erste, $k=3$ die zweite Oberschwingung.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ F3 gerade Funktion mit Halbwellensymmetrie
const f3 = (() => {
  const U0 = 10, T = 4e-3, tau = 0.5e-3;
  const w1 = (2 * PI) / T;
  const an = (n) => (n % 2 ? ((4 * U0) / (PI * n)) * Math.sin((n * PI) / 3) : 0);
  const G = (n) => 1 / Math.sqrt(1 + (n * w1 * tau) ** 2);
  const f = (t) => {
    const x = (((t % T) + T) % T) / T;
    if (x < 1 / 6 || x > 5 / 6) return U0;
    if (x > 1 / 3 && x < 2 / 3) return -U0;
    return 0;
  };
  return { U0, T, tau, w1, an, G, A1o: Math.abs(an(1)) * G(1), A5o: Math.abs(an(5)) * G(5), f };
})();

const F3 = {
  id: 'F3', topic: 'fourier', title: 'Gerade Pulsfolge mit Halbwellensymmetrie',
  sig: { kind: 'periodic', T: f3.T, f: f3.f, ymax: 12, ymin: -12, yticks: [-f3.U0, 0, f3.U0], tlabels: [[f3.T / 6, 'T/6'], [f3.T / 2, 'T/2'], [f3.T, 'T']], from: -f3.T / 2 },
  text: S`Die dargestellte Spannung ist $+U_0$ für $|t|\lt T/6$, $-U_0$ für $|t-T/2|\lt T/6$ und sonst null, mit $U_0=${tq(f3.U0, 'V')}$, $T=${tq(f3.T, 's')}$. Sie regt ein Netzwerk an, das durch
  \[ ${tn(f3.tau * 1e3)}\,\text{ms}\cdot\dot u_A(t) + u_A(t) = u_E(t) \]
  beschrieben wird.`,
  parts: [
    {
      l: 'a', pts: 3,
      q: S`Welche Fourier-Koeffizienten verschwinden aufgrund der Symmetrie?`,
      choice: {
        opts: [
          S`Nur $a_0$.`,
          S`$a_0$, alle $b_k$ und alle $a_k$ mit geradem $k$.`,
          S`Alle $a_k$; es bleiben nur $b_k$ mit ungeradem $k$.`,
          S`Alle Koeffizienten mit ungeradem $k$.`,
        ],
        ok: 1,
      },
      sol: [
        S`<b>Gerade</b> ($u(-t)=u(t)$): nur Kosinusanteile, also alle $b_k = 0$.`,
        S`<b>Halbwellensymmetrie</b> ($u(t+T/2) = -u(t)$): nur ungerade Harmonische, also $a_0 = 0$ und $a_{2k}=0$.`,
        S`Es bleiben $a_1, a_3, a_5, \dots$ übrig.`,
      ],
    },
    {
      l: 'b', pts: 7,
      q: S`Berechnen Sie $a_{2k-1}$ allgemein und $a_1$ als Zahl.`,
      answers: [ans('a1', 'a_1', f3.an(1), 'V')],
      sol: [
        S`Bei gerader Funktion mit Halbwellensymmetrie darf man über eine Viertelperiode integrieren und mit 4 multiplizieren (wie in der Klausur WS 2025/26):
        \[ a_{n} = \frac8T\int_0^{T/4}u_E(t)\cos(n\omega t)\,dt = \frac{8U_0}{T}\int_0^{T/6}\cos(n\omega t)\,dt \]`,
        S`\[ a_n = \frac{8U_0}{T}\cdot\frac{\sin(n\omega T/6)}{n\omega} = \frac{8U_0}{T}\cdot\frac{T}{2\pi n}\sin\frac{n\pi}{3} = \frac{4U_0}{\pi n}\sin\frac{n\pi}{3},\quad n\text{ ungerade} \]`,
        S`$n=1$: $\sin\frac\pi3 = \frac{\sqrt3}{2}$, also $a_1 = \dfrac{2\sqrt3\,U_0}{\pi} = ${tu(f3.an(1), 'V')}$.`,
      ],
    },
    {
      l: 'c', pts: 2,
      q: S`Welche ungeraden Harmonischen fehlen trotzdem?`,
      choice: {
        opts: [S`$n = 3, 9, 15, \dots$`, S`$n = 5, 7, 11, \dots$`, S`Keine.`, S`Nur $n=3$.`],
        ok: 0,
      },
      sol: [S`$\sin(n\pi/3) = 0$ für $n$ = Vielfaches von 3. Ungerade Vielfache von 3: $n=3,9,15,\dots$ fehlen.`],
    },
    {
      l: 'd', pts: 8,
      q: S`Berechnen Sie die Amplituden $A_1$ und $A_5$ der Ausgangsspannung.`,
      answers: [ans('A1o', S`A_{1,uA}`, f3.A1o, 'V'), ans('A5o', S`A_{5,uA}`, f3.A5o, 'V')],
      sol: [
        S`DGL in den Frequenzbereich ($\frac{d}{dt}\to j\omega$): $G(j\omega) = \dfrac{1}{1+j\omega\tau}$ mit $\tau = ${tu(f3.tau, 'ms', 1e-3)}$.`,
        S`$\omega_1 = 2\pi/T = ${tu(f3.w1, '1/s')}$, $\omega_1\tau = \pi/4 = ${tn(f3.w1 * f3.tau)}$:
        \[ |G(j\omega_1)| = ${tn(f3.G(1))},\qquad A_{1,uA} = ${tn(Math.abs(f3.an(1)))}\,\text{V}\cdot${tn(f3.G(1))} = ${tu(f3.A1o, 'V')} \]`,
        S`$n=5$: $a_5 = \dfrac{4U_0}{5\pi}\sin\dfrac{5\pi}{3} = ${tu(f3.an(5), 'V')}$ (Amplitude ist der Betrag), $|G(j5\omega_1)| = ${tn(f3.G(5))}$:
        \[ A_{5,uA} = ${tn(Math.abs(f3.an(5)))}\,\text{V}\cdot${tn(f3.G(5))} = ${tu(f3.A5o, 'V')} \]`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ F4 Einweggleichrichtung
const f4 = (() => {
  const U = 20, f = 50, tau = 10e-3;
  const w = 2 * PI * f;
  const T = 1 / f;
  const Gabs = (k) => 1 / (1 + (k * w * tau) ** 2);
  return { U, f, tau, w, T, c0: U / PI, A1: U / 2, A0o: U / PI, A1o: (U / 2) * Gabs(1), Gabs, fn: (t) => Math.max(0, U * Math.sin(w * t)) };
})();

const F4 = {
  id: 'F4', topic: 'fourier', title: 'Einweggleichrichtung: Gleichanteil und Restwelligkeit',
  sig: { kind: 'periodic', T: f4.T, f: f4.fn, ymax: 24, yticks: [0, f4.U], tlabels: [[f4.T / 2, 'T/2'], [f4.T, 'T']] },
  text: S`Eine einweggleichgerichtete Sinusspannung ($u_E = \hat u\sin\omega t$ für $0\le t\lt T/2$, sonst $0$; $\hat u=${tq(f4.U, 'V')}$, $f=${tq(f4.f, 'Hz')}$) wird über zwei entkoppelte RC-Glieder geglättet:
  \[ G(j\omega) = \frac{1}{(1+j\omega\tau)^2},\qquad \tau = ${tu(f4.tau, 'ms', 1e-3)} \]`,
  parts: [
    {
      l: 'a', pts: 4,
      q: S`Berechnen Sie den Gleichanteil $c_0$ der Eingangsspannung.`,
      answers: [ans('c0', 'c_0', f4.c0, 'V')],
      sol: [S`\[ c_0 = \frac1T\int_0^{T/2}\hat u\sin(\omega t)\,dt = \frac{\hat u}{T}\cdot\frac{-\cos(\omega t)}{\omega}\Big|_0^{T/2} = \frac{\hat u}{\omega T}\,(1-\cos\pi) = \frac{2\hat u}{2\pi} = \frac{\hat u}{\pi} = ${tu(f4.c0, 'V')} \]`],
    },
    {
      l: 'b', pts: 8,
      q: S`Berechnen Sie $c_1$ und daraus die Amplitude $A_1$ der Grundschwingung. Hinweis: $\sin x = \dfrac{e^{jx}-e^{-jx}}{2j}$.`,
      answers: [ans('A1', 'A_1', f4.A1, 'V')],
      sol: [
        S`\[ c_1 = \frac1T\int_0^{T/2}\hat u\,\frac{e^{j\omega t}-e^{-j\omega t}}{2j}\,e^{-j\omega t}\,dt = \frac{\hat u}{2jT}\int_0^{T/2}\big(1 - e^{-j2\omega t}\big)\,dt \]`,
        S`Erster Teil: $\int_0^{T/2}1\,dt = T/2$. Zweiter Teil:
        \[ \int_0^{T/2}e^{-j2\omega t}dt = \frac{e^{-j2\omega T/2}-1}{-j2\omega} = \frac{e^{-j2\pi}-1}{-j2\omega} = 0 \]
        <b>Abkürzung:</b> $e^{-j2\pi} = 1$.`,
        S`\[ c_1 = \frac{\hat u}{2jT}\cdot\frac T2 = \frac{\hat u}{4j} = -j\,\frac{\hat u}{4},\qquad A_1 = 2|c_1| = \frac{\hat u}{2} = ${tu(f4.A1, 'V')} \]`,
      ],
    },
    {
      l: 'c', pts: 6,
      q: S`Berechnen Sie Gleichanteil und Grundschwingungsamplitude der Ausgangsspannung.`,
      answers: [ans('A0o', S`A_{0,uA}`, f4.A0o, 'V'), ans('A1o', S`A_{1,uA}`, f4.A1o, 'V')],
      sol: [
        S`$G(0)=1$: der Gleichanteil geht unverändert durch, $A_{0,uA} = ${tu(f4.A0o, 'V')}$.`,
        S`$\omega\tau = 2\pi\cdot${tn(f4.f)}\,\text{Hz}\cdot${tq(f4.tau, 's')} = \pi$. <b>Abkürzung:</b> $|(1+jx)^2| = |1+jx|^2 = 1+x^2$, keine Wurzel nötig:
        \[ |G(j\omega)| = \frac{1}{1+\pi^2} = ${tn(f4.Gabs(1))},\qquad A_{1,uA} = ${tn(f4.A1)}\,\text{V}\cdot${tn(f4.Gabs(1))} = ${tu(f4.A1o, 'V')} \]`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ D1 unsymmetrische Sternlast
const d1 = (() => {
  const UL = 400;
  const Z = [C(40, 0), C(0, 40), C(40, 0)];
  const U = phaseVoltages(UL);
  const UNN = starPointVoltage(U, Z);
  const Us = U.map((u) => csub(u, UNN));
  const I = Us.map((u, k) => cdiv(u, Z[k]));
  return { UL, Z, U, UNN, Us, I, sum: I.reduce((a, b) => cadd(a, b), C(0)) };
})();

const D1 = {
  id: 'D1', topic: 'drehstrom', title: 'Unsymmetrische Sternlast ohne Neutralleiter',
  fig: { type: 'fig', id: 'star' },
  text: S`An ein symmetrisches Drehstromnetz ($U_L=${tq(d1.UL, 'V')}$, Phasenfolge L1–L2–L3, $\underline U_{1N}$ bei $0^\circ$) ist eine Sternlast <b>ohne</b> Neutralleiter angeschlossen: $\underline Z_1 = 40\,\Omega$, $\underline Z_2 = j40\,\Omega$, $\underline Z_3 = 40\,\Omega$.`,
  parts: [
    {
      l: 'a', pts: 3,
      q: S`Zeichnen Sie die Schaltung mit allen Leiterströmen, Strang- und Leiterspannungen sowie der Sternpunktspannung $\underline U_{N'N}$.`,
      sol: [S`Quelle im Stern mit Sternpunkt $N$, Last im Stern mit Sternpunkt $N'$, keine Verbindung $N$–$N'$. Pfeile: $\underline I_1,\underline I_2,\underline I_3$ von den Außenleitern in die Last; $\underline U_{1N'},\underline U_{2N'},\underline U_{3N'}$ über den Impedanzen; $\underline U_{N'N}$ vom Laststernpunkt zum Netzsternpunkt; $\underline U_{12},\underline U_{23},\underline U_{31}$ zwischen den Leitern.`],
    },
    {
      l: 'b', pts: 6,
      q: S`Berechnen Sie die Sternpunktspannung $\underline U_{N'N}$ nach Betrag und Phase.`,
      answers: [ans('UNN', S`|\underline U_{N'N}|`, cabs(d1.UNN), 'V'), ans('phi', S`\varphi_{N'N}`, deg(carg(d1.UNN)), '°', 1, 0.01)],
      sol: [
        S`Ohne Neutralleiter gilt $\underline I_1+\underline I_2+\underline I_3 = 0$. Mit $\underline I_k = (\underline U_{kN}-\underline U_{N'N})\,\underline Y_k$ folgt die Knotenformel (Millman):
        \[ \underline U_{N'N} = \frac{\underline U_{1N}\underline Y_1 + \underline U_{2N}\underline Y_2 + \underline U_{3N}\underline Y_3}{\underline Y_1+\underline Y_2+\underline Y_3} \]`,
        S`Strangspannungen der Quelle: $U_{Str} = 400\,\text{V}/\sqrt3 = ${tu(cabs(d1.U[0]), 'V')}$ bei $0^\circ$, $-120^\circ$, $+120^\circ$. Leitwerte: $\underline Y_1 = \underline Y_3 = 25\,\text{mS}$, $\underline Y_2 = \dfrac{1}{j40\,\Omega} = -j\,25\,\text{mS}$.`,
        S`Abkürzung: Alle $Y$ haben den Faktor $25$ mS, er kürzt sich:
        \[ \underline U_{N'N} = \frac{\underline U_{1N} - j\,\underline U_{2N} + \underline U_{3N}}{2-j} = ${tc(d1.UNN, 'V')} \]`,
      ],
    },
    {
      l: 'c', pts: 5,
      q: S`Berechnen Sie die Beträge der drei Leiterströme und prüfen Sie die Knotenregel.`,
      answers: d1.I.map((z, k) => ans('I' + (k + 1), S`|\underline I_${k + 1}|`, cabs(z), 'A')),
      sol: [
        S`Strangspannungen an der Last: $\underline U_{kN'} = \underline U_{kN} - \underline U_{N'N}$:
        \[ \underline U_{1N'} = ${tc(d1.Us[0], 'V')},\quad \underline U_{2N'} = ${tc(d1.Us[1], 'V')},\quad \underline U_{3N'} = ${tc(d1.Us[2], 'V')} \]`,
        S`\[ \underline I_1 = ${tc(d1.I[0], 'A')},\quad \underline I_2 = ${tc(d1.I[1], 'A')},\quad \underline I_3 = ${tc(d1.I[2], 'A')} \]
        Kontrolle: $\underline I_1+\underline I_2+\underline I_3 = ${tn(cabs(d1.sum) < 1e-9 ? 0 : cabs(d1.sum))}$. Passt.`,
      ],
    },
    {
      l: 'd', pts: 2,
      q: S`Welche Aussage zur Sternpunktspannung trifft zu?`,
      choice: {
        opts: [
          S`Sie ist ohne Neutralleiter immer $0\,\text{V}$.`,
          S`Sie ist nur bei symmetrischer Last null; sonst hängt sie von den Lastimpedanzen ab.`,
          S`Sie ist immer gleich der Strangspannung.`,
          S`Sie hängt nur von der Leiterspannung ab.`,
        ],
        ok: 1,
      },
      sol: [S`Bei gleichen $\underline Z$ ist der Zähler $\underline Y(\underline U_1+\underline U_2+\underline U_3) = 0$. Bei ungleichen $\underline Z$ verschiebt sich der Sternpunkt, wie hier auf $${tu(cabs(d1.UNN), 'V')}$.`],
    },
  ],
};

// ------------------------------------------------------------------ D2 Verkettungsfaktor + Kompensation
const d2 = (() => {
  const m = 5, P = 40e3, cos1 = 0.7, cos2 = 0.95, U = 400, f = 50;
  const k = chainFactor(m);
  const tan = (c) => Math.sqrt(1 - c * c) / c;
  const Q = P * (tan(cos1) - tan(cos2));
  const w = 2 * PI * f;
  const CD = Q / (3 * w * U * U);
  return { m, P, cos1, cos2, U, f, k, Q, CD, CY: 3 * CD, Upk: Math.SQRT2 * U };
})();

const D2 = {
  id: 'D2', topic: 'drehstrom', title: 'Verkettungsfaktor und Blindleistungskompensation',
  text: S`(a) behandelt ein symmetrisches $m$-phasiges Netz, (b)–(d) eine symmetrische Drehstromlast mit $P=${tq(d2.P, 'W')}$, $\cos\varphi = ${tn(d2.cos1)}$ (induktiv) an $U=${tq(d2.U, 'V')}$, $f=${tq(d2.f, 'Hz')}$.`,
  parts: [
    {
      l: 'a', pts: 4,
      q: S`Leiten Sie den Verkettungsfaktor $k = |\underline U_{12}|/|\underline U_{10}|$ eines symmetrischen $m$-Phasen-Systems her und berechnen Sie ihn für $m=${d2.m}$.`,
      answers: [ans('k', 'k', d2.k, '')],
      sol: [
        S`Benachbarte Sternspannungen sind um $2\pi/m$ gedreht: $\underline U_{20} = \underline U_{10}\,e^{-j2\pi/m}$.`,
        S`$\underline U_{12} = \underline U_{10} - \underline U_{20} = \underline U_{10}\big(1-e^{-j2\pi/m}\big)$. <b>Abkürzung:</b> $|1-e^{-jx}| = 2\,|\sin(x/2)|$ (gleichschenkliges Dreieck mit Spitzenwinkel $x$).
        \[ k = 2\sin\frac{\pi}{m} \]`,
        S`$m=${d2.m}$: $k = 2\sin 36^\circ = ${tn(d2.k)}$. Kontrolle: $m=3$ liefert $\sqrt3$, $m=6$ liefert $1$.`,
      ],
    },
    {
      l: 'b', pts: 6,
      q: S`Der Leistungsfaktor soll mit drei Kondensatoren in Dreieckschaltung auf $\cos\varphi = ${tn(d2.cos2)}$ verbessert werden. Berechnen Sie die nötige Kompensationsblindleistung und die Kapazität je Kondensator.`,
      answers: [ans('Q', S`Q_C`, d2.Q, 'kvar', 1e3), ans('CD', S`C_\Delta`, d2.CD, 'µF', 1e-6)],
      sol: [
        S`$Q = P\tan\varphi$. <b>Abkürzung:</b> $\tan\varphi = \sqrt{1-\cos^2\varphi}/\cos\varphi$, kein Winkel nötig.
        \[ Q_C = P\big(\tan\varphi_1-\tan\varphi_2\big) = ${tq(d2.P, 'W')}\cdot(${tn(Math.sqrt(1 - d2.cos1 ** 2) / d2.cos1)} - ${tn(Math.sqrt(1 - d2.cos2 ** 2) / d2.cos2)}) = ${tu(d2.Q, 'kvar', 1e3)} \]`,
        S`Im Dreieck liegt jeder Kondensator an der Leiterspannung: $Q_C = 3\,\omega C_\Delta\,U^2$
        \[ C_\Delta = \frac{Q_C}{3\,\omega\,U^2} = ${tu(d2.CD, 'µF', 1e-6)} \]`,
      ],
    },
    {
      l: 'c', pts: 2,
      q: S`Welche Kapazität je Strang bräuchte man in Sternschaltung?`,
      answers: [ans('CY', S`C_Y`, d2.CY, 'µF', 1e-6)],
      sol: [S`Im Stern liegt nur $U/\sqrt3$ an, die Blindleistung je Kondensator sinkt auf ein Drittel. Für dieselbe $Q_C$: $C_Y = 3\,C_\Delta = ${tu(d2.CY, 'µF', 1e-6)}$. Deshalb kompensiert man im Dreieck.`],
    },
    {
      l: 'd', pts: 2,
      q: S`Welche Spannungsfestigkeit müssen die Kondensatoren im Dreieck mindestens haben?`,
      answers: [ans('Upk', S`\hat u`, d2.Upk, 'V')],
      sol: [S`Scheitelwert der Leiterspannung: $\sqrt2\cdot${tn(d2.U)}\,\text{V} = ${tu(d2.Upk, 'V')}$.`],
    },
  ],
};

// ------------------------------------------------------------------ D3 Spannungsfall und Erwärmung
const d3 = (() => {
  const P = 30e3, U = 400, cosp = 0.85, l = 60, S2 = 10, kappa = 56, d = 19e-3, alpha = 5, Tamb = 25;
  const dU = voltageDrop3ph(P, l, kappa, S2, U);
  const I = P / (Math.sqrt(3) * U * cosp);
  const RL = l / (kappa * S2);
  const PV = 3 * I * I * RL;
  const A = PI * d * l;
  const dT = PV / (alpha * A);
  return { P, U, cosp, l, S2, kappa, d, alpha, Tamb, dU, I, RL, PV, A, dT, T: Tamb + dT };
})();

const D3 = {
  id: 'D3', topic: 'drehstrom', title: 'Spannungsfall und Erwärmung einer Drehstromleitung',
  text: S`Eine symmetrische Drehstromlast ($P=${tq(d3.P, 'W')}$, $\cos\varphi=${tn(d3.cosp)}$, $U=${tq(d3.U, 'V')}$) wird über eine $l=${tu(d3.l, 'm')}$ lange Kupferleitung mit $S=${tn(d3.S2)}\,\text{mm}^2$ angeschlossen, $\kappa = ${tn(d3.kappa)}\,\dfrac{\text{m}}{\Omega\,\text{mm}^2}$. Außendurchmesser $d = ${tu(d3.d, 'mm', 1e-3)}$, Wärmeübergangskoeffizient $\alpha = ${tn(d3.alpha)}\,\text{W}/(\text{m}^2\text{K})$, Umgebung $${tn(d3.Tamb)}\,^\circ\text{C}$.`,
  parts: [
    {
      l: 'a', pts: 5,
      q: S`Berechnen Sie den Spannungsfall $\Delta U$ (bezogen auf die Leiterspannung) absolut und in Prozent.`,
      answers: [ans('dU', S`\Delta U`, d3.dU, 'V'), ans('rel', S`\Delta U/U`, (d3.dU / d3.U) * 100, '%')],
      sol: [
        S`Leiterstrom $I = \dfrac{P}{\sqrt3\,U\cos\varphi}$, Leiterwiderstand $R_L = \dfrac{l}{\kappa S}$. Spannungsfall: $\Delta U = \sqrt3\,I\,R_L\cos\varphi$.`,
        S`Einsetzen, $\cos\varphi$ und $\sqrt3$ kürzen sich (<b>Abkürzung</b>, gilt in jeder Klausur):
        \[ \Delta U = \frac{P\,l}{\kappa\,S\,U} = \frac{${tn(d3.P)}\cdot${tn(d3.l)}}{${tn(d3.kappa)}\cdot${tn(d3.S2)}\cdot${tn(d3.U)}}\,\text{V} = ${tu(d3.dU, 'V')} \;\hat=\; ${tn((d3.dU / d3.U) * 100)}\,\% \]`,
      ],
    },
    {
      l: 'b', pts: 7,
      q: S`Welche Temperatur stellt sich auf der Leitung im Dauerbetrieb ein (nur Konvektion, $P_{V} = \alpha A\Delta T$)?`,
      answers: [ans('I', 'I', d3.I, 'A'), ans('T', S`T_{Ltg}`, d3.T, '°C')],
      sol: [
        S`\[ I = \frac{${tn(d3.P)}\,\text{W}}{\sqrt3\cdot${tn(d3.U)}\,\text{V}\cdot${tn(d3.cosp)}} = ${tu(d3.I, 'A')},\qquad R_L = \frac{${tn(d3.l)}}{${tn(d3.kappa)}\cdot${tn(d3.S2)}}\,\Omega = ${tu(d3.RL, 'Ω')} \]`,
        S`Drei Leiter tragen Strom: $P_V = 3I^2R_L = ${tu(d3.PV, 'W')}$. Oberfläche $A = \pi\,d\,l = ${tu(d3.A, 'm²')}$.`,
        S`\[ \Delta T = \frac{P_V}{\alpha A} = ${tu(d3.dT, 'K')},\qquad T_{Ltg} = ${tn(d3.Tamb)}\,^\circ\text{C} + ${tn(d3.dT)}\,\text{K} = ${tn(d3.T)}\,^\circ\text{C} \]`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ D4 symmetrisches Dreieck, Stern-Dreieck
const d4 = (() => {
  const UL = 400, Z = C(24, 18);
  const Zb = cabs(Z);
  const Istr = UL / Zb;
  const IL = Math.sqrt(3) * Istr;
  const P = 3 * Istr * Istr * Z.re;
  const Q = 3 * Istr * Istr * Z.im;
  const S3 = 3 * UL * Istr;
  const IY = UL / Math.sqrt(3) / Zb;
  const PY = 3 * IY * IY * Z.re;
  return { UL, Z, Zb, Istr, IL, P, Q, S: S3, cos: Z.re / Zb, IY, PY };
})();

const D4 = {
  id: 'D4', topic: 'drehstrom', title: 'Symmetrische Dreieckslast und Umschalten auf Stern',
  text: S`Drei gleiche Impedanzen $\underline Z = (24 + j18)\,\Omega$ liegen in Dreieckschaltung an einem symmetrischen Netz mit $U_L = ${tq(d4.UL, 'V')}$.`,
  parts: [
    {
      l: 'a', pts: 4,
      q: S`Berechnen Sie Strang- und Leiterstrom.`,
      answers: [ans('Istr', S`I_{Str}`, d4.Istr, 'A'), ans('IL', 'I_L', d4.IL, 'A')],
      sol: [
        S`$|\underline Z| = \sqrt{24^2+18^2}\,\Omega = ${tu(d4.Zb, 'Ω')}$ (3-4-5-Dreieck mal 6). Im Dreieck liegt jeder Strang an der Leiterspannung:
        \[ I_{Str} = \frac{${tn(d4.UL)}\,\text{V}}{${tn(d4.Zb)}\,\Omega} = ${tu(d4.Istr, 'A')},\qquad I_L = \sqrt3\,I_{Str} = ${tu(d4.IL, 'A')} \]`,
      ],
    },
    {
      l: 'b', pts: 4,
      q: S`Berechnen Sie Wirk-, Blind- und Scheinleistung sowie $\cos\varphi$.`,
      answers: [ans('P', 'P', d4.P, 'kW', 1e3), ans('Q', 'Q', d4.Q, 'kvar', 1e3), ans('S', 'S', d4.S, 'kVA', 1e3)],
      sol: [S`\[ P = 3I_{Str}^2R = ${tu(d4.P, 'kW', 1e3)},\quad Q = 3I_{Str}^2X = ${tu(d4.Q, 'kvar', 1e3)},\quad S = 3U_LI_{Str} = ${tu(d4.S, 'kVA', 1e3)},\quad \cos\varphi = \frac RZ = ${tn(d4.cos)} \]
      Kontrolle: $\sqrt{P^2+Q^2} = S$.`],
    },
    {
      l: 'c', pts: 4,
      q: S`Die Impedanzen werden in Stern umgeklemmt. Wie groß ist jetzt die Wirkleistung? Begründen Sie das Verhältnis.`,
      answers: [ans('PY', S`P_Y`, d4.PY, 'kW', 1e3)],
      sol: [
        S`Im Stern liegt an jedem Strang nur $U_L/\sqrt3 = ${tu(d4.UL / Math.sqrt(3), 'V')}$, also $I_Y = ${tu(d4.IY, 'A')}$ und $P_Y = 3I_Y^2R = ${tu(d4.PY, 'kW', 1e3)}$.`,
        S`Spannung je Strang $\div\sqrt3$ $\Rightarrow$ Leistung $\div 3$ (quadratisch). Das nutzt der Stern-Dreieck-Anlauf von Motoren.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ L1 Koax und λ/4-Anpassung
const l1 = (() => {
  const Cp = 67e-12, Lp = 0.25e-6, c0 = 299792458, ZS = 50, Z2 = 75, f = 100e6;
  const ZW = Math.sqrt(Lp / Cp);
  const v = 1 / Math.sqrt(Lp * Cp);
  const k = v / c0;
  const ZWT = Math.sqrt(ZS * Z2);
  const l = v / f / 4;
  const Ze = (ZW * ZW) / Z2;
  return { Cp, Lp, c0, ZS, Z2, f, ZW, v, k, ZWT, l, Ze };
})();

const L1 = {
  id: 'L1', topic: 'leitung', title: 'Koaxialleitung und λ/4-Transformator',
  fig: { type: 'fig', id: 'lambda4' },
  text: S`Von einer verlustlosen Koaxialleitung sind die Beläge $C' = ${tn(l1.Cp * 1e12)}\,\text{pF/m}$ und $L' = ${tn(l1.Lp * 1e6)}\,\mu\text{H/m}$ bekannt. Ein Sender mit $Z_S = ${tn(l1.ZS)}\,\Omega$ soll bei $f = ${tq(l1.f, 'Hz')}$ an eine Last $Z_2 = ${tn(l1.Z2)}\,\Omega$ angepasst werden. Lichtgeschwindigkeit $c_0 = ${tn(l1.c0 / 1e8, 6)}\cdot10^8\,\text{m/s}$.`,
  parts: [
    {
      l: 'a', pts: 3,
      q: S`Berechnen Sie den Wellenwiderstand $Z_W$ der Leitung.`,
      answers: [ans('ZW', 'Z_W', l1.ZW, 'Ω')],
      sol: [S`Verlustlos: $Z_W = \sqrt{\dfrac{L'}{C'}} = \sqrt{\dfrac{${tn(l1.Lp * 1e6)}\cdot10^{-6}}{${tn(l1.Cp * 1e12)}\cdot10^{-12}}}\,\Omega = ${tu(l1.ZW, 'Ω')}$.`],
    },
    {
      l: 'b', pts: 3,
      q: S`Wie groß sind die Ausbreitungsgeschwindigkeit $v$ und der Verkürzungsfaktor $k$?`,
      answers: [ans('v', 'v', l1.v, '10⁸ m/s', 1e8), ans('k', 'k', l1.k, '')],
      sol: [S`$v = \dfrac{1}{\sqrt{L'C'}} = ${tn(l1.v / 1e8)}\cdot10^8\,\text{m/s}$, $\;k = v/c_0 = ${tn(l1.k)}$.`],
    },
    {
      l: 'c', pts: 4,
      q: S`Welchen Wellenwiderstand $Z_{WT}$ muss eine $\lambda/4$-Leitung haben, die $Z_2$ auf $Z_S$ transformiert? Ist die gegebene Koaxleitung brauchbar? Berechnen Sie dazu die Eingangsimpedanz, die sie als $\lambda/4$-Leitung erzeugt.`,
      answers: [ans('ZWT', S`Z_{WT}`, l1.ZWT, 'Ω'), ans('Ze', 'Z_e', l1.Ze, 'Ω')],
      sol: [
        S`$\lambda/4$-Leitung: $Z_e = Z_W^2/Z_2$. Anpassung heißt $Z_e = Z_S$:
        \[ Z_{WT} = \sqrt{Z_S\,Z_2} = \sqrt{${tn(l1.ZS)}\cdot${tn(l1.Z2)}}\,\Omega = ${tu(l1.ZWT, 'Ω')} \]`,
        S`Mit der gegebenen Leitung: $Z_e = \dfrac{(${tn(l1.ZW)}\,\Omega)^2}{${tn(l1.Z2)}\,\Omega} = ${tu(l1.Ze, 'Ω')}$, fast genau $50\,\Omega$. Brauchbar.`,
      ],
    },
    {
      l: 'd', pts: 3,
      q: S`Wie lang muss das Leitungsstück bei $f=${tq(l1.f, 'Hz')}$ mindestens sein?`,
      answers: [ans('l', 'l', l1.l, 'cm', 1e-2)],
      sol: [S`Auf der Leitung ist die Wellenlänge kürzer: $\lambda = v/f = ${tu(l1.v / l1.f, 'm')}$. Kürzeste Länge $l = \lambda/4 = ${tu(l1.l, 'cm', 1e-2)}$ (auch $3\lambda/4, 5\lambda/4,\dots$ funktionieren).`],
    },
  ],
};

// ------------------------------------------------------------------ L2 Stichleitungen
const l2 = (() => {
  const ZW = 50, v = 2e8, f = 200e6;
  const lam = v / f;
  const X = ZW * Math.sqrt(3);
  const bl = Math.atan(X / ZW);
  const l = (bl / (2 * PI)) * lam;
  const w = 2 * PI * f;
  const Leq = X / w;
  const Xc = ZW / Math.tan(PI / 4);
  const Ceq = 1 / (w * Xc);
  return { ZW, v, f, lam, X, l, Leq, Xc, Ceq };
})();

const L2 = {
  id: 'L2', topic: 'leitung', title: 'Kurzgeschlossene und offene Stichleitung',
  text: S`Eine verlustlose Leitung hat $Z_W = ${tn(l2.ZW)}\,\Omega$ und $v = ${tn(l2.v / 1e8)}\cdot10^8\,\text{m/s}$. Betriebsfrequenz $f = ${tq(l2.f, 'Hz')}$.`,
  parts: [
    {
      l: 'a', pts: 2,
      q: S`Leiten Sie aus den Leitungsgleichungen die Eingangsimpedanz einer am Ende kurzgeschlossenen Leitung der Länge $l$ her.`,
      sol: [
        S`Verlustlos: $\gamma = j\beta$, $\cosh(j\beta l) = \cos\beta l$, $\sinh(j\beta l) = j\sin\beta l$. Kurzschluss am Ende: $\underline U(0) = 0$.`,
        S`$\underline U(l) = jZ_W\sin(\beta l)\,\underline I(0)$, $\;\underline I(l) = \cos(\beta l)\,\underline I(0)$ $\Rightarrow$ $\underline Z_e = \dfrac{\underline U(l)}{\underline I(l)} = jZ_W\tan(\beta l)$.`,
      ],
    },
    {
      l: 'b', pts: 4,
      q: S`Die Leitung soll wie eine Induktivität mit $X_L = ${tn(l2.X)}\,\Omega$ wirken. Wie lang muss sie (mindestens) sein?`,
      answers: [ans('l', 'l', l2.l, 'cm', 1e-2)],
      sol: [
        S`$Z_W\tan\beta l = X_L \Rightarrow \tan\beta l = ${tn(l2.X / l2.ZW)} = \sqrt3 \Rightarrow \beta l = \pi/3$.`,
        S`$\lambda = v/f = ${tu(l2.lam, 'm')}$, $\beta = 2\pi/\lambda$: $\;l = \dfrac{\pi/3}{2\pi}\,\lambda = \dfrac\lambda6 = ${tu(l2.l, 'cm', 1e-2)}$.`,
      ],
    },
    {
      l: 'c', pts: 2,
      q: S`Welcher Induktivität entspricht das?`,
      answers: [ans('L', 'L', l2.Leq, 'nH', 1e-9)],
      sol: [S`$L = X_L/\omega = \dfrac{${tn(l2.X)}\,\Omega}{2\pi\cdot${tq(l2.f, 'Hz')}} = ${tu(l2.Leq, 'nH', 1e-9)}$.`],
    },
    {
      l: 'd', pts: 2,
      q: S`Eine <b>offene</b> Leitung der Länge $\lambda/8$ wird angeschlossen. Welche Kapazität stellt sie dar?`,
      answers: [ans('C', 'C', l2.Ceq, 'pF', 1e-12)],
      sol: [S`Leerlauf: $\underline Z_e = -jZ_W\cot\beta l$, mit $\beta l = \pi/4$: $\cot\frac\pi4 = 1$, also $\underline Z_e = -j${tn(l2.Xc)}\,\Omega$. $\;C = \dfrac{1}{\omega\,X_C} = ${tu(l2.Ceq, 'pF', 1e-12)}$.`],
    },
  ],
};

// ------------------------------------------------------------------ P1 Schleifenimpedanz
const p1 = (() => {
  const U0 = 231, R = 20, U1 = 222, IN = 32;
  const I = U1 / R;
  const Zs = (U0 - U1) / I;
  const IF = U0 / Zs;
  const IaB = 5 * IN, IaC = 10 * IN;
  return { U0, R, U1, IN, I, Zs, IF, IaB, IaC, ZsMaxC: U0 / IaC };
})();

const P1 = {
  id: 'P1', topic: 'schutz', title: 'Schleifenimpedanz messen und Abschaltung prüfen',
  text: S`In einem TN-S-System wird die Schleifenimpedanz eines Endstromkreises gemessen. Leerlauf: $U_0 = ${tu(p1.U0, 'V')}$. Mit zugeschaltetem Prüfwiderstand $R = ${tu(p1.R, 'Ω')}$: $U_1 = ${tu(p1.U1, 'V')}$. Die Schleife sei rein ohmsch. Abgesichert ist mit einem LS-Schalter $I_N = ${tu(p1.IN, 'A')}$.`,
  parts: [
    {
      l: 'a', pts: 3,
      q: S`Berechnen Sie die Schleifenimpedanz $Z_S$.`,
      answers: [ans('Zs', 'Z_S', p1.Zs, 'Ω')],
      sol: [S`$I = U_1/R = ${tu(p1.I, 'A')}$; an der Schleife fällt $U_0-U_1 = ${tu(p1.U0 - p1.U1, 'V')}$ ab: $\;Z_S = \dfrac{U_0-U_1}{I} = ${tu(p1.Zs, 'Ω')}$.`],
    },
    {
      l: 'b', pts: 1,
      q: S`Wie groß ist der Kurzschlussstrom bei einem satten Körperschluss?`,
      answers: [ans('IF', 'I_F', p1.IF, 'A')],
      sol: [S`$I_F = U_0/Z_S = ${tu(p1.IF, 'A')}$.`],
    },
    {
      l: 'c', pts: 4,
      q: S`Ist die Abschaltbedingung ($t\le0{,}4$ s) mit Charakteristik B ($I_a = 5I_N$) bzw. C ($I_a = 10I_N$) erfüllt? Wie groß dürfte $Z_S$ bei C höchstens sein?`,
      choice: {
        opts: [S`B erfüllt, C erfüllt`, S`B erfüllt, C nicht erfüllt`, S`B nicht erfüllt, C erfüllt`, S`Beide nicht erfüllt`],
        ok: 1,
      },
      answers: [ans('ZsMax', S`Z_{S,\max}`, p1.ZsMaxC, 'Ω')],
      sol: [
        S`Bedingung: $I_F\ge I_a$ bzw. $Z_S\le U_0/I_a$.`,
        S`B: $I_a = ${tu(p1.IaB, 'A')} \le ${tu(p1.IF, 'A')}$, erfüllt. C: $I_a = ${tu(p1.IaC, 'A')} > ${tu(p1.IF, 'A')}$, <b>nicht</b> erfüllt.`,
        S`$Z_{S,\max} = \dfrac{${tn(p1.U0)}\,\text{V}}{${tn(p1.IaC)}\,\text{A}} = ${tu(p1.ZsMaxC, 'Ω')}$. Abhilfe: Typ B, größerer Querschnitt oder zusätzlich RCD.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ P2 Single Choice
const sc = (q, opts, ok, why) => ({ q, opts, ok, why });
const P2items = [
  sc(S`Woran erkennt man ein TN-C-System?`, [S`PE und N sind auf der ganzen Strecke getrennt.`, S`Schutz- und Neutralleiterfunktion liegen in einem gemeinsamen PEN-Leiter.`, S`Die Körper sind über eigene Erder geerdet.`, S`Der Sternpunkt ist nicht geerdet.`], 1, S`C = combined: PEN.`),
  sc(S`Ein erster Erdschluss im IT-System …`, [S`… muss sofort abgeschaltet werden.`, S`… wird gemeldet; der Betrieb darf weiterlaufen.`, S`… erzeugt einen sehr großen Kurzschlussstrom.`, S`… ist nicht möglich.`], 1, S`Der Sternpunkt ist isoliert, es gibt keinen geschlossenen Fehlerstromkreis. Erst der zweite Fehler wird gefährlich.`),
  sc(S`Was kennzeichnet das TT-System?`, [S`Die Körper sind mit einem Anlagenerder verbunden, der vom Betriebserder unabhängig ist.`, S`Die Körper sind über den PEN-Leiter mit dem Sternpunkt verbunden.`, S`Es gibt keinen Erder.`, S`Es darf kein RCD verwendet werden.`], 0, S`Zweites T: Körper eigenständig geerdet ("terre").`),
  sc(S`Ein RCD (FI-Schutzschalter) löst aus, wenn …`, [S`… der Laststrom den Nennstrom überschreitet.`, S`… die Summe der Ströme durch die überwachten Leiter den Bemessungsdifferenzstrom überschreitet.`, S`… die Spannung zu hoch ist.`, S`… die Frequenz abweicht.`], 1, S`Er vergleicht hin- und rückfließenden Strom; die Differenz fließt über Erde ab.`),
  sc(S`Maximal zulässige Abschaltzeit in TN-Endstromkreisen bis 32 A bei 230 V AC:`, [S`0,1 s`, S`0,2 s`, S`0,4 s`, S`5 s`], 2, S`0,4 s (5 s gilt für Verteilerstromkreise).`),
  sc(S`Momentanleistung einer symmetrischen, ohmschen Drehstromlast:`, [S`pendelt mit 100 Hz und wird zeitweise null.`, S`ist zeitlich konstant.`, S`ist im Mittel null.`, S`hat dreifache Netzfrequenz.`], 1, S`Die drei $\sin^2$-Terme ergänzen sich zu einer Konstanten.`),
  sc(S`Verhältnis Leiterspannung zu Strangspannung im symmetrischen Drehstromsystem:`, [S`$1$`, S`$\sqrt2$`, S`$\sqrt3$`, S`$3$`], 2, S`$2\sin(\pi/3) = \sqrt3$.`),
  sc(S`Eine verlustlose $\lambda/2$-Leitung mit Abschluss $\underline Z_2$ hat die Eingangsimpedanz …`, [S`$\underline Z_2$`, S`$Z_W^2/\underline Z_2$`, S`$0$`, S`$\infty$`], 0, S`$\tan(\beta\lambda/2) = \tan\pi = 0$: transformiert auf sich selbst.`),
  sc(S`Eine am Ende kurzgeschlossene verlustlose $\lambda/4$-Leitung wirkt am Eingang wie …`, [S`ein Kurzschluss.`, S`ein Leerlauf.`, S`ihr Wellenwiderstand.`, S`eine reine Induktivität beliebiger Größe.`], 1, S`$Z_W^2/0\to\infty$.`),
];

const P2 = {
  id: 'P2', topic: 'schutz', title: 'Single Choice: Netzformen, Drehstrom, Leitungen',
  text: S`Es ist jeweils genau eine Antwort richtig (je 1 Punkt).`,
  parts: P2items.map((it, i) => ({
    l: String.fromCharCode(97 + i), pts: 1, q: it.q,
    choice: { opts: it.opts, ok: it.ok },
    sol: [it.why],
  })),
};

export const OTHER = [F1, F2, F3, F4, D1, D2, D3, D4, L1, L2, P1, P2];
export const OTHER_DATA = { f1, f2, f3, f4, d1, d2, d3, d4, l1, l2, p1 };
export { cmul };
