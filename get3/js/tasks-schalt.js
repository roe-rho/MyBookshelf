// Aufgaben zu Schaltvorgängen (Klausur-Aufgabe 2). Alle Zahlen werden hier berechnet,
// nicht von Hand eingetragen; tests/tasks.test.js rechnet sie unabhängig nach.
import { S, tn, tq, tu, ans } from './tex.js';
import { stepUnderdamped } from './core.js';

const e = Math.exp;
const PI = Math.PI;

// ------------------------------------------------------------------ S1
const s1 = (() => {
  const R = 4.7e3, Cc = 22e-6, U0 = 24, u0 = 6, tq1 = 0.05, u1 = 20;
  const tau = R * Cc;
  const uAt = (t) => U0 + (u0 - U0) * e(-t / tau);
  const t1 = tau * Math.log((U0 - u0) / (U0 - u1));
  const i0 = (U0 - u0) / R;
  return { R, Cc, U0, u0, tq1, u1, tau, uq: uAt(tq1), t1, i0, uAt };
})();

const S1 = {
  id: 'S1', topic: 'schalt', title: 'RC-Tiefpass mit vorgeladenem Kondensator',
  fig: { type: 'fig', id: 'rcTiefpass' },
  sim: { id: 'rc', params: { U0: 24, R1: 4700, R2: 100e3, C: 22e-6 }, pos0: '2', init: 'custom', x0: [6], events: [{ t: 0, pos: '1' }] },
  text: S`Gegeben ist der RC-Tiefpass aus der Vorlesung. Vor dem Einschalten ist der Eingang offen und der Kondensator bereits teilweise geladen, es gilt $u_A(t=-0)=u_{A0}=${tq(s1.u0, 'V')}$. Bei $t=0$ wird die Eingangsspannung $u_E(t)=U_0\cdot\sigma(t)$ mit $U_0=${tq(s1.U0, 'V')}$ angelegt. Es gilt $R=${tq(s1.R, 'Ω')}$ und $C=${tq(s1.Cc, 'F')}$.`,
  parts: [
    {
      l: 'a', pts: 3,
      q: S`Transformieren Sie die Differentialgleichung $u_A + RC\cdot\dot u_A = u_E$ in den Bildbereich und lösen Sie nach $U_A(s)$ auf (allgemein, mit $u_{A0}$).`,
      sol: [
        S`Differentiationssatz: aus $\dot u_A(t)$ wird $s\cdot U_A(s) - u_A(-0)$. Der Anfangswert taucht also automatisch auf.
        \[ U_A(s) + RC\cdot\big(s\,U_A(s) - u_{A0}\big) = U_E(s) \]`,
        S`$U_A(s)$ ausklammern und die Anfangsbedingung auf die rechte Seite bringen:
        \[ (RC\,s + 1)\,U_A(s) = U_E(s) + RC\,u_{A0} \]`,
        S`\[ \boxed{U_A(s) = \frac{1}{RC\,s+1}\,U_E(s) + \frac{RC\,u_{A0}}{RC\,s+1}} \]
        Erster Term: Wirkung der Anregung ($G(s)\cdot U_E(s)$). Zweiter Term: Wirkung der Anfangsbedingung ($Y_0(s)$).`,
      ],
    },
    {
      l: 'b', pts: 5,
      q: S`Berechnen Sie $u_A(t)$ für $t\ge 0$. Geben Sie die Zeitkonstante $\tau$ und den Wert $u_A(t=${tu(s1.tq1, 'ms', 1e-3, 3)})$ an.`,
      answers: [ans('tau', S`\tau`, s1.tau, 'ms', 1e-3), ans('uq', S`u_A(${tu(s1.tq1, 'ms', 1e-3, 3)})`, s1.uq, 'V', 1)],
      sol: [
        S`Anregung transformieren: $u_E(t)=U_0\,\sigma(t)\;\circ\!\!-\!\!\bullet\; U_E(s)=\dfrac{U_0}{s}$. Mit $\tau = RC$:
        \[ U_A(s) = \frac{U_0}{s\,(\tau s+1)} + \frac{\tau\,u_{A0}}{\tau s+1} \]`,
        S`Korrespondenzen aus der Tabelle: $\dfrac{1}{s(Ts+1)} \;\bullet\!\!-\!\!\circ\; 1-e^{-t/T}$ und $\dfrac{1}{Ts+1}\;\bullet\!\!-\!\!\circ\;\dfrac1T e^{-t/T}$. Beim zweiten Term kürzt sich das $\tau$:
        \[ u_A(t) = U_0\big(1-e^{-t/\tau}\big) + u_{A0}\,e^{-t/\tau} = U_0 + (u_{A0}-U_0)\,e^{-t/\tau} \]`,
        S`Kontrolle mit der Merkformel $x(t)=x(\infty)+\big(x(+0)-x(\infty)\big)e^{-t/\tau}$: Anfangswert $u_A(+0)=u_{A0}$ (Kondensatorspannung springt nicht), Endwert $u_A(\infty)=U_0$ (Kondensator = Leerlauf). Passt.`,
        S`Zahlen: $\tau = RC = ${tq(s1.R, 'Ω')}\cdot ${tq(s1.Cc, 'F')} = ${tu(s1.tau, 'ms', 1e-3)}$
        \[ u_A(t) = ${tn(s1.U0)}\,\text{V} - ${tn(s1.U0 - s1.u0)}\,\text{V}\cdot e^{-t/${tu(s1.tau, 'ms', 1e-3)}} \]
        \[ u_A(${tu(s1.tq1, 'ms', 1e-3, 3)}) = ${tn(s1.U0)}\,\text{V} - ${tn(s1.U0 - s1.u0)}\,\text{V}\cdot e^{-${tn(s1.tq1 / s1.tau)}} = ${tu(s1.uq, 'V')} \]`,
      ],
    },
    {
      l: 'c', pts: 3,
      q: S`Zu welchem Zeitpunkt $t_1$ erreicht die Ausgangsspannung den Wert $${tq(s1.u1, 'V')}$?`,
      answers: [ans('t1', 't_1', s1.t1, 'ms', 1e-3)],
      sol: [
        S`Gleichung ansetzen und nach der e-Funktion auflösen:
        \[ U_0 - (U_0-u_{A0})\,e^{-t_1/\tau} = ${tn(s1.u1)}\,\text{V} \;\Rightarrow\; e^{-t_1/\tau} = \frac{U_0-${tn(s1.u1)}\,\text{V}}{U_0-u_{A0}} = \frac{${tn(s1.U0 - s1.u1)}}{${tn(s1.U0 - s1.u0)}} \]`,
        S`Logarithmieren (Kehrwert spart das Minuszeichen):
        \[ t_1 = \tau\cdot\ln\frac{U_0-u_{A0}}{U_0-${tn(s1.u1)}\,\text{V}} = ${tu(s1.tau, 'ms', 1e-3)}\cdot\ln(${tn((s1.U0 - s1.u0) / (s1.U0 - s1.u1))}) = ${tu(s1.t1, 'ms', 1e-3)} \]`,
      ],
    },
    {
      l: 'd', pts: 3,
      q: S`Bestimmen Sie den Strom $i(t)$ und seinen Wert unmittelbar nach dem Einschalten, $i(+0)$. Welchen Wert hatte er bei $t=-0$?`,
      answers: [ans('i0', 'i(+0)', s1.i0, 'mA', 1e-3)],
      sol: [
        S`Kondensatorgleichung: $i = C\,\dot u_A = C\cdot\dfrac{U_0-u_{A0}}{\tau}\,e^{-t/\tau} = \dfrac{U_0-u_{A0}}{R}\,e^{-t/\tau}$.`,
        S`\[ i(+0) = \frac{U_0-u_{A0}}{R} = \frac{${tn(s1.U0 - s1.u0)}\,\text{V}}{${tq(s1.R, 'Ω')}} = ${tu(s1.i0, 'mA', 1e-3)} \]
        Bei $t=-0$ war der Eingang offen, also $i(-0)=0$. <b>Der Strom springt</b>, die Kondensatorspannung nicht.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ S2
const s2 = (() => {
  const R = 50, L = 0.2, U0 = 10;
  const tau = L / R;
  const ts = 2 * tau;
  const uLeft = U0 * e(-ts / tau);
  const uRight = U0 * (1 - e(ts / tau)) * e(-ts / tau);
  const iTs = (U0 / R) * (1 - e(-ts / tau));
  const uAt = (t) => (t < 0 ? 0 : t < ts ? U0 * e(-t / tau) : U0 * (1 - e(ts / tau)) * e(-t / tau));
  return { R, L, U0, tau, ts, uLeft, uRight, iTs, uAt };
})();

const S2 = {
  id: 'S2', topic: 'schalt', title: 'RL-Hochpass mit Rechteckimpuls',
  fig: { type: 'fig', id: 'rlHochpass' },
  sig: { kind: 'pulse', U0: s2.U0, t1: s2.ts, label: 't^*' },
  sim: { id: 'rl', params: { U0: 10, R1: 50, R2: 100e3, L: 0.2, off: 'kurz' }, pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }, { t: 0.008, pos: '2' }] },
  text: S`Das Netzwerk wird mit einem Rechteckimpuls der Höhe $U_0=${tq(s2.U0, 'V')}$ angeregt, der bei $t=0$ beginnt und bei $t^*$ endet. Es gilt $R=${tq(s2.R, 'Ω')}$, $L=${tq(s2.L, 'H')}$ und
  \[ t^* = 2\cdot\frac{L}{R}. \]
  Der Strom durch die Spule zum Zeitpunkt $t=0$ beträgt $i_{L0}$.`,
  parts: [
    {
      l: 'a', pts: 6,
      q: S`Berechnen Sie die Laplace-Transformierte $U_A(s)$ für eine beliebige Eingangsspannung $U_E(s)$ und einen beliebigen Anfangsstrom $i_{L0}$.`,
      sol: [
        S`Ersatzschaltung im Bildbereich (Weg 3): Die Spule wird zu $sL$ in Reihe mit einer Spannungsquelle $L\,i_{L0}$, also $U_A(s) = sL\,I(s) - L\,i_{L0}$.`,
        S`Masche: $U_E(s) = R\,I(s) + U_A(s)$. Aus der Spulengleichung: $I(s) = \dfrac{U_A(s) + L\,i_{L0}}{sL} = \dfrac{U_A(s)}{sL} + \dfrac{i_{L0}}{s}$.`,
        S`Einsetzen:
        \[ U_E(s) = R\left(\frac{U_A(s)}{sL} + \frac{i_{L0}}{s}\right) + U_A(s) = U_A(s)\left(1 + \frac{R}{sL}\right) + \frac{R\,i_{L0}}{s} \]`,
        S`Mit $sL$ multiplizieren und auflösen:
        \[ \boxed{U_A(s) = \frac{sL}{sL+R}\,U_E(s) - \frac{R\,L}{sL+R}\,i_{L0}} \]`,
      ],
    },
    {
      l: 'b', pts: 6,
      q: S`Berechnen Sie $u_A(t)$ im Intervall $0\le t\le t^*$ für $i_{L0}=0$. Welchen Wert hat $u_A$ unmittelbar vor dem Impulsende?`,
      answers: [ans('ul', 'u_A(t^*-0)', s2.uLeft, 'V')],
      sol: [
        S`Im Intervall ist die Anregung ein Sprung: $U_E(s)=U_0/s$. Mit $i_{L0}=0$ und $\tau = L/R$:
        \[ U_A(s) = \frac{sL}{sL+R}\cdot\frac{U_0}{s} = \frac{L\,U_0}{sL+R} = U_0\,\frac{\tau}{\tau s+1} \]`,
        S`Korrespondenz $\dfrac{1}{Ts+1}\bullet\!\!-\!\!\circ\dfrac1Te^{-t/T}$:
        \[ u_A(t) = U_0\,e^{-t/\tau},\qquad 0\le t\le t^* \]
        Plausibel: bei $t=+0$ ist $i_L=0$, also fällt an $R$ nichts ab und die ganze Spannung liegt an der Spule.`,
        S`$\tau = ${tu(s2.tau, 'ms', 1e-3)}$, $t^* = 2\tau$:
        \[ u_A(t^*-0) = U_0\,e^{-2} = ${tn(s2.U0)}\,\text{V}\cdot ${tn(e(-2))} = ${tu(s2.uLeft, 'V')} \]`,
      ],
    },
    {
      l: 'c', pts: 7,
      q: S`Berechnen Sie $u_A(t)$ für $t>t^*$ und den Wert unmittelbar nach dem Impulsende, $u_A(t^*+0)$.`,
      answers: [ans('ur', 'u_A(t^*+0)', s2.uRight, 'V')],
      sol: [
        S`Den Impuls als Differenz zweier Sprünge schreiben: $u_E(t) = U_0\,\sigma(t) - U_0\,\sigma(t-t^*)$. Verschiebungssatz: $\sigma(t-t^*)\circ\!\!-\!\!\bullet\,\dfrac{e^{-st^*}}{s}$.
        \[ U_E(s) = \frac{U_0}{s}\big(1-e^{-st^*}\big) \]`,
        S`\[ U_A(s) = U_0\,\frac{\tau}{\tau s+1} - U_0\,\frac{\tau}{\tau s+1}\,e^{-st^*} \]
        Der zweite Term ist der erste, um $t^*$ verschoben:
        \[ u_A(t) = U_0\,e^{-t/\tau} - U_0\,e^{-(t-t^*)/\tau} = U_0\big(1-e^{t^*/\tau}\big)\,e^{-t/\tau} = U_0\,(1-e^{2})\,e^{-t/\tau} \]`,
        S`Bei $t=t^*+0$:
        \[ u_A(t^*+0) = U_0(1-e^2)\,e^{-2} = U_0\,(e^{-2}-1) = ${tu(s2.uRight, 'V')} \]`,
      ],
    },
    {
      l: 'd', pts: 3,
      q: S`Berechnen Sie den Spulenstrom $i_L(t^*)$ und begründen Sie, warum $u_A$ bei $t^*$ um genau $-U_0$ springt.`,
      answers: [ans('il', 'i_L(t^*)', s2.iTs, 'mA', 1e-3)],
      sol: [
        S`Im ersten Intervall: $i_L(t) = \dfrac{u_E - u_A}{R} = \dfrac{U_0}{R}\big(1-e^{-t/\tau}\big)$, also
        \[ i_L(t^*) = \frac{${tn(s2.U0)}\,\text{V}}{${tn(s2.R)}\,\Omega}\,(1-e^{-2}) = ${tu(s2.iTs, 'mA', 1e-3)} \]`,
        S`Der Spulenstrom ist stetig. Damit ist auch $u_R = R\,i_L$ stetig. Wegen $u_A = u_E - u_R$ muss jeder Sprung von $u_E$ eins zu eins in $u_A$ auftauchen: $\Delta u_A = \Delta u_E = -U_0$. Kontrolle: $${tn(s2.uLeft)} - ${tn(s2.U0)} = ${tn(s2.uRight)}$ V.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ S3
const s3 = (() => {
  const U0 = 12, R1 = 10e3, R2 = 4.7e3, Cc = 47e-6, t1 = 0.5;
  const tau1 = R1 * Cc, tau2 = R2 * Cc;
  const uc1 = U0 * (1 - e(-t1 / tau1));
  const iLeft = (U0 - uc1) / R1;
  const iRight = -uc1 / R2;
  const W = 0.5 * Cc * uc1 * uc1;
  return { U0, R1, R2, Cc, t1, tau1, tau2, uc1, iLeft, iRight, W };
})();

const S3 = {
  id: 'S3', topic: 'schalt', title: 'Laden und Entladen: zwei Schaltzeitpunkte',
  fig: { type: 'model', id: 'rc', pos: '2' },
  sim: { id: 'rc', params: { U0: 12, R1: 10e3, R2: 4.7e3, C: 47e-6 }, pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }, { t: 0.5, pos: '2' }] },
  text: S`Der Kondensator ist vollständig entladen, der Schalter $S$ steht in Stellung 2. Bei $t=0$ wird $S$ in Stellung 1 gebracht, bei $t_1=${tu(s3.t1, 's')}$ wieder in Stellung 2. Es gilt $U_0=${tq(s3.U0, 'V')}$, $R_1=${tq(s3.R1, 'Ω')}$, $R_2=${tq(s3.R2, 'Ω')}$, $C=${tq(s3.Cc, 'F')}$.`,
  parts: [
    {
      l: 'a', pts: 4,
      q: S`Geben Sie für den ersten Abschnitt $0\le t\lt t_1$ Anfangswert, Endwert und Zeitkonstante von $u_C$ an.`,
      answers: [ans('tau1', S`\tau_1`, s3.tau1, 'ms', 1e-3)],
      sol: [
        S`Anfangswert: $u_C(+0)=u_C(-0)=0$, weil die Kondensatorspannung nicht springen kann.`,
        S`Endwert: Für $t\to\infty$ fließt kein Strom mehr (Kondensator = Leerlauf), an $R_1$ fällt nichts ab: $u_C(\infty)=U_0=${tq(s3.U0, 'V')}$.`,
        S`Zeitkonstante: Quelle kurzschließen und vom Kondensator aus in die Schaltung schauen. In Stellung 1 sieht er nur $R_1$ ($R_2$ hängt am offenen Kontakt):
        \[ \tau_1 = R_1 C = ${tq(s3.R1, 'Ω')}\cdot${tq(s3.Cc, 'F')} = ${tu(s3.tau1, 'ms', 1e-3)} \]`,
      ],
    },
    {
      l: 'b', pts: 5,
      q: S`Berechnen Sie $u_C(t)$ für $0\le t\le t_1$ und den Wert $u_C(t_1)$.`,
      answers: [ans('uc1', S`u_C(t_1)`, s3.uc1, 'V')],
      sol: [
        S`Bildbereich: $U_C(s) = \dfrac{U_0}{s(\tau_1 s+1)}\;\bullet\!\!-\!\!\circ\;u_C(t) = U_0\big(1-e^{-t/\tau_1}\big)$. (Gleiches Ergebnis wie mit der Merkformel.)`,
        S`\[ u_C(t_1) = ${tn(s3.U0)}\,\text{V}\cdot\big(1-e^{-${tn(s3.t1)}/${tn(s3.tau1)}}\big) = ${tn(s3.U0)}\,\text{V}\cdot(1-${tn(e(-s3.t1 / s3.tau1))}) = ${tu(s3.uc1, 'V')} \]`,
      ],
    },
    {
      l: 'c', pts: 6,
      q: S`Berechnen Sie $u_C(t)$ für $t>t_1$. Wie groß ist der Kondensatorstrom $i_C$ unmittelbar vor und nach dem Umschalten?`,
      answers: [ans('tau2', S`\tau_2`, s3.tau2, 'ms', 1e-3), ans('ir', S`i_C(t_1+0)`, s3.iRight, 'mA', 1e-3)],
      sol: [
        S`Neue Zeitachse $t' = t-t_1$ ab dem Umschalten. Der Endzustand des ersten Abschnitts ist der Anfangszustand des zweiten: $u_C(t_1+0)=u_C(t_1-0)=${tu(s3.uc1, 'V')}$.`,
        S`In Stellung 2 entlädt sich $C$ über $R_2$: Endwert $0$, Zeitkonstante $\tau_2 = R_2 C = ${tu(s3.tau2, 'ms', 1e-3)}$. Im Bildbereich ($t'$-Achse, keine Quelle):
        \[ U_C(s) = \frac{\tau_2\,u_C(t_1)}{\tau_2 s + 1}\;\bullet\!\!-\!\!\circ\; u_C(t) = u_C(t_1)\,e^{-(t-t_1)/\tau_2},\quad t>t_1 \]`,
        S`Ströme (Pfeil in den Kondensator):
        \[ i_C(t_1-0) = \frac{U_0-u_C(t_1)}{R_1} = ${tu(s3.iLeft, 'mA', 1e-3)},\qquad i_C(t_1+0) = -\frac{u_C(t_1)}{R_2} = ${tu(s3.iRight, 'mA', 1e-3)} \]
        Der Strom kehrt beim Umschalten schlagartig seine Richtung um, $u_C$ bleibt stetig.`,
      ],
    },
    {
      l: 'd', pts: 3,
      q: S`Welche Energie ist bei $t_1$ im Kondensator gespeichert? Wie viel davon wird nach $t_1$ in $R_2$ in Wärme umgesetzt?`,
      answers: [ans('W', 'W_C(t_1)', s3.W, 'mJ', 1e-3)],
      sol: [
        S`\[ W_C(t_1) = \tfrac12\,C\,u_C(t_1)^2 = \tfrac12\cdot${tq(s3.Cc, 'F')}\cdot(${tu(s3.uc1, 'V')})^2 = ${tu(s3.W, 'mJ', 1e-3)} \]`,
        S`Nach $t_1$ gibt es keine Quelle mehr im Kreis; der Kondensator entlädt sich vollständig. Die gesamte Energie $${tu(s3.W, 'mJ', 1e-3)}$ wird in $R_2$ umgesetzt.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ S4
const s4 = (() => {
  const U0 = 24, R1 = 12, R2 = 1200, L = 0.6, uMax = 100;
  const iL0 = U0 / R1;
  const tau = L / R2;
  const uL0 = -iL0 * R2;
  const R2max = uMax / iL0;
  const tauMax = L / R2max;
  return { U0, R1, R2, L, uMax, iL0, tau, uL0, R2max, tauMax };
})();

const S4 = {
  id: 'S4', topic: 'schalt', title: 'Abschalten einer Spule: die Spannungsspitze',
  fig: { type: 'model', id: 'rl', pos: '1', o: { offen: true } },
  sim: { id: 'rl', params: { U0: 24, R1: 12, R2: 1200, L: 0.6, off: 'offen' }, pos0: '1', init: 'steady', events: [{ t: 0, pos: '2' }] },
  text: S`Der Schalter $S$ steht seit langer Zeit in Stellung 1. Bei $t=0$ wird er in Stellung 2 gelegt; dort ist der Kontakt offen, die Quelle samt $R_1$ ist danach vom Rest getrennt. Es gilt $U_0=${tq(s4.U0, 'V')}$, $R_1=${tq(s4.R1, 'Ω')}$, $R_2=${tq(s4.R2, 'Ω')}$, $L=${tq(s4.L, 'H')}$.`,
  parts: [
    {
      l: 'a', pts: 4,
      q: S`Bestimmen Sie $i_L$, $i_{R2}$ und $u_L$ unmittelbar vor dem Umschalten ($t=-0$).`,
      answers: [ans('iL0', S`i_L(-0)`, s4.iL0, 'A')],
      sol: [
        S`Stationärer Zustand bei Gleichspannung: alle Größen konstant, also $u_L = L\,\dfrac{di_L}{dt} = 0$. Die Spule wirkt wie ein Kurzschluss.`,
        S`Damit liegt an $R_2$ keine Spannung: $i_{R2}(-0)=0$. Der ganze Strom fließt durch $R_1$ und die Spule:
        \[ i_L(-0) = \frac{U_0}{R_1} = \frac{${tn(s4.U0)}\,\text{V}}{${tn(s4.R1)}\,\Omega} = ${tu(s4.iL0, 'A')} \]`,
      ],
    },
    {
      l: 'b', pts: 6,
      q: S`Stellen Sie die Ersatzschaltung im Bildbereich für $t\ge0$ auf und berechnen Sie $i_L(t)$.`,
      answers: [ans('tau', S`\tau`, s4.tau, 'ms', 1e-3)],
      sol: [
        S`Nach dem Öffnen bleibt nur die Masche aus Spule und $R_2$. Die Spule wird zu $sL$ in Reihe mit der Quelle $L\,i_{L0}$ (Anfangsbedingung).`,
        S`Maschenumlauf in Richtung von $i_L$: $\;sL\,I_L(s) - L\,i_{L0} + R_2\,I_L(s) = 0$
        \[ I_L(s) = \frac{L\,i_{L0}}{sL+R_2} = i_{L0}\,\frac{\tau}{\tau s+1},\qquad \tau = \frac{L}{R_2} \]`,
        S`\[ i_L(t) = i_{L0}\,e^{-t/\tau},\qquad \tau = \frac{${tn(s4.L)}\,\text{H}}{${tn(s4.R2)}\,\Omega} = ${tu(s4.tau, 'ms', 1e-3)} \]`,
      ],
    },
    {
      l: 'c', pts: 3,
      q: S`Berechnen Sie $u_L(t)$ und den Wert $u_L(+0)$. Vergleichen Sie mit $U_0$.`,
      answers: [ans('uL0', S`u_L(+0)`, s4.uL0, 'V')],
      sol: [
        S`Die Spule treibt ihren Strom durch $R_2$ weiter, und zwar von unten nach oben durch $R_2$. Mit den Zählpfeilen: $u_L = -R_2\,i_L$.
        \[ u_L(t) = -R_2\,i_{L0}\,e^{-t/\tau},\qquad u_L(+0) = -${tn(s4.R2)}\,\Omega\cdot${tu(s4.iL0, 'A')} = ${tu(s4.uL0, 'V')} \]`,
        S`Das ist das $${tn(Math.abs(s4.uL0 / s4.U0))}$-fache der Quellenspannung, obwohl im Kreis nur $${tn(s4.U0)}$ V Quelle war. Der <b>Strom</b> ist stetig, die <b>Spannung</b> stellt sich so ein, wie der Strom es erzwingt. Deshalb brauchen Relais und Schütze eine Freilaufdiode.`,
      ],
    },
    {
      l: 'd', pts: 3,
      q: S`Wie groß darf $R_2$ höchstens sein, damit $|u_L|$ den Wert $${tq(s4.uMax, 'V')}$ nicht überschreitet? Welche Zeitkonstante ergibt sich dann?`,
      answers: [ans('R2max', S`R_{2,\max}`, s4.R2max, 'Ω'), ans('tauMax', S`\tau`, s4.tauMax, 'ms', 1e-3)],
      sol: [
        S`Die Spitze ist $|u_L(+0)| = R_2\,i_{L0} \le ${tn(s4.uMax)}$ V:
        \[ R_{2,\max} = \frac{${tn(s4.uMax)}\,\text{V}}{${tu(s4.iL0, 'A')}} = ${tu(s4.R2max, 'Ω')} \]`,
        S`\[ \tau = \frac{L}{R_{2,\max}} = \frac{${tn(s4.L)}\,\text{H}}{${tn(s4.R2max)}\,\Omega} = ${tu(s4.tauMax, 'ms', 1e-3)} \]
        Zielkonflikt: kleineres $R_2$ heißt kleinere Spitze, aber langsameres Abklingen.`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ S5
const s5 = (() => {
  const R = 30, L = 0.25, Cc = 100e-6, U0 = 50;
  const w0 = 1 / Math.sqrt(L * Cc);
  const D = (R / 2) * Math.sqrt(Cc / L);
  const wD = w0 * Math.sqrt(1 - D * D);
  const tm = PI / wD;
  const umax = U0 * (1 + e((-D * PI) / Math.sqrt(1 - D * D)));
  const Rgr = 2 * Math.sqrt(L / Cc);
  return { R, L, Cc, U0, w0, D, wD, tm, umax, Rgr, uAt: (t) => U0 * stepUnderdamped(w0, D, t) };
})();

const S5 = {
  id: 'S5', topic: 'schalt', title: 'Reihenschwingkreis: Einschalten und Überschwingen',
  fig: { type: 'model', id: 'rlc', pos: '2' },
  sim: { id: 'rlc', params: { U0: 50, R: 30, L: 0.25, C: 100e-6 }, pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }] },
  text: S`Zum Zeitpunkt $t=0$ wird $S$ von Stellung 2 in Stellung 1 gelegt; damit gilt $u_E(t)=U_0\,\sigma(t)$. Der Strom zum Zeitpunkt $t=0$ beträgt $i(0)=i_0$, die Kondensatorspannung $u_C(0)=u_{C0}$. Es gilt $R=${tq(s5.R, 'Ω')}$, $L=${tq(s5.L, 'H')}$, $C=${tq(s5.Cc, 'F')}$ und $U_0=${tq(s5.U0, 'V')}$.`,
  parts: [
    {
      l: 'a', pts: 7,
      q: S`Berechnen Sie den Strom $I(s)$ im Bildbereich in Abhängigkeit von $U_E(s)$, $i_0$ und $u_{C0}$.`,
      sol: [
        S`Bildbereich-Ersatzschaltung: $R$; Spule $sL$ mit Quelle $L\,i_0$; Kondensator $\dfrac{1}{sC}$ mit Quelle $\dfrac{u_{C0}}{s}$.`,
        S`Masche:
        \[ U_E(s) = R\,I(s) + sL\,I(s) - L\,i_0 + \frac{1}{sC}\,I(s) + \frac{u_{C0}}{s} \]`,
        S`Nach $I(s)$ auflösen und mit $sC$ erweitern:
        \[ \boxed{I(s) = \frac{sC\,U_E(s) + LC\,s\,i_0 - C\,u_{C0}}{LC\,s^2 + RC\,s + 1}} \]
        Kontrolle der Einheiten: $LC$ in $\text{s}^2$, $RC$ in s. Passt.`,
      ],
    },
    {
      l: 'b', pts: 7,
      q: S`Bestimmen Sie für $i_0=0$, $u_{C0}=0$ die Eigenkreisfrequenz $\omega_0$, den Dämpfungsgrad $D$ und $\omega_D$, und geben Sie $i(t)$ an.`,
      answers: [ans('w0', S`\omega_0`, s5.w0, '1/s'), ans('D', 'D', s5.D, ''), ans('wD', S`\omega_D`, s5.wD, '1/s')],
      sol: [
        S`Nenner in Standardform: $N(s) = LC\,s^2 + RC\,s + 1 = \dfrac{s^2}{\omega_0^2} + \dfrac{2D}{\omega_0}s + 1$. Koeffizientenvergleich:
        \[ \omega_0 = \frac{1}{\sqrt{LC}} = ${tu(s5.w0, '1/s')},\qquad D = \frac{RC\,\omega_0}{2} = \frac{R}{2}\sqrt{\frac CL} = ${tn(s5.D)} \]`,
        S`$D\lt 1$: schwingungsfähig. $\omega_D = \omega_0\sqrt{1-D^2} = ${tu(s5.wD, '1/s')}$.`,
        S`Mit $U_E = U_0/s$ kürzt sich das $s$:
        \[ I(s) = \frac{C\,U_0}{LC\,s^2+RC\,s+1} = \frac{U_0}{L\,\omega_0^2}\cdot\frac{\omega_0^2}{s^2+2D\omega_0 s+\omega_0^2} \]
        Korrespondenz $\dfrac{\omega_0^2}{s^2+2D\omega_0s+\omega_0^2}\bullet\!\!-\!\!\circ\dfrac{\omega_0}{\sqrt{1-D^2}}e^{-D\omega_0t}\sin(\omega_Dt)$:
        \[ i(t) = \frac{U_0}{L\,\omega_D}\,e^{-D\omega_0 t}\,\sin(\omega_D t) = ${tu(s5.U0 / (s5.L * s5.wD), 'A')}\cdot e^{-${tn(s5.D * s5.w0)}\,t/\text{s}}\,\sin(${tn(s5.wD)}\,t/\text{s}) \]`,
      ],
    },
    {
      l: 'c', pts: 6,
      q: S`Die Ausgangsspannung ist $u_A(t) = U_0\big[1-e^{-D\omega_0t}\big(\cos\omega_Dt+\tfrac{D}{\sqrt{1-D^2}}\sin\omega_Dt\big)\big]$. Wann erreicht sie ihr Maximum, und wie groß ist es?`,
      answers: [ans('tm', 't_m', s5.tm, 'ms', 1e-3), ans('um', S`u_{A,\max}`, s5.umax, 'V')],
      sol: [
        S`Abkürzung: $\dot u_A = i/C$. Das Maximum liegt beim ersten Nulldurchgang des Stroms, also bei $\sin(\omega_D t)=0$:
        \[ t_m = \frac{\pi}{\omega_D} = \frac{\pi}{${tn(s5.wD)}\,\text{s}^{-1}} = ${tu(s5.tm, 'ms', 1e-3)} \]`,
        S`Einsetzen: $\cos\pi=-1$, $\sin\pi=0$, $D\omega_0 t_m = \dfrac{D\pi}{\sqrt{1-D^2}}$:
        \[ u_{A,\max} = U_0\Big(1+e^{-D\pi/\sqrt{1-D^2}}\Big) = ${tn(s5.U0)}\,\text{V}\cdot(1+${tn(e((-s5.D * PI) / Math.sqrt(1 - s5.D * s5.D)))}) = ${tu(s5.umax, 'V')} \]
        Der Kondensator lädt sich kurzzeitig über $U_0$ hinaus auf (Überschwingen).`,
      ],
    },
    {
      l: 'd', pts: 3,
      q: S`Wie groß müsste $R$ sein, damit der aperiodische Grenzfall vorliegt?`,
      answers: [ans('Rgr', S`R_{gr}`, s5.Rgr, 'Ω')],
      sol: [
        S`Grenzfall heißt $D = 1$: $\dfrac{R}{2}\sqrt{\dfrac CL}=1$
        \[ R_{gr} = 2\sqrt{\frac LC} = 2\sqrt{\frac{${tn(s5.L)}\,\text{H}}{${tq(s5.Cc, 'F')}}} = ${tu(s5.Rgr, 'Ω')} \]`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ S6
const s6 = (() => {
  const R = 20, L = 0.1, U0 = 100, f = 50, tq1 = 0.01;
  const w = 2 * PI * f;
  const tau = L / R;
  const wt = w * tau;
  const K = U0 / (R * (1 + wt * wt));
  const iAt = (t) => K * (wt * e(-t / tau) - wt * Math.cos(w * t) + Math.sin(w * t));
  const amp = U0 / Math.sqrt(R * R + (w * L) ** 2);
  const phi = (Math.atan(wt) * 180) / PI;
  const a = (tau * tau) / (1 + wt * wt), b = -tau / (1 + wt * wt), d = 1 / (1 + wt * wt);
  return { R, L, U0, f, w, tau, wt, K, iq: iAt(tq1), tq1, amp, phi, a, b, d, iAt };
})();

const S6 = {
  id: 'S6', topic: 'schalt', title: 'RL-Glied an Wechselspannung (Partialbruchzerlegung)',
  fig: { type: 'fig', id: 'rlReihe' },
  text: S`Zum Zeitpunkt $t=0$ ist die Spule stromlos. Das Netzwerk wird mit $u_E(t)=U_0\cdot\sigma(t)\cdot\sin(\omega t)$ angeregt. Es gilt $U_0=${tq(s6.U0, 'V')}$, $f=${tq(s6.f, 'Hz')}$, $R=${tq(s6.R, 'Ω')}$, $L=${tq(s6.L, 'H')}$.`,
  parts: [
    {
      l: 'a', pts: 5,
      q: S`Stellen Sie die Differentialgleichung für $i(t)$ auf und berechnen Sie $I(s)$.`,
      sol: [
        S`Masche: $u_E = R\,i + L\,\dfrac{di}{dt}$. Mit $i(-0)=0$ in den Bildbereich: $U_E(s) = (R + sL)\,I(s)$.`,
        S`Anregung: $\sin(\omega t)\circ\!\!-\!\!\bullet\dfrac{\omega}{s^2+\omega^2}$. Mit $\tau = L/R$:
        \[ I(s) = \frac{U_0}{R}\cdot\frac{1}{\tau s+1}\cdot\frac{\omega}{s^2+\omega^2} \]`,
      ],
    },
    {
      l: 'b', pts: 10,
      q: S`Zerlegen Sie $I(s)$ geeignet, transformieren Sie zurück und geben Sie $i(t)$ an. Berechnen Sie $i(t=${tu(s6.tq1, 'ms', 1e-3, 3)})$.`,
      answers: [ans('iq', S`i(${tu(s6.tq1, 'ms', 1e-3, 3)})`, s6.iq, 'A')],
      sol: [
        S`Ansatz (wie in der Vorlesung, Übung 3.1):
        \[ \frac{1}{(\tau s+1)(s^2+\omega^2)} = \frac{a}{\tau s+1} + \frac{b\,s+d}{s^2+\omega^2} \]
        Hauptnenner: $a(s^2+\omega^2) + (bs+d)(\tau s+1) = 1$.`,
        S`Koeffizientenvergleich:
        \[ s^2:\; a + \tau b = 0,\qquad s^1:\; b + \tau d = 0,\qquad s^0:\; a\omega^2 + d = 1 \]
        Aus den ersten beiden: $b=-\tau d$, $a = \tau^2 d$. In die dritte: $d(1+\omega^2\tau^2)=1$:
        \[ d = \frac{1}{1+(\omega\tau)^2},\quad b = -\frac{\tau}{1+(\omega\tau)^2},\quad a = \frac{\tau^2}{1+(\omega\tau)^2} \]`,
        S`Rücktransformation, Term für Term: $\dfrac{a}{\tau s+1}\bullet\!\!-\!\!\circ\dfrac a\tau e^{-t/\tau}$, $\dfrac{s}{s^2+\omega^2}\bullet\!\!-\!\!\circ\cos\omega t$, $\dfrac{1}{s^2+\omega^2}\bullet\!\!-\!\!\circ\dfrac1\omega\sin\omega t$. Mit dem Vorfaktor $\dfrac{U_0\omega}{R}$:
        \[ i(t) = \frac{U_0}{R\,(1+(\omega\tau)^2)}\Big[\omega\tau\,e^{-t/\tau} - \omega\tau\cos(\omega t) + \sin(\omega t)\Big] \]`,
        S`Kontrolle bei $t=0$: $\omega\tau - \omega\tau + 0 = 0$. Der Spulenstrom startet stetig bei null.`,
        S`Zahlen: $\omega = ${tu(s6.w, '1/s')}$, $\tau = ${tu(s6.tau, 'ms', 1e-3)}$, $\omega\tau = ${tn(s6.wt)}$ (genau $\pi/2$), Vorfaktor $${tu(s6.K, 'A')}$. Bei $t = ${tu(s6.tq1, 'ms', 1e-3, 3)}$ ist $\omega t = \pi$: $\cos\pi=-1$, $\sin\pi = 0$:
        \[ i = ${tn(s6.K)}\,\text{A}\cdot\big(${tn(s6.wt)}\cdot e^{-2} + ${tn(s6.wt)}\big) = ${tu(s6.iq, 'A')} \]`,
      ],
    },
    {
      l: 'c', pts: 4,
      q: S`Wie groß ist die Amplitude $\hat\imath$ des eingeschwungenen Stroms, und um welchen Winkel eilt er der Spannung nach? Prüfen Sie mit der komplexen Wechselstromrechnung.`,
      answers: [ans('amp', S`\hat\imath`, s6.amp, 'A'), ans('phi', S`\varphi`, s6.phi, '°')],
      sol: [
        S`Stationärer Anteil aus (b): $\dfrac{U_0}{R(1+(\omega\tau)^2)}\big[\sin\omega t - \omega\tau\cos\omega t\big]$. Zusammenfassen mit $A\sin x - B\cos x = \sqrt{A^2+B^2}\,\sin(x-\arctan\tfrac BA)$:
        \[ \hat\imath = \frac{U_0}{R\sqrt{1+(\omega\tau)^2}},\qquad \varphi = \arctan(\omega\tau) \]`,
        S`Gegenprobe komplex: $\hat\imath = \dfrac{U_0}{|R+j\omega L|} = \dfrac{${tn(s6.U0)}\,\text{V}}{\sqrt{${tn(s6.R)}^2 + ${tn(s6.w * s6.L)}^2}\,\Omega} = ${tu(s6.amp, 'A')}$, $\;\varphi = \arctan\dfrac{\omega L}{R} = ${tu(s6.phi, '°')}$.`,
      ],
    },
    {
      l: 'd', pts: 3,
      q: S`Bei welchem Einschaltwinkel $\psi$ der Spannung $u_E = U_0\,\sigma(t)\sin(\omega t+\psi)$ tritt kein Ausgleichsvorgang auf?`,
      answers: [ans('psi', S`\psi`, s6.phi, '°')],
      sol: [
        S`Kein Ausgleichsvorgang heißt: Der stationäre Strom ist bei $t=0$ schon null, sonst müsste ein e-Anteil den Sprung auf den Anfangswert $i(0)=0$ ausgleichen.`,
        S`Stationär: $i_p(t) = \hat\imath\,\sin(\omega t + \psi - \varphi)$. Bedingung $i_p(0)=0$ $\Rightarrow$ $\psi = \varphi = ${tu(s6.phi, '°')}$ (oder $\varphi + 180°$).`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ S7
const s7 = (() => {
  const R1 = 10e3, R2 = 10e3, C1 = 20e-6, C2 = 10e-6, U0 = 10, tq1 = 0.5;
  const a2 = R1 * C1 * R2 * C2;
  const a1 = R1 * C1 + R2 * C2 + R1 * C2;
  const w0 = 1 / Math.sqrt(a2);
  const D = a1 / (2 * Math.sqrt(a2));
  // a2 s² + a1 s + 1 = (T1 s + 1)(T2 s + 1):  T1 + T2 = a1, T1·T2 = a2
  const disc = Math.sqrt(a1 * a1 - 4 * a2);
  const T1 = (a1 + disc) / 2, T2 = (a1 - disc) / 2;
  const u2 = (t) => U0 * (1 - (T1 * e(-t / T1) - T2 * e(-t / T2)) / (T1 - T2));
  return { R1, R2, C1, C2, U0, tq1, a1, a2, w0, D, T1, T2, uq: u2(tq1), u2 };
})();

const S7 = {
  id: 'S7', topic: 'schalt', title: 'RC-Kette: zwei Speicher, keine Schwingung',
  fig: { type: 'model', id: 'rc2', pos: '2' },
  sim: { id: 'rc2', params: { U0: 10, R1: 10e3, C1: 20e-6, R2: 10e3, C2: 10e-6 }, pos0: '2', init: 'zero', events: [{ t: 0, pos: '1' }] },
  text: S`Beide Kondensatoren sind entladen. Bei $t=0$ wird $S$ in Stellung 1 gelegt, $u_E(t)=U_0\,\sigma(t)$. Es gilt $R_1=R_2=${tq(s7.R1, 'Ω')}$, $C_1=${tq(s7.C1, 'F')}$, $C_2=${tq(s7.C2, 'F')}$ und $U_0=${tq(s7.U0, 'V')}$.`,
  parts: [
    {
      l: 'a', pts: 6,
      q: S`Berechnen Sie die Übertragungsfunktion $G(s) = U_A(s)/U_E(s)$.`,
      sol: [
        S`Bildbereich, Anfangswerte null. Knoten 1 (Spannung $U_1$) und Ausgang $U_A$:
        \[ \frac{U_E-U_1}{R_1} = sC_1\,U_1 + \frac{U_1-U_A}{R_2},\qquad \frac{U_1-U_A}{R_2} = sC_2\,U_A \]`,
        S`Aus der zweiten Gleichung: $U_1 = U_A\,(1+sR_2C_2)$. In die erste einsetzen und mit $R_1$ multiplizieren:
        \[ U_E = U_1(1+sR_1C_1) + sR_1C_2\,U_A = U_A\big[(1+sR_2C_2)(1+sR_1C_1) + sR_1C_2\big] \]`,
        S`Ausmultiplizieren:
        \[ \boxed{G(s) = \frac{1}{R_1C_1R_2C_2\,s^2 + (R_1C_1+R_2C_2+R_1C_2)\,s + 1}} \]
        Grenzfall-Check: $C_2\to0$ ergibt $1/(R_1C_1s+1)$, den einfachen Tiefpass.`,
      ],
    },
    {
      l: 'b', pts: 4,
      q: S`Bestimmen Sie $\omega_0$ und $D$. Welches Verhalten liegt vor?`,
      answers: [ans('w0', S`\omega_0`, s7.w0, '1/s'), ans('D', 'D', s7.D, '')],
      sol: [
        S`$a_2 = R_1C_1R_2C_2 = ${tu(s7.a2, 's²')}$, $\;a_1 = R_1C_1+R_2C_2+R_1C_2 = ${tu(s7.a1, 's')}$.
        \[ \omega_0 = \frac{1}{\sqrt{a_2}} = ${tu(s7.w0, '1/s')},\qquad D = \frac{a_1\,\omega_0}{2} = \frac{a_1}{2\sqrt{a_2}} = ${tn(s7.D)} \]`,
        S`$D>1$: aperiodisch (Kriechfall). Bei einer RC-Kette ist das immer so, weil nur eine Speicherart Energie hin- und herschieben könnte; zum Schwingen braucht es $L$ <i>und</i> $C$.`,
      ],
    },
    {
      l: 'c', pts: 6,
      q: S`Zerlegen Sie den Nenner in $(T_1s+1)(T_2s+1)$, geben Sie $u_A(t)$ an und berechnen Sie $u_A(${tu(s7.tq1, 's')})$.`,
      answers: [ans('T1', 'T_1', s7.T1, 'ms', 1e-3), ans('T2', 'T_2', s7.T2, 'ms', 1e-3), ans('uq', S`u_A(${tu(s7.tq1, 's')})`, s7.uq, 'V')],
      sol: [
        S`$(T_1s+1)(T_2s+1) = T_1T_2\,s^2 + (T_1+T_2)\,s + 1$, also $T_1+T_2 = a_1$ und $T_1T_2=a_2$. $T_1,T_2$ sind die Lösungen von $T^2 - a_1T + a_2 = 0$:
        \[ T_{1,2} = \frac{a_1}{2}\pm\sqrt{\frac{a_1^2}{4}-a_2} \;\Rightarrow\; T_1 = ${tu(s7.T1, 'ms', 1e-3)},\quad T_2 = ${tu(s7.T2, 'ms', 1e-3)} \]`,
        S`$U_A(s) = \dfrac{U_0}{s(T_1s+1)(T_2s+1)}$. Korrespondenz aus der Tabelle:
        \[ u_A(t) = U_0\left[1-\frac{1}{T_1-T_2}\big(T_1e^{-t/T_1} - T_2e^{-t/T_2}\big)\right] \]`,
        S`\[ u_A(${tu(s7.tq1, 's')}) = ${tu(s7.uq, 'V')} \]
        Kontrolle: $u_A(+0)=0$ und die Steigung bei $t=+0$ ist auch null (zwei Speicher: die Kurve startet waagerecht, nicht mit einem Knick wie beim einfachen RC-Glied).`,
      ],
    },
  ],
};

// ------------------------------------------------------------------ S8
const s8 = (() => {
  const U0 = 10, T = 1, R = 10e3, Cc = 10e-6, tq1 = 0.3;
  const tau = R * Cc;
  const uA = (t) => (U0 / T) * (t - tau + tau * e(-t / tau));
  const lag = (U0 / T) * tau;
  return { U0, T, R, Cc, tq1, tau, uq: uA(tq1), lag, uA };
})();

const S8 = {
  id: 'S8', topic: 'schalt', title: 'RC-Tiefpass an einer Rampe',
  fig: { type: 'fig', id: 'rcTiefpass' },
  sig: { kind: 'ramp', U0: s8.U0, T: s8.T },
  text: S`Der Kondensator ist bei $t=0$ entladen. Die Eingangsspannung steigt ab $t=0$ linear an: $u_E(t) = U_0\cdot\dfrac{t}{T}\cdot\sigma(t)$ mit $U_0=${tq(s8.U0, 'V')}$ und $T=${tu(s8.T, 's')}$. Es gilt $R=${tq(s8.R, 'Ω')}$ und $C=${tq(s8.Cc, 'F')}$.`,
  parts: [
    {
      l: 'a', pts: 3,
      q: S`Geben Sie $U_E(s)$ an.`,
      sol: [S`Korrespondenz $t\circ\!\!-\!\!\bullet\dfrac{1}{s^2}$, Überlagerungssatz: $\;U_E(s) = \dfrac{U_0}{T}\cdot\dfrac{1}{s^2}$.`],
    },
    {
      l: 'b', pts: 7,
      q: S`Berechnen Sie $u_A(t)$ mit Partialbruchzerlegung und den Wert $u_A(${tu(s8.tq1, 'ms', 1e-3, 3)})$.`,
      answers: [ans('uq', S`u_A(${tu(s8.tq1, 'ms', 1e-3, 3)})`, s8.uq, 'V')],
      sol: [
        S`$U_A(s) = \dfrac{1}{\tau s+1}\,U_E(s) = \dfrac{U_0}{T}\cdot\dfrac{1}{s^2(\tau s+1)}$ mit $\tau = RC = ${tu(s8.tau, 'ms', 1e-3)}$.`,
        S`Ansatz: $\dfrac{1}{s^2(\tau s+1)} = \dfrac{A}{s^2} + \dfrac{B}{s} + \dfrac{K}{\tau s+1}$. Zuhaltemethode: $A = 1$ (bei $s=0$), $K = \tau^2$ (bei $s=-1/\tau$). $B$ aus dem $s^2$-Koeffizienten: $B\tau + K = 0 \Rightarrow B=-\tau$.
        \[ \frac{1}{s^2(\tau s+1)} = \frac{1}{s^2} - \frac{\tau}{s} + \frac{\tau^2}{\tau s+1} \]`,
        S`Rücktransformation:
        \[ u_A(t) = \frac{U_0}{T}\Big(t - \tau + \tau\,e^{-t/\tau}\Big) \]
        \[ u_A(${tu(s8.tq1, 'ms', 1e-3, 3)}) = \frac{${tn(s8.U0)}\,\text{V}}{${tn(s8.T)}\,\text{s}}\big(${tn(s8.tq1)} - ${tn(s8.tau)} + ${tn(s8.tau)}\,e^{-${tn(s8.tq1 / s8.tau)}}\big)\,\text{s} = ${tu(s8.uq, 'V')} \]`,
      ],
    },
    {
      l: 'c', pts: 4,
      q: S`Um wie viel Volt bleibt $u_A$ für $t\gg\tau$ hinter $u_E$ zurück? Deuten Sie das Ergebnis.`,
      answers: [ans('lag', S`u_E-u_A`, s8.lag, 'V')],
      sol: [
        S`Für $t\gg\tau$ ist $e^{-t/\tau}\approx 0$: $u_E - u_A = \dfrac{U_0}{T}\,t - \dfrac{U_0}{T}(t-\tau) = \dfrac{U_0\,\tau}{T} = ${tu(s8.lag, 'V')}$.`,
        S`Der Ausgang ist eine um $\tau$ verzögerte Kopie der Rampe: Er läuft mit derselben Steigung, aber $\tau = ${tu(s8.tau, 'ms', 1e-3)}$ später.`,
      ],
    },
  ],
};

export const SCHALT = [S1, S2, S3, S4, S5, S6, S7, S8];
export const SCHALT_DATA = { s1, s2, s3, s4, s5, s6, s7, s8 };
