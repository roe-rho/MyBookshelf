// Lerneinheiten: Begriffe Schritt für Schritt, in der Notation der Vorlesung (Beck, GET 3 Teil 3).
// Jede Einheit endet mit "Typischer Klausurfehler" und "Abkürzung".
import { S, tn, tq, tu } from './tex.js';
import { C, cdiv, cscale, cabs, carg, deg } from './core.js';

const ex1 = (() => {
  const U0 = 10, R = 2e3, Cc = 50e-6;
  const tau = R * Cc;
  return { U0, R, Cc, tau, u1: U0 * (1 - Math.exp(-1)), u3: U0 * (1 - Math.exp(-3)), u5: U0 * (1 - Math.exp(-5)) };
})();
const ex2 = (() => {
  const U0 = 12, R1 = 6, R2 = 3, L = 0.2;
  const Rp = (R1 * R2) / (R1 + R2);
  return { U0, R1, R2, L, Rp, tau: L / Rp, iinf: U0 / R1 };
})();

const ln1 = (() => {
  const ZW = 50, R2a = 150, R2b = 16.7;
  return { ZW, R2a, R2b, ra: (R2a - ZW) / (R2a + ZW), rb: (R2b - ZW) / (R2b + ZW) };
})();
const ln2 = (() => {
  const ZW = 50, Z2 = 100;
  const N = C(Z2, ZW), Dn = C(ZW, Z2);
  const Ze = cscale(cdiv(N, Dn), ZW);
  return { ZW, Z2, absN: cabs(N), absD: cabs(Dn), argN: deg(carg(N)), argD: deg(carg(Dn)), argZ: deg(carg(Ze)), Ze, q4: (ZW * ZW) / Z2 };
})();
export const LINE_EX = { ln1, ln2 };

export const LESSONS = [
  {
    id: 'stetig', title: 'Was springt, was nicht?', short: 'Stetigkeit von u_C und i_L',
    sim: 'rc',
    body: S`
<p>Jeder Schaltvorgang beginnt mit einer Frage: <b>Welche Größen sind direkt nach dem Schalten noch dieselben wie direkt davor?</b> Die Antwort liefert die Energie.</p>
<div class="two">
<div><h4>Kondensator</h4>\[ W_C = \tfrac12\,C\,u_C^2,\qquad i_C = C\,\frac{du_C}{dt} \]
<p>Würde $u_C$ springen, wäre $du_C/dt$ unendlich, also auch der Strom und die Leistung. Das liefert keine reale Quelle.</p>
<p class="key">$u_C(+0) = u_C(-0)$</p></div>
<div><h4>Spule</h4>\[ W_L = \tfrac12\,L\,i_L^2,\qquad u_L = L\,\frac{di_L}{dt} \]
<p>Würde $i_L$ springen, wäre $u_L$ unendlich. Deshalb hält die Spule ihren Strom fest, notfalls mit einer riesigen Spannung.</p>
<p class="key">$i_L(+0) = i_L(-0)$</p></div>
</div>
<p><b>Alles andere darf springen:</b> $i_C$, $u_L$, Spannungen an Widerständen, Ströme durch Widerstände, die Ausgangsspannung (wenn sie nicht direkt $u_C$ ist).</p>
<h4>Die Schreibweise $t=-0$ und $t=+0$</h4>
<p>Die Vorlesung schreibt $-0$ für "unmittelbar vor dem Schalten" und $+0$ für "unmittelbar danach". In der Laplace-Transformation taucht genau der Wert bei $-0$ auf: $\dot x(t)\;\circ\!\!-\!\!\bullet\; s\,X(s) - x(-0)$.</p>
<h4>Beispiel</h4>
<p>RC-Glied, $C$ entladen, Quelle $U_0 = ${tq(ex1.U0, 'V')}$ über $R = ${tq(ex1.R, 'Ω')}$ zugeschaltet. Bei $t=+0$ ist $u_C = 0$ (stetig), also liegt die ganze Spannung an $R$:
\[ i(+0) = \frac{U_0 - u_C(+0)}{R} = \frac{${tn(ex1.U0)}\,\text{V}}{${tq(ex1.R, 'Ω')}} = ${tq(ex1.U0 / ex1.R, 'A')} \]
Der Strom springt von 0 auf $${tq(ex1.U0 / ex1.R, 'A')}$, die Kondensatorspannung startet bei 0.</p>`,
    mistake: S`Die Ausgangsspannung für stetig halten, obwohl sie über einem Widerstand oder einer Spule abgegriffen wird. Beim RL-Hochpass (Spannung über $L$) springt $u_A$ beim Schalten um genau den Sprung der Quelle.`,
    tip: S`Frag dich immer: "Was hält der Speicher fest?" Kondensator: seine <b>Spannung</b>. Spule: ihren <b>Strom</b>. Daraus folgt bei $t=+0$ alles andere mit Ohm und Kirchhoff.`,
    tasks: ['S1', 'S2', 'S4'],
  },
  {
    id: 'anfang', title: 'Anfangs- und Endwerte', short: 't = −0, t = +0, t → ∞',
    sim: 'sw3',
    body: S`
<p>Drei Momentaufnahmen reichen, um einen Vorgang erster Ordnung komplett zu beschreiben. Jede hat ihr eigenes Ersatzbild:</p>
<table class="tab"><thead><tr><th>Zeitpunkt</th><th>Kondensator</th><th>Spule</th><th>Wozu</th></tr></thead><tbody>
<tr><td>$t=-0$ (stationär vorher)</td><td>Leerlauf ($i_C=0$)</td><td>Kurzschluss ($u_L=0$)</td><td>Speicherzustand $u_{C0}$, $i_{L0}$ berechnen</td></tr>
<tr><td>$t=+0$</td><td>Spannungsquelle $u_{C0}$</td><td>Stromquelle $i_{L0}$</td><td>Sprungwerte aller anderen Größen</td></tr>
<tr><td>$t\to\infty$ (Gleichgröße)</td><td>Leerlauf</td><td>Kurzschluss</td><td>Endwerte $x(\infty)$</td></tr>
</tbody></table>
<p>"Stationär" heißt bei Gleichspannung: nichts ändert sich mehr, also $du_C/dt = 0 \Rightarrow i_C = 0$ und $di_L/dt = 0 \Rightarrow u_L = 0$.</p>
<h4>Beispiel (Klausurtyp SS 2026, Umschalter)</h4>
<p>Vor dem Umschalten liegt der Knoten direkt an $U_0$, der Kondensator ist Leerlauf: Kein Strom durch $R_3$, also $u_A(-0) = U_0$. Nach langer Zeit in Stellung 2 ist der Kondensator wieder Leerlauf, $R_3$ stromlos, und $u_A$ ist die Spannung am Teiler $R_1$/$R_2$:
\[ u_A(\infty) = U_0\,\frac{R_2}{R_1+R_2} \]
Probier es im Simulator: Der gestrichelte Endwert verschiebt sich, wenn du $R_1$ oder $R_2$ ziehst, aber nicht bei $R_3$ oder $C$.</p>`,
    mistake: S`Den Zustand bei $t=-0$ in der <b>neuen</b> Schalterstellung ausrechnen. Für $u_{C0}$ und $i_{L0}$ zählt die Schaltung, wie sie <b>vor</b> dem Umschalten war.`,
    tip: S`Endwert-Kontrolle aus dem Bildbereich (Endwertsatz): $x(\infty) = \lim_{s\to0} s\,X(s)$. Anfangswert: $x(+0) = \lim_{s\to\infty} s\,X(s)$. Kostet zwei Zeilen und fängt die meisten Vorzeichenfehler.`,
    tasks: ['S3', 'S4'],
  },
  {
    id: 'tau', title: 'Die Zeitkonstante τ', short: 'Ersatzwiderstand, 63 %, Tangente',
    sim: 'rc',
    body: S`
<p>Jeder Vorgang erster Ordnung (ein Speicher) hat dieselbe Form, die du in der Vorlesung als Ergebnis des RC-Tiefpasses gesehen hast:</p>
<p class="key">\[ x(t) = x(\infty) + \big(x(+0) - x(\infty)\big)\,e^{-t/\tau} \]</p>
<p>Du brauchst also nur drei Zahlen: Anfangswert, Endwert, $\tau$.</p>
<h4>So findest du τ</h4>
<ol>
<li>Alle Quellen abschalten: Spannungsquelle → Kurzschluss, Stromquelle → Leerlauf.</li>
<li>Den Speicher herausnehmen und von seinen Klemmen aus den Ersatzwiderstand $R_{ers}$ bestimmen.</li>
<li>$\tau = R_{ers}\,C$ bzw. $\tau = L / R_{ers}$.</li>
</ol>
<p>Beispiel: $R_1 = ${tn(ex2.R1)}\,\Omega$ in Reihe zur Quelle, $R_2 = ${tn(ex2.R2)}\,\Omega$ parallel zu $L = ${tq(ex2.L, 'H')}$. Quelle kurzschließen: Die Spule sieht $R_1\parallel R_2 = ${tn(ex2.Rp)}\,\Omega$, also $\tau = ${tq(ex2.tau, 's')}$, <b>nicht</b> $L/R_1$.</p>
<h4>Was τ anschaulich bedeutet</h4>
<ul>
<li>Nach $1\tau$ sind $1-e^{-1} = 63{,}2\,\%$ des Sprungs geschafft; nach $3\tau$: $95\,\%$; nach $5\tau$: $99{,}3\,\%$ ("eingeschwungen").</li>
<li>Die <b>Tangente</b> im Schaltzeitpunkt trifft den Endwert genau bei $t = \tau$. Im Simulator ist sie gestrichelt eingezeichnet.</li>
<li>Zeit bis zu einem Anteil $p$: $t = \tau\ln\dfrac{1}{1-p}$.</li>
</ul>
<p>Zahlen: $U_0 = ${tq(ex1.U0, 'V')}$, $\tau = RC = ${tq(ex1.tau, 's')}$: $u_C(\tau) = ${tq(ex1.u1, 'V')}$, $u_C(3\tau) = ${tq(ex1.u3, 'V')}$, $u_C(5\tau) = ${tq(ex1.u5, 'V')}$.</p>`,
    mistake: S`Bei mehreren Widerständen einfach den nächstliegenden nehmen. Die Zeitkonstante hängt vom <b>Ersatzwiderstand bei abgeschalteter Quelle</b> ab, und der ändert sich beim Umschalten.`,
    tip: S`Im Bildbereich liest du $\tau$ direkt ab, wenn der Nenner auf die Form $(\tau s + 1)$ normiert ist: Konstante vorne ausklammern, bis eine 1 dasteht.`,
    tasks: ['S1', 'S3', 'S4'],
  },
  {
    id: 'laplace', title: 'Der Laplace-Weg der Vorlesung', short: 'Weg 2 und Weg 3, Korrespondenzen',
    sim: 'rc',
    body: S`
<p>Die Klausur rechnet Schaltvorgänge mit der Laplace-Transformation. Die Vorlesung zeigt drei Wege; prüfungsrelevant sind Weg 2 und Weg 3.</p>
<h4>Weg 2: DGL aufstellen, dann transformieren</h4>
<ol>
<li>DGL mit Kirchhoff und Bauteilgleichungen aufstellen (Ordnung = Zahl der Speicher).</li>
<li>Transformieren mit $\dot x\;\circ\!\!-\!\!\bullet\;sX(s) - x(-0)$. Die Anfangswerte kommen dadurch automatisch hinein.</li>
<li>Algebraisch nach $Y(s)$ auflösen: $Y(s) = G(s)\,U(s) + Y_0(s)$.</li>
<li>Mit der Korrespondenztabelle zurücktransformieren.</li>
</ol>
<h4>Weg 3: Schaltung direkt im Bildbereich</h4>
<p>Wie komplexe Wechselstromrechnung, nur mit $s$ statt $j\omega$, plus je eine Quelle für die Anfangsbedingung:</p>
<table class="tab"><tbody>
<tr><td>$R$</td><td>$R$</td></tr>
<tr><td>$C$ mit $u_{C0}$</td><td>$\dfrac{1}{sC}$ in Reihe mit Spannungsquelle $\dfrac{u_{C0}}{s}$</td></tr>
<tr><td>$L$ mit $i_{L0}$</td><td>$sL$ parallel zu Stromquelle $\dfrac{i_{L0}}{s}$, oder $sL$ in Reihe mit Spannungsquelle $L\,i_{L0}$</td></tr>
</tbody></table>
<h4>Rücktransformation in der Klausur</h4>
<ol>
<li>In der Tabelle einen <b>strukturell gleichen</b> Ausdruck suchen (gleiche Polynomform in Zähler und Nenner).</li>
<li>Den eigenen Ausdruck so umformen, dass er exakt passt: Konstanten ausklammern, Nenner auf $Ts+1$ bzw. $s^2 + 2D\omega_0 s + \omega_0^2$ bringen.</li>
<li>Passt nichts: Partialbruchzerlegung in Grundbausteine, Koeffizientenvergleich.</li>
</ol>
<p>Beispiel aus der Vorlesung (RC-Tiefpass, $u_E = \hat u_E\,\sigma(t)$):
\[ U_A(s) = \frac{\hat u_E}{s(RCs+1)} + \frac{RC\,u_{A0}}{RCs+1}\;\bullet\!\!-\!\!\circ\; u_A(t) = \hat u_E + (u_{A0}-\hat u_E)\,e^{-t/RC} \]</p>`,
    mistake: S`Den Term $-x(-0)$ beim Differentiationssatz vergessen, oder ihn mit dem falschen Vorzeichen in die Ersatzquelle übersetzen. Kontrolle: Setz $t=+0$ in dein Ergebnis ein. Kommt nicht der stetige Anfangswert heraus, stimmt die Quelle nicht.`,
    tip: S`<b>Zuhaltemethode</b> für einfache Pole: Den Koeffizienten zu $\frac{1}{s-p}$ bekommst du, indem du im Rest des Bruchs $s=p$ einsetzt. Spart das Gleichungssystem.`,
    tasks: ['S1', 'S2', 'S6', 'S8'],
  },
  {
    id: 'mehrstufig', title: 'Schalten bei t₀ ≠ 0 und mehrstufig', short: 'Verschiebungssatz, Impulse',
    sim: 'rc',
    body: S`
<p>Zwei Werkzeuge, die zum selben Ergebnis führen:</p>
<h4>1. Abschnittsweise rechnen (anschaulich)</h4>
<ol>
<li>Ersten Abschnitt normal lösen.</li>
<li>Zustand am Ende ausrechnen: $u_C(t_1)$ bzw. $i_L(t_1)$.</li>
<li>Dieser Wert ist der Anfangswert des nächsten Abschnitts (Stetigkeit). Neue Zeitachse $t' = t - t_1$.</li>
<li>In der Lösung überall $t$ durch $t - t_1$ ersetzen.</li>
</ol>
\[ x(t) = x_2(\infty) + \big(x(t_1) - x_2(\infty)\big)\,e^{-(t-t_1)/\tau_2},\qquad t > t_1 \]
<h4>2. Verschiebungssatz (Klausur WS 2023/24)</h4>
<p>Ein Rechteckimpuls ist die Differenz zweier Sprünge:
\[ u_E(t) = U_0\,\sigma(t) - U_0\,\sigma(t-t^*)\;\circ\!\!-\!\!\bullet\;\frac{U_0}{s}\big(1 - e^{-st^*}\big) \]
Ein Faktor $e^{-st^*}$ heißt im Zeitbereich: dieselbe Funktion, um $t^*$ nach rechts geschoben, und erst ab $t^*$ eingeschaltet.</p>
<p>Im Simulator kannst du beliebig viele Schaltzeitpunkte setzen: Jeder Abschnitt hat seine eigene gestrichelte Tangente und seine eigene τ-Marke.</p>`,
    mistake: S`Im zweiten Abschnitt mit $e^{-t/\tau}$ statt $e^{-(t-t_1)/\tau}$ weiterrechnen, oder den zweiten Abschnitt wieder bei $u_C=0$ starten.`,
    tip: S`Mit $e^{a}\cdot e^{-b} = e^{a-b}$ fasst du verschobene Terme zusammen: $U_0e^{-t/\tau} - U_0e^{-(t-t^*)/\tau} = U_0\,(1-e^{t^*/\tau})\,e^{-t/\tau}$. Ist $t^* = n\tau$, steht da $(1-e^n)$.`,
    tasks: ['S2', 'S3'],
  },
  {
    id: 'sinus', title: 'Einschalten einer Wechselspannung', short: 'stationär + Ausgleich',
    sim: 'sin',
    body: S`
<p>Wird eine Sinusspannung eingeschaltet, setzt sich die Lösung aus zwei Teilen zusammen:</p>
\[ x(t) = \underbrace{x_p(t)}_{\text{stationär (komplexe Rechnung)}} + \underbrace{\big(x(+0) - x_p(+0)\big)\,e^{-t/\tau}}_{\text{Ausgleichsvorgang}} \]
<p>Der stationäre Teil ist genau das, was die komplexe Wechselstromrechnung liefert. Der Ausgleichsvorgang gleicht den Unterschied zwischen dem stetigen Anfangswert und dem Wert aus, den die stationäre Lösung bei $t=0$ "gerne hätte".</p>
<p><b>Folge:</b> Ist $x_p(+0) = x(+0)$, gibt es überhaupt keinen Ausgleichsvorgang. Das hängt nur vom Einschaltwinkel ab (Übung 3.1, Teil 5).</p>
<h4>Laplace-Weg</h4>
<p>$\sin(\omega t)\circ\!\!-\!\!\bullet\frac{\omega}{s^2+\omega^2}$, $\cos(\omega t)\circ\!\!-\!\!\bullet\frac{s}{s^2+\omega^2}$. Das Produkt mit $\frac{1}{\tau s+1}$ steht nicht in der Tabelle, also Partialbruchzerlegung:
\[ \frac{1}{(\tau s+1)(s^2+\omega^2)} = \frac{a}{\tau s+1} + \frac{bs+d}{s^2+\omega^2} \]</p>`,
    mistake: S`Bei der Partialbruchzerlegung für $s^2+\omega^2$ nur eine Konstante ansetzen. Ein quadratischer Nenner braucht einen linearen Zähler $bs+d$.`,
    tip: S`Ergebnis prüfen, ohne zurückzurechnen: Bei $t=0$ muss der Anfangswert herauskommen (meist 0), und für $t\gg\tau$ muss die Amplitude $\hat u/\sqrt{1+(\omega\tau)^2}$ aus der komplexen Rechnung übrig bleiben.`,
    tasks: ['S6'],
  },
  {
    id: 'zwei', title: 'Zwei Energiespeicher', short: 'ω₀, D, Schwingfall',
    sim: 'rlc',
    body: S`
<p>Mit zwei Speichern wird die DGL zweiter Ordnung. Das Nennerpolynom schreibt die Vorlesung in Standardform:</p>
\[ N(s) = LC\,s^2 + RC\,s + 1 = \frac{1}{\omega_0^2}s^2 + \frac{2D}{\omega_0}s + 1 \]
<p>Koeffizientenvergleich liefert die zwei Kenngrößen: <b>Eigenkreisfrequenz</b> $\omega_0$ und <b>Dämpfungsgrad</b> $D$. Für den Reihenschwingkreis:
\[ \omega_0 = \frac{1}{\sqrt{LC}},\qquad D = \frac{R}{2}\sqrt{\frac CL} \]</p>
<p>Die Nullstellen $s_{1,2} = -\omega_0\big(D\pm\sqrt{D^2-1}\big)$ landen im Exponenten der Lösung:</p>
<table class="tab"><tbody>
<tr><td>$D > 1$</td><td>zwei reelle Nullstellen</td><td>aperiodisch (Kriechfall): Summe zweier e-Funktionen, $T_{1,2} = -1/s_{1,2}$</td></tr>
<tr><td>$D = 1$</td><td>doppelte Nullstelle $-\omega_0$</td><td>aperiodischer Grenzfall: schnellstes Einschwingen ohne Überschwingen</td></tr>
<tr><td>$0\lt D\lt 1$</td><td>konjugiert komplex</td><td>gedämpfte Schwingung mit $\omega_D = \omega_0\sqrt{1-D^2}$, Hülle $e^{-D\omega_0t}$</td></tr>
<tr><td>$D = 0$</td><td>$\pm j\omega_0$</td><td>Dauerschwingung</td></tr>
</tbody></table>
<p>Im Simulator wird der Pol-Plan neben dem Diagramm gezeichnet. Zieh $R$ von klein nach groß: Die Pole wandern auf dem Kreis mit Radius $\omega_0$ zur reellen Achse, treffen sich bei $D=1$ und laufen dann auseinander.</p>
<h4>Beispiel (Klausur WS 2024/25)</h4>
<p>$RC = 0{,}1$ s, $LC = 0{,}01\,\text{s}^2$: $\omega_0 = 1/\sqrt{0{,}01}\,\text{s}^{-1} = 10\,\text{s}^{-1}$, $D = RC\,\omega_0/2 = 0{,}5$. Schwingfall.</p>`,
    mistake: S`Den Nenner nicht normieren: Bei $s^2 + 10s + 100$ ist $\omega_0^2 = 100$ und $2D\omega_0 = 10$; bei $0{,}01s^2 + 0{,}1s + 1$ musst du erst durch $0{,}01$ teilen (oder die Standardform mit $1/\omega_0^2$ benutzen). Beides gibt $D = 0{,}5$, Mischen nicht.`,
    tip: S`Zwei Speicher gleicher Art (zwei $C$ oder zwei $L$) schwingen nie: $D\ge1$. Zum Schwingen braucht es $L$ und $C$. Das spart in der Klausur die Fallunterscheidung.`,
    tasks: ['S5', 'S7'],
  },
  {
    id: 'fourier', title: 'Fourier-Reihen und Frequenzgang', short: 'Aufgabe 1 der Klausur',
    body: S`
<p>Aufgabe 1 der Klausur ist fast immer: periodisches Signal zerlegen, durch ein Netzwerk schicken, eine Amplitude am Ausgang ausrechnen.</p>
<h4>Koeffizienten</h4>
\[ a_0 = \frac1T\int_0^Tu\,dt,\quad a_k = \frac2T\int_0^Tu\cos(k\omega t)\,dt,\quad b_k = \frac2T\int_0^Tu\sin(k\omega t)\,dt,\quad c_k = \frac1T\int_0^Tu\,e^{-jk\omega t}dt \]
<p>Zusammenhang: $A_0 = a_0 = c_0$, $A_k = \sqrt{a_k^2+b_k^2} = 2|c_k|$.</p>
<h4>Symmetrie zuerst</h4>
<table class="tab"><tbody>
<tr><td>gerade: $u(-t)=u(t)$</td><td>alle $b_k = 0$</td></tr>
<tr><td>ungerade: $u(-t)=-u(t)$</td><td>$a_0 = 0$, alle $a_k = 0$</td></tr>
<tr><td>Halbwellensymmetrie: $u(t+T/2) = -u(t)$</td><td>nur ungerade $k$; man darf über $T/4$ integrieren und mit $8/T$ multiplizieren</td></tr>
</tbody></table>
<h4>Durch das Netzwerk</h4>
<p>Jede Harmonische wird einzeln mit dem Frequenzgang bei ihrer Frequenz gewichtet:</p>
<p class="key">\[ A_{k,uA} = A_{k,uE}\cdot\big|G(jk\omega_1)\big| \]</p>
<p>Ist eine DGL gegeben, ersetzt du $\frac{d}{dt}$ durch $j\omega$: $\tau\dot u_A + u_A = u_E \Rightarrow G = \frac{1}{1+j\omega\tau}$.</p>`,
    mistake: S`Zählweise verwechseln: "Grundschwingung" ist $k=1$, "erste Oberschwingung" ist $k=2$. Und: $\omega_1 = 2\pi/T$, nicht $2\pi T$.`,
    tip: S`Mit $\omega T = 2\pi$ werden alle Grenzen zu Vielfachen von $\pi$: $\omega\cdot\frac T2 = \pi$, $\omega\cdot\frac T4 = \frac\pi2$. Dann helfen $e^{-jk\pi} = (-1)^k$ und $e^{-jk2\pi} = 1$ (siehe Abkürzungen).`,
    tasks: ['F1', 'F2', 'F3', 'F4'],
  },
  {
    id: 'drehstrom', title: 'Drehstrom und Leitungsauslegung', short: '√3, Sternpunkt, ΔU, Erwärmung',
    body: S`
<h4>Spannungen</h4>
<p>Strangspannung $U_{Str}$ (Leiter gegen Sternpunkt), Leiterspannung $U_L$ (zwischen zwei Außenleitern): $U_L = \sqrt3\,U_{Str}$, also $400\,\text{V} = \sqrt3\cdot230{,}9\,\text{V}$. Allgemein für $m$ Phasen: $k = 2\sin(\pi/m)$.</p>
<h4>Stern ohne Neutralleiter</h4>
<p>Knotenregel $\sum \underline I_k = 0$ liefert die Sternpunktspannung (Millman):
\[ \underline U_{N'N} = \frac{\sum\underline U_{kN}\underline Y_k}{\sum\underline Y_k} \]
Symmetrische Last: $\underline U_{N'N} = 0$. Unsymmetrisch: Der Sternpunkt verschiebt sich.</p>
<h4>Leistung</h4>
<p>$P = \sqrt3\,U_LI_L\cos\varphi = 3\,U_{Str}I_{Str}\cos\varphi$. Stern → Dreieck bei gleichen Impedanzen: dreifache Leistung.</p>
<h4>Spannungsfall und Erwärmung (jede Klausur!)</h4>
\[ \Delta U = \sqrt3\,I\,R_L\cos\varphi = \frac{P\,l}{\kappa\,S\,U},\qquad 3I^2R_L = \alpha\,A\,\Delta T,\quad A = \pi d l \]
<p>Der Spannungsfall hängt bei gegebener Wirkleistung <b>nicht</b> von $\cos\varphi$ ab, die Erwärmung schon (über $I$).</p>`,
    mistake: S`Bei der Erwärmung die Zahl der stromführenden Adern falsch zählen: symmetrische Drehstromlast 3 Adern; zwei Stränge einer Sternlast ohne dritten Verbraucher nur 2 Adern (Klausur WS 2024/25).`,
    tip: S`Drehstrom-Zeiger im Taschenrechner: $\underline U_{1N} = 230{,}9\angle0$, $\underline U_{2N} = 230{,}9\angle{-120}$, $\underline U_{3N} = 230{,}9\angle120$. Mit dem Drehoperator gilt $1 + a + a^2 = 0$.`,
    tasks: ['D1', 'D2', 'D3', 'D4'],
  },
  {
    id: 'leitung', title: 'Leitungstheorie: u⁺, u⁻ und der Abschluss', short: 'Wellen, Reflexion, Z_e, λ/4, λ/2',
    embed: 'line',
    body: S`
<h4>1. Wann braucht man das überhaupt?</h4>
<p>Solange eine Leitung kurz gegen die Wellenlänge ist, ist sie ein Draht: überall dieselbe Spannung. Wird sie lang (Hochfrequenz, sehr lange Energieleitungen), braucht das Signal <b>Zeit</b>, um vom Anfang zum Ende zu kommen. Dann hängen Spannung und Strom vom Ort $x$ ab.</p>
<p>Modell: Jedes kurze Stück $dx$ hat eine Längsinduktivität $L'dx$ (und Widerstand $R'dx$) und eine Querkapazität $C'dx$ (und Leitwert $G'dx$). Die Striche heißen "pro Meter". Verlustlos: $R' = G' = 0$.</p>
<table class="tab"><tbody>
<tr><td>Wellenwiderstand</td><td>$Z_W = \sqrt{L'/C'}$</td><td>Verhältnis $u/i$ <b>einer einzelnen</b> Welle. Kein Bauteil, das man messen könnte, sondern eine Eigenschaft der Leitung.</td></tr>
<tr><td>Ausbreitungsgeschwindigkeit</td><td>$v = 1/\sqrt{L'C'}$</td><td>Koax mit PE: etwa $2\cdot10^8$ m/s</td></tr>
<tr><td>Wellenlänge, Phasenkonstante</td><td>$\lambda = v/f$, $\beta = 2\pi/\lambda$</td><td>$\beta l$ ist die "elektrische Länge" als Winkel</td></tr>
</tbody></table>

<h4>2. Was bedeuten $u^+$ und $u^-$?</h4>
<p>Die Leitungsgleichungen haben als Lösung immer die Summe aus zwei Wellen:</p>
<p class="key">\[ \underline U(x) = \underbrace{\underline U^+e^{-j\beta x}}_{\text{hinlaufend}} + \underbrace{\underline U^-e^{+j\beta x}}_{\text{rücklaufend}},\qquad \underline I(x) = \frac{\underline U^+e^{-j\beta x} - \underline U^-e^{+j\beta x}}{Z_W} \]</p>
<ul>
<li>$u^+$ ist die Welle, die von der Quelle zum Ende läuft (Richtung $+x$). Das Hochzeichen "+" heißt nur: <b>läuft in positive x-Richtung</b>.</li>
<li>$u^-$ ist die Welle, die vom Ende zurück zur Quelle läuft, also die <b>Reflexion</b>.</li>
<li>Was ein Messgerät an einer Stelle zeigt, ist immer die Summe $u = u^+ + u^-$.</li>
<li>Beim Strom steht ein <b>Minus</b>: Die rücklaufende Welle schiebt ihren Strom in die andere Richtung. Jede Welle für sich hat $u^+/i^+ = Z_W$ bzw. $u^-/i^- = -Z_W$.</li>
</ul>

<h4>3. Was macht der Abschlusswiderstand?</h4>
<p>Am Ende sitzt $\underline Z_2$, und dort muss das ohmsche Gesetz gelten: $\underline U(l)/\underline I(l) = \underline Z_2$. Die hinlaufende Welle allein hat aber $U/I = Z_W$. Ist $Z_2 \ne Z_W$, passt das nicht, und es <b>muss</b> eine reflektierte Welle entstehen, gerade so groß, dass die Summe das ohmsche Gesetz erfüllt. Das liefert den Reflexionsfaktor:</p>
<p class="key">\[ \underline r_2 = \frac{\underline U^-}{\underline U^+}\Big|_{x=l} = \frac{\underline Z_2 - Z_W}{\underline Z_2 + Z_W} \]</p>
<table class="tab"><thead><tr><th>Abschluss</th><th>$r_2$</th><th>was passiert</th></tr></thead><tbody>
<tr><td>$Z_2 = Z_W$ (Anpassung)</td><td>$0$</td><td>Nichts wird reflektiert. Die Leitung wirkt wie unendlich lang; $Z_e = Z_W$ bei <b>jeder</b> Länge.</td></tr>
<tr><td>Kurzschluss $Z_2 = 0$</td><td>$-1$</td><td>Spannungswelle kommt umgedreht zurück: $u(l) = u^+ + u^- = 0$, der Strom verdoppelt sich.</td></tr>
<tr><td>Leerlauf $Z_2 \to\infty$</td><td>$+1$</td><td>Spannung am Ende verdoppelt sich, Strom am Ende $= 0$.</td></tr>
<tr><td>$R_2 > Z_W$</td><td>zwischen 0 und 1</td><td>Teilreflexion mit gleichem Vorzeichen. Beispiel $Z_W = ${tn(ln1.ZW)}\,\Omega$, $R_2 = ${tn(ln1.R2a)}\,\Omega$: $r_2 = ${tn(ln1.ra)}$</td></tr>
<tr><td>$R_2 \lt Z_W$</td><td>zwischen −1 und 0</td><td>Teilreflexion mit umgekehrtem Vorzeichen. $R_2 = ${tn(ln1.R2b)}\,\Omega$: $r_2 = ${tn(ln1.rb)}$</td></tr>
</tbody></table>
<p>Am Anfang gilt dasselbe mit dem Innenwiderstand der Quelle: $r_1 = (R_i - Z_W)/(R_i + Z_W)$. Ist $R_i = Z_W$, schluckt die Quelle alles, was zurückkommt.</p>
<p><b>Im Simulator unten</b> siehst du genau das: Schalte "Einschalten (Sprung)" ein, nimm Leerlauf und beobachte, wie die blaue Welle zum Ende läuft und die orange zurückkommt. Dann Kurzschluss, dann Anpassung.</p>

<h4>4. Eingangsimpedanz Schritt für Schritt</h4>
<p>Die Quelle "sieht" am Anfang $\underline Z_e = \underline U(0)/\underline I(0)$. Einsetzen der Wellen und Umformen ergibt:</p>
\[ \underline Z_e = Z_W\,\frac{\underline Z_2 + jZ_W\tan\beta l}{Z_W + j\underline Z_2\tan\beta l} \]
<p><b>Beispiel</b> $Z_W = ${tn(ln2.ZW)}\,\Omega$, $Z_2 = ${tn(ln2.Z2)}\,\Omega$, $l = \lambda/8$:</p>
<ol class="steps">
<li>$\beta l = \frac{2\pi}{\lambda}\cdot\frac{\lambda}{8} = \frac{\pi}{4} = 45^\circ$, also $\tan\beta l = 1$.</li>
<li>Einsetzen: $\underline Z_e = ${tn(ln2.ZW)}\cdot\dfrac{${tn(ln2.Z2)} + j${tn(ln2.ZW)}}{${tn(ln2.ZW)} + j${tn(ln2.Z2)}}\,\Omega$</li>
<li>Zähler und Nenner in Polarform: $|${tn(ln2.Z2)} + j${tn(ln2.ZW)}| = ${tn(ln2.absN)}$ bei $${tn(ln2.argN)}^\circ$; $|${tn(ln2.ZW)} + j${tn(ln2.Z2)}| = ${tn(ln2.absD)}$ bei $${tn(ln2.argD)}^\circ$ (gleicher Betrag!).</li>
<li>$\underline Z_e = ${tn(ln2.ZW)}\,\Omega\cdot 1\angle(${tn(ln2.argN)}^\circ - ${tn(ln2.argD)}^\circ) = ${tn(ln2.ZW)}\,\Omega\angle${tn(ln2.argZ)}^\circ = (${tn(ln2.Ze.re)} ${ln2.Ze.im < 0 ? '-' : '+'} j${tn(Math.abs(ln2.Ze.im))})\,\Omega$</li>
</ol>
<h4>5. Die Sonderfälle herleiten statt auswendig lernen</h4>
<ul>
<li>$l = \lambda/4$: $\beta l = 90^\circ$, $\tan\beta l\to\infty$. Zähler und Nenner durch $\tan\beta l$ teilen, dann fallen $Z_2/\tan$ und $Z_W/\tan$ weg: $\underline Z_e = Z_W\dfrac{jZ_W}{j\underline Z_2} = \dfrac{Z_W^2}{\underline Z_2}$. Beispiel: $${tn(ln2.ZW)}^2/${tn(ln2.Z2)} = ${tn(ln2.q4)}\,\Omega$. Kurzschluss wird zu Leerlauf und umgekehrt.</li>
<li>$l = \lambda/2$: $\beta l = 180^\circ$, $\tan\beta l = 0$: $\underline Z_e = Z_W\dfrac{\underline Z_2}{Z_W} = \underline Z_2$. Die Leitung ist "unsichtbar", egal welches $Z_W$.</li>
<li>Stichleitungen: Kurzschluss am Ende ($Z_2 = 0$): $\underline Z_e = jZ_W\tan\beta l$ (für $l\lt\lambda/4$ induktiv). Leerlauf: $\underline Z_e = -jZ_W\cot\beta l$ (für $l\lt\lambda/4$ kapazitiv).</li>
<li>Anpassung mit λ/4-Transformator: gesucht $Z_{WT}$ mit $Z_{WT}^2/Z_2 = Z_S$, also $Z_{WT} = \sqrt{Z_S Z_2}$.</li>
</ul>
<h4>6. Die Formel aus der Formelsammlung</h4>
<p>Die Klausur gibt die Kettenform mit $\gamma = \alpha + j\beta$:
\[ \begin{pmatrix}\underline U(l)\\ \underline I(l)\end{pmatrix} = \begin{pmatrix}\cosh\gamma l & -Z_W\sinh\gamma l\\ -\frac{\sinh\gamma l}{Z_W} & \cosh\gamma l\end{pmatrix}\begin{pmatrix}\underline U(0)\\ \underline I(0)\end{pmatrix} \]
Verlustlos ist $\gamma = j\beta$, und mit $\cosh(j\beta l) = \cos\beta l$, $\sinh(j\beta l) = j\sin\beta l$ wird daraus:
\[ \underline U(l) = \cos\beta l\cdot\underline U(0) - jZ_W\sin\beta l\cdot\underline I(0) \]
Das ist dieselbe Physik wie $u^+$ und $u^-$, nur anders aufgeschrieben (die Tests dieser App prüfen, dass beide Wege dieselben Zahlen liefern).</p>`,
    mistake: S`Die Wellenlänge im Vakuum statt auf der Leitung nehmen ($\lambda = v/f$ mit $v = k\,c_0$), und beim Reflexionsfaktor Zähler und Nenner vertauschen. Merkhilfe: Kurzschluss muss $r = -1$ ergeben: $(0 - Z_W)/(0 + Z_W) = -1$.`,
    tip: S`Rechner: $\tan\beta l$ ist bei der verlustlosen Leitung reell. Erst im normalen Modus ausrechnen und speichern, dann $Z_e$ im Komplex-Modus. λ/4-Anpassung funktioniert nur bei $f_0$ und ungeraden Vielfachen; bei $2f_0$ ist die Leitung λ/2 lang (Klausur SS 2026).`,
    tasks: ['L1', 'L2'],
  },
  {
    id: 'schutz', title: 'Netzformen und Schutzmaßnahmen', short: 'TN, TT, IT, Abschaltbedingung',
    body: S`
<h4>Die Kennbuchstaben</h4>
<table class="tab"><tbody>
<tr><td>1. Buchstabe</td><td>Erdung der Quelle: T = direkt geerdet, I = isoliert</td></tr>
<tr><td>2. Buchstabe</td><td>Körper: N = über Schutzleiter mit dem Betriebserder verbunden, T = eigener Anlagenerder</td></tr>
<tr><td>weitere</td><td>S = PE und N getrennt, C = kombiniert als PEN</td></tr>
</tbody></table>
<h4>Schutz durch automatische Abschaltung (TN)</h4>
<p class="key">\[ Z_S\cdot I_a \le U_0 \quad\Leftrightarrow\quad I_F = \frac{U_0}{Z_S} \ge I_a \]</p>
<p>LS-Schalter: B löst sicher bei $5I_N$ magnetisch aus, C bei $10I_N$, D bei $20I_N$. Maximale Abschaltzeit in Endstromkreisen bis 32 A: 0,4 s.</p>
<p>Schleifenimpedanz messen: Leerlaufspannung $U_0$, mit Prüfwiderstand $U_1$; $Z_S = (U_0-U_1)\,R/U_1$.</p>
<p>Berührungsspannung beim Körperschluss: Spannungsfall am Schutzleiteranteil, $U_B = I_F\,R_{PE}$.</p>
<h4>IT-System</h4>
<p>Erster Fehler: kein geschlossener Stromkreis, nur Meldung (Isolationsüberwachung). Erst der zweite Fehler muss abgeschaltet werden.</p>`,
    mistake: S`Für Typ C mit $5I_N$ statt $10I_N$ prüfen. Es zählt immer der Strom, bei dem der Schalter <b>sicher</b> magnetisch auslöst.`,
    tip: S`RCD: misst die Summe der Ströme durch alle aktiven Leiter. Ist sie nicht null, fließt etwas über Erde ab.`,
    tasks: ['P1', 'P2'],
  },
];
export const LESSON = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
