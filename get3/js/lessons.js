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
    src: 'Teil 3, Folien 4–5 und 36–40', sim: 'rc',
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
<h4>Die Schreibweise $t=-0$ und $t=+0$ <span class="ref">Teil 3, Folien 31 und 41–45</span></h4>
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
    src: 'Teil 3, Folien 34, 36–40 und 56–58', sim: 'sw3',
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
    src: 'Teil 3, Folien 47–55 und Übung 3.1 (Folien 65–101)', sim: 'rc',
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
    src: 'Teil 3, Folien 6–64', sim: 'rc',
    body: S`
<p>Die Klausur rechnet Schaltvorgänge mit der Laplace-Transformation. Die Vorlesung zeigt drei Wege; prüfungsrelevant sind Weg 2 und Weg 3.</p>
<h4>Warum überhaupt Laplace? <span class="ref">Teil 3, Folien 4–16</span></h4>
<p>Im Zeitbereich ist ein Netzwerk mit Speichern eine Differentialgleichung. Die Laplace-Transformation
\[ X(s) = \int_{-0}^{\infty} x(t)\,e^{-st}\,dt,\qquad s = \sigma + j\omega \]
macht aus Ableiten ein Malnehmen mit $s$ und aus Integrieren ein Teilen durch $s$. Die DGL wird zu einer algebraischen Gleichung, die du wie bei der komplexen Wechselstromrechnung umstellst. Der Unterschied zu $j\omega$: $s$ hat einen Realteil, damit werden auch Ein- und Ausschwingvorgänge erfasst, nicht nur der eingeschwungene Zustand.</p>
<h4>Die Sätze, die du in der Klausur brauchst <span class="ref">Teil 3, Folien 30–35</span></h4>
<table class="tab"><tbody>
<tr><td>Differentiation (Folie 31)</td><td>$\dot x(t)\;\circ\!\!-\!\!\bullet\;sX(s) - x(-0)$</td><td>bringt den Anfangswert hinein</td></tr>
<tr><td>Integration (Folie 32)</td><td>$\int_0^t x\,d\tau\;\circ\!\!-\!\!\bullet\;\frac1s X(s)$</td><td></td></tr>
<tr><td>Verschiebung (Folie 33)</td><td>$x(t-t_0)\,\sigma(t-t_0)\;\circ\!\!-\!\!\bullet\;e^{-st_0}X(s)$</td><td>Schalten bei $t_0 \ne 0$</td></tr>
<tr><td>Anfangs-/Endwertsatz (Folie 34)</td><td>$x(+0) = \lim_{s\to\infty} sX(s)$, $x(\infty) = \lim_{s\to0} sX(s)$</td><td>Kontrolle ohne Rücktransformation</td></tr>
</tbody></table>
<h4>Die drei Wege <span class="ref">Teil 3, Folien 36–40</span></h4>
<p>Weg 1 (DGL im Zeitbereich klassisch lösen) zeigt die Vorlesung nur zum Vergleich. Weg 2 und 3 führen beide zur selben Bildfunktion.</p>
<h4>Weg 2: DGL aufstellen, dann transformieren <span class="ref">Teil 3, Folien 41–46</span></h4>
<ol>
<li>DGL mit Kirchhoff und Bauteilgleichungen aufstellen (Ordnung = Zahl der Speicher).</li>
<li>Transformieren mit $\dot x\;\circ\!\!-\!\!\bullet\;sX(s) - x(-0)$. Die Anfangswerte kommen dadurch automatisch hinein.</li>
<li>Algebraisch nach $Y(s)$ auflösen: $Y(s) = G(s)\,U(s) + Y_0(s)$.</li>
<li>Mit der Korrespondenztabelle zurücktransformieren.</li>
</ol>
<h4>Weg 3: Schaltung direkt im Bildbereich <span class="ref">Teil 3, Folien 56–58</span></h4>
<p>Wie komplexe Wechselstromrechnung, nur mit $s$ statt $j\omega$, plus je eine Quelle für die Anfangsbedingung:</p>
<table class="tab"><tbody>
<tr><td>$R$</td><td>$R$</td></tr>
<tr><td>$C$ mit $u_{C0}$</td><td>$\dfrac{1}{sC}$ in Reihe mit Spannungsquelle $\dfrac{u_{C0}}{s}$</td></tr>
<tr><td>$L$ mit $i_{L0}$</td><td>$sL$ parallel zu Stromquelle $\dfrac{i_{L0}}{s}$, oder $sL$ in Reihe mit Spannungsquelle $L\,i_{L0}$</td></tr>
</tbody></table>
<h4>Rücktransformation in der Klausur <span class="ref">Teil 3, Folien 17–29</span></h4>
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
    src: 'Teil 3, Folie 33; Übung 3.2 (Folien 102–125)', sim: 'rc',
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
<h4>2. Verschiebungssatz (Klausur WS 2023/24) <span class="ref">Teil 3, Folie 33</span></h4>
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
    src: 'Teil 3, Übung 3.1 (Folien 65–101)', sim: 'sin',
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
    src: 'Teil 3, Folien 143–169; Übung 3.5 (Folien 170–200)', sim: 'rlc',
    body: S`
<p>Mit zwei Speichern wird die DGL zweiter Ordnung. Das Nennerpolynom schreibt die Vorlesung in Standardform:</p>
\[ N(s) = LC\,s^2 + RC\,s + 1 = \frac{1}{\omega_0^2}s^2 + \frac{2D}{\omega_0}s + 1 \]
<p>Koeffizientenvergleich liefert die zwei Kenngrößen: <b>Eigenkreisfrequenz</b> $\omega_0$ und <b>Dämpfungsgrad</b> $D$. Für den Reihenschwingkreis:
\[ \omega_0 = \frac{1}{\sqrt{LC}},\qquad D = \frac{R}{2}\sqrt{\frac CL} \]</p>
<h4>Dämpfungsgrad und Fallunterscheidung <span class="ref">Teil 3, Folien 149–164</span></h4>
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
    id: 'fourier', title: 'Fourier-Reihen', short: 'Koeffizienten, Symmetrie, Spektrum',
    src: 'Teil 2, Folien 4–57 und 111–122',
    body: S`
<p>Teil 2 der Vorlesung beantwortet eine Frage: Wie reagiert ein lineares Netzwerk auf eine Anregung, die periodisch, aber <b>nicht</b> sinusförmig ist (Rechteck, Dreieck, Sägezahn, gleichgerichteter Sinus)? Die Antwort: Man zerlegt sie in Sinus und Kosinus und behandelt jeden Teil mit der komplexen Rechnung, die du schon kannst.</p>

<h4>1. Periodische Anregung <span class="ref">Teil 2, Folien 4–6</span></h4>
<p>Periodisch heißt $u(t + T) = u(t)$ für alle $t$. Grundkreisfrequenz $\omega = 2\pi/T$. Wichtig für alle Integrale: $\omega T = 2\pi$, $\omega\frac T2 = \pi$, $\omega\frac T4 = \frac\pi2$.</p>

<h4>2. Die zwei reellen Formen der Reihe <span class="ref">Teil 2, Folien 7–9</span></h4>
<p><b>Normalform</b> (Sinus-Kosinus-Form):
\[ u(t) = a_0 + \sum_{k=1}^{\infty}\big(a_k\cos(k\omega t) + b_k\sin(k\omega t)\big) \]
<b>Spektralform</b> (Amplitude und Phase): jede Harmonische als ein einziger Kosinus,
\[ u(t) = A_0 + \sum_{k=1}^{\infty} A_k\cos(k\omega t - \varphi_k),\qquad A_k = \sqrt{a_k^2 + b_k^2},\quad \tan\varphi_k = \frac{b_k}{a_k} \]
Die Frequenzen $k\omega$ heißen Spektralfrequenzen; $k=1$ ist die Grundschwingung, $k\ge2$ sind Oberschwingungen. Für $\varphi_k$ den Quadranten aus den Vorzeichen von $a_k$ und $b_k$ bestimmen, nicht blind $\arctan$ drücken.</p>

<h4>3. Koeffizienten berechnen <span class="ref">Teil 2, Folien 10–20</span></h4>
\[ a_0 = \frac1T\int_0^T u\,dt,\qquad a_k = \frac2T\int_0^T u\cos(k\omega t)\,dt,\qquad b_k = \frac2T\int_0^T u\sin(k\omega t)\,dt \]
<p><b>Warum das funktioniert:</b> Sinus und Kosinus verschiedener Ordnung sind <b>orthogonal</b> (Folie 20). Das Integral über eine Periode von $\cos(k\omega t)\cos(m\omega t)$ ist null, außer bei $k = m$. Multiplizierst du $u(t)$ mit $\cos(k\omega t)$ und integrierst, bleibt nur der Anteil übrig, der selbst $\cos(k\omega t)$ ist. Das Integral "fischt" also genau einen Koeffizienten heraus.</p>
<p>Die Integrationsgrenzen dürfen über <b>irgendeine</b> volle Periode laufen, z. B. $-T/2$ bis $T/2$. Wähle sie so, dass die Funktion stückweise einfach ist. Bei stückweise definierten Signalen zerfällt das Integral in Teilintegrale, eines pro Stück.</p>
<p>Durchgerechnet wird in der Vorlesung die Dreieckfunktion (Folien 21–30); in den <a href="#/beispiel/fr1">Beispielen</a> findest du Rechteck, Pulsfolge und Rampe im selben Ablauf.</p>

<h4>4. Symmetrie zuerst <span class="ref">Teil 2, Folien 31–37</span></h4>
<table class="tab"><thead><tr><th>Symmetrie</th><th>Bedingung</th><th>Folge</th></tr></thead><tbody>
<tr><td>gerade (Folie 32–33)</td><td>$u(-t) = u(t)$, Spiegelachse $t=0$</td><td>alle $b_k = 0$; $a_k = \frac4T\int_0^{T/2}u\cos(k\omega t)\,dt$</td></tr>
<tr><td>ungerade (Folie 32–33)</td><td>$u(-t) = -u(t)$, Drehpunkt im Ursprung</td><td>$a_0 = 0$, alle $a_k = 0$; $b_k = \frac4T\int_0^{T/2}u\sin(k\omega t)\,dt$</td></tr>
<tr><td>Halbwelle (Folie 34–37)</td><td>$u(t + T/2) = -u(t)$</td><td>alle geraden Koeffizienten null (auch $a_0$), nur $k = 1, 3, 5, \dots$</td></tr>
</tbody></table>
<p>Halbwelle und gerade bzw. ungerade kombiniert: Dann reicht eine Viertelperiode, Faktor $\frac8T$. Der Grund für alles: Das Produkt aus einer geraden und einer ungeraden Funktion ist ungerade, und ein ungerades Integral über symmetrische Grenzen ist null.</p>

<h4>5. Verschieben <span class="ref">Teil 2, Folien 38–55</span></h4>
<ul>
<li><b>In y-Richtung</b> (Folie 38): ändert nur $a_0$. Trick: erst den Gleichanteil abziehen, dann ist das Signal oft symmetrisch, dann Gleichanteil wieder addieren.</li>
<li><b>In t-Richtung</b> um $t_0$ (Folien 39–55): Die Amplituden $A_k$ bleiben gleich, nur die Phasen ändern sich um $k\omega t_0$. Ein unsymmetrisches Signal kann so symmetrisch werden. Die Amplitude einer Harmonischen hängt nie davon ab, wo du $t = 0$ hinlegst.</li>
</ul>

<h4>6. Linienspektrum <span class="ref">Teil 2, Folien 56–57</span></h4>
<p>Trägt man $A_k$ über $k\omega$ auf, entsteht ein Spektrum aus einzelnen Linien (nur Vielfache von $\omega$ kommen vor). Oft wird nur das Amplitudenspektrum gezeigt, manchmal in dB. Faustregel: Springt das Signal, fallen die Linien wie $1/k$; hat es nur Knicke (Dreieck), wie $1/k^2$. Glatte Signale haben schnell kleine Oberschwingungen.</p>

<h4>7. Komplexe Fourier-Reihe <span class="ref">Teil 2, Folien 111–122</span></h4>
<p>Mit Euler $\cos x = \frac{e^{jx} + e^{-jx}}{2}$, $\sin x = \frac{e^{jx} - e^{-jx}}{2j}$ wird die Reihe kompakter:
\[ u(t) = \sum_{k=-\infty}^{\infty} \underline c_k\,e^{jk\omega t},\qquad \underline c_k = \frac1T\int_0^T u(t)\,e^{-jk\omega t}\,dt \]
Umrechnung: $\underline c_0 = a_0$, $\underline c_{\pm k} = \frac{a_k \mp jb_k}{2}$, also $A_k = 2|\underline c_k|$. Vorteil: nur ein Integral statt zwei, und Exponentialfunktionen integrieren sich leichter als $t\cdot\cos$. In der Klausur steht oft der Hinweis $\int t\,e^{ct}dt = \frac{e^{ct}}{c^2}(ct - 1)$ dabei.</p>`,
    mistake: S`Zählweise verwechseln: "Grundschwingung" ist $k=1$, "erste Oberschwingung" ist $k=2$. Und: $\omega = 2\pi/T$, nicht $2\pi T$. Bei der komplexen Reihe den Faktor 2 vergessen: Die reelle Amplitude ist $A_k = 2|\underline c_k|$, nicht $|\underline c_k|$.`,
    tip: S`Mit $\omega T = 2\pi$ werden alle Grenzen zu Vielfachen von $\pi$. Dann helfen $\cos(k\pi) = (-1)^k$, $\sin(k\pi) = 0$, $e^{-jk\pi} = (-1)^k$ und $e^{-jk2\pi} = 1$ (siehe Abkürzungen). Erst Symmetrie prüfen, dann rechnen: Das spart oft die Hälfte der Integrale.`,
    tasks: ['F1', 'F2', 'F3'],
  },
  {
    id: 'analyse', title: 'Fourier-Analyse von Netzwerken', short: 'Frequenzgang je Harmonische',
    src: 'Teil 2, Folien 58–110',
    body: S`
<p>Hast du die Reihe, folgt der zweite Teil von Klausuraufgabe 1: das Signal durch ein Netzwerk schicken.</p>

<h4>1. Idee: Überlagerung <span class="ref">Teil 2, Folie 58</span></h4>
<p>Das Netzwerk ist linear. Also darfst du jede Harmonische (und den Gleichanteil) einzeln durchschicken und die Antworten addieren. Jede einzelne ist ein Sinus, und dafür gibt es die komplexe Wechselstromrechnung. Ergebnis ist der <b>eingeschwungene</b> Zustand; Einschaltvorgänge sind Teil 3.</p>

<h4>2. Frequenzgang wiederholt <span class="ref">Teil 2, Folien 59–64</span></h4>
<p>$\underline G(j\omega) = \underline U_A/\underline U_E$ bei Sinus-Anregung der Kreisfrequenz $\omega$. Betrag = Verstärkung, Winkel = Phasenverschiebung. Aus einer DGL bekommst du ihn, indem du $\frac{d}{dt}$ durch $j\omega$ ersetzt:
\[ \tau\dot u_A + u_A = u_E \;\Rightarrow\; \underline G(j\omega) = \frac{1}{1 + j\omega\tau} \]</p>

<h4>3. Ortskurve und Bode-Diagramm <span class="ref">Teil 2, Folien 65–68</span></h4>
<p>Die <b>Ortskurve</b> ist der Weg der Spitze von $\underline G(j\omega)$ in der komplexen Ebene, wenn $\omega$ von 0 bis $\infty$ läuft (Tiefpass erster Ordnung: Halbkreis unter der reellen Achse von 1 nach 0). Das <b>Bode-Diagramm</b> zeigt Betrag in dB und Phase getrennt über logarithmischem $\omega$. Für die Fourier-Analyse liest du an beiden dasselbe ab: den Wert von $\underline G$ an den Stellen $k\omega$.</p>

<h4>4. Das Schema <span class="ref">Teil 2, Folien 69–71</span></h4>
<ol class="steps">
<li>Anregung $u_E(t)$ als Fourier-Reihe darstellen (Spektralform: $A_k$, $\varphi_k$).</li>
<li>Frequenzgang $\underline G(j\omega)$ des Netzwerks aufstellen.</li>
<li>Für jede Spektralfrequenz $k\omega$ (und den Gleichanteil mit $\underline G(0)$) die Antwort berechnen:
\[ A_{k,A} = A_{k,E}\cdot\big|\underline G(jk\omega)\big|,\qquad \varphi_{k,A} = \varphi_{k,E} - \arg\underline G(jk\omega) \]</li>
<li>Alle Antworten wieder zur Reihe zusammensetzen.</li>
</ol>
<p>Achtung beim Vorzeichen der Phase: In der Form $\cos(k\omega t - \varphi_k)$ wird der Winkel von $\underline G$ <b>abgezogen</b>, wenn er zu $\varphi$ gezählt wird. Sicherer: komplex rechnen, $\underline U_{k,A} = \underline G(jk\omega)\,\underline U_{k,E}$, und erst am Ende in Betrag und Winkel zerlegen.</p>

<h4>5. Durchgerechnet: RC-Glied <span class="ref">Teil 2, Folien 72–78</span></h4>
<p>Am Tiefpass sieht man das Prinzip am klarsten: Die Grundschwingung kommt fast unverändert durch, höhere Harmonische werden mit $1/\sqrt{1 + (k\omega\tau)^2}$ abgeschwächt. Die Ausgangsspannung wird "runder" als der Eingang. Ein Hochpass macht das Gegenteil: Der Gleichanteil verschwindet ganz ($\underline G(0) = 0$), Kanten bleiben.</p>
<p>Übungen 2.1 bis 2.5 (Folien 79–165) rechnen genau diesen Ablauf mit verschiedenen Netzwerken; die <a href="#/beispiel/fa1">Beispiele FA1 bis FA3</a> hier tun das auch, Schritt für Schritt mit Bild.</p>

<h4>6. Effektivwert und Leistung</h4>
<p>Die Harmonischen sind orthogonal, also addieren sich ihre Leistungen. Effektivwert eines Signals mit Gleichanteil und Amplituden $A_k$:
\[ U_{\text{eff}} = \sqrt{A_0^2 + \sum_k \frac{A_k^2}{2}},\qquad P = U_0I_0 + \sum_k \frac{\hat U_k\hat I_k}{2}\cos\varphi_k \]
Nur Spannung und Strom <b>gleicher</b> Frequenz ergeben Wirkleistung. Kontrolle: $P = I_{\text{eff}}^2 R$ am Widerstand.</p>`,
    mistake: S`Die Amplitude der $k$-ten Harmonischen mit $|\underline G(j\omega)|$ statt mit $|\underline G(jk\omega)|$ multiplizieren. Jede Harmonische hat ihre eigene Frequenz, also ihren eigenen Wert des Frequenzgangs. Und: Effektivwerte der einzelnen Harmonischen nicht linear addieren, sondern quadratisch.`,
    tip: S`$|\underline G|$ im Rechner: $1/\sqrt{1 + x^2}$ mit $x = k\omega\tau$ einmal als Funktion speichern (CALC oder TABLE beim ClassWiz) und dann nur $k$ ändern. Für $x = 1$ ist $|\underline G| = 1/\sqrt2$, Winkel $45^\circ$, für $x = 3$: $1/\sqrt{10}$.`,
    tasks: ['F4'],
  },
  {
    id: 'drehstrom', title: 'Drehstrom: Stern, Sternpunkt, Leiterbruch', short: '√3, Millman, Leistung',
    src: 'Kapitel 4: Übung Teil 4 (Aufgabe 4) und Netzformen-Skript',
    body: S`
<h4>1. Spannungen im Vierleiternetz <span class="ref">Kapitel 4, Übung Aufgabe 4</span></h4>
<p>Strangspannung $U_{Str}$ (Außenleiter gegen N), Leiterspannung $U_L$ (zwischen zwei Außenleitern). Die drei Strangspannungen sind gleich groß und um $120^\circ$ versetzt:
\[ \underline U_{1N} = U_{Str}\angle0^\circ,\quad \underline U_{2N} = U_{Str}\angle{-120^\circ},\quad \underline U_{3N} = U_{Str}\angle120^\circ,\qquad U_L = \sqrt3\,U_{Str} \]
Im Zeigerbild ist die Leiterspannung die Verbindung zweier Zeigerspitzen; Geometrie im gleichschenkligen Dreieck mit $120^\circ$ gibt $\sqrt3$. Allgemein für $m$ Phasen: Faktor $2\sin(\pi/m)$.</p>

<h4>2. Symmetrische Sternlast <span class="ref">Kapitel 4, Übung 4.0.1 und 4.0.2</span></h4>
<p>Drei gleiche Impedanzen $\underline Z$: Jeder Strang ist ein einfacher Stromkreis, $\underline I_k = \underline U_{kN}/\underline Z$. Die drei Ströme sind gleich groß und ebenfalls $120^\circ$ versetzt, ihre Summe ist null: $\underline I_N = 0$. Ein N-Leiter würde keinen Strom führen.</p>
<p class="key">\[ P = 3\,U_{Str}I\cos\varphi = \sqrt3\,U_L I\cos\varphi,\quad Q = \sqrt3\,U_LI\sin\varphi,\quad S = \sqrt3\,U_LI \]</p>

<h4>3. Unsymmetrisch ohne N: Sternpunktverschiebung <span class="ref">Kapitel 4, Übung 4.1 bis 4.3</span></h4>
<p>Fehlt der N-Leiter, ist der Laststernpunkt N' nicht mehr an N gebunden. Die Knotenregel in N' ($\sum\underline I_k = 0$) mit $\underline I_k = (\underline U_{kN} - \underline U_{N'N})\,\underline Y_k$ liefert die Sternpunktspannung (Millman):
\[ \underline U_{N'N} = \frac{\underline U_{1N}\underline Y_1 + \underline U_{2N}\underline Y_2 + \underline U_{3N}\underline Y_3}{\underline Y_1 + \underline Y_2 + \underline Y_3} \]
Danach Strangspannungen $\underline U_{kN'} = \underline U_{kN} - \underline U_{N'N}$, dann Ströme. Symmetrisch: Zähler $\propto 1 + a + a^2 = 0$, also keine Verschiebung.</p>

<h4>4. Leiterunterbrechung <span class="ref">Klausur SS 2026 A5</span></h4>
<p>Fällt bei einer Sternlast ohne N ein Außenleiter aus (z. B. L3), liegen die beiden übrigen Stränge <b>in Reihe</b> an der Leiterspannung $\underline U_{12}$. Bei gleichen Impedanzen sitzt N' dann in der Mitte zwischen den Spitzen von $\underline U_{1N}$ und $\underline U_{2N}$, der Strom ist $U_L/(2Z)$, die Leistung halbiert sich. Mit N-Leiter dagegen arbeiten die beiden Stränge unverändert weiter.</p>

<h4>5. Dreieckschaltung</h4>
<p>Jede Impedanz liegt direkt an einer Leiterspannung. Strangstrom $U_L/Z$, Leiterstrom $\sqrt3$-mal so groß. Gleiche Impedanzen von Stern auf Dreieck umgeklemmt: dreifache Leistung.</p>`,
    mistake: S`Ohne N-Leiter mit $\underline U_{kN}$ statt mit $\underline U_{kN'}$ rechnen. Nur bei symmetrischer Last ist beides gleich. Und Leistung mit $\sqrt3\,U_LI\cos\varphi$ nur bei <b>symmetrischer</b> Last; unsymmetrisch Strang für Strang addieren.`,
    tip: S`Drehstrom-Zeiger im Taschenrechner (Komplex-Modus): $230{,}9\angle0$, $230{,}9\angle{-120}$, $230{,}9\angle120$ in Variablen A, B, C speichern. Millman dann in einer Zeile. Kontrolle: Summe der Ströme muss 0 sein.`,
    tasks: ['D1', 'D2', 'D4'],
  },
  {
    id: 'dim', title: 'Leitungsdimensionierung', short: 'Spannungsfall, Erwärmung, LS-Schalter',
    src: 'Kapitel 5: Spannungsfall, Leitungsberechnung, Leitungsschutzschalter, RCD',
    body: S`
<p>Klausuraufgabe 6: Ist eine Leitung dick genug? Zwei Kriterien, die beide erfüllt sein müssen: Am Verbraucher kommt genug Spannung an, und die Leitung wird nicht zu heiß.</p>

<h4>1. Spannungsfall <span class="ref">Kapitel 5, Aufgaben zum Spannungsfall</span></h4>
<p>Der Spannungsfall ist die Spannung, die am Leitungswiderstand liegen bleibt: $\Delta U = U_1 - U_2$, relativ $\Delta u = \Delta U/U$. Grenzen: zwischen Hausanschluss und Zähler 0,5 %, hinter dem Zähler bis zum Verbraucher höchstens <b>3 %</b> (DIN 18015-1).</p>
<p>Widerstand einer Ader: $R = \dfrac{l}{\kappa A}$, Kupfer $\kappa = 56\,\dfrac{\text{m}}{\Omega\,\text{mm}^2}$.</p>
<table class="tab"><tbody>
<tr><td>Wechselstrom (Hin- und Rückleiter)</td><td>$\Delta U = \dfrac{2\,l\,I\cos\varphi}{\kappa A}$</td></tr>
<tr><td>Drehstrom, symmetrisch</td><td>$\Delta U = \dfrac{\sqrt3\,l\,I\cos\varphi}{\kappa A} = \dfrac{P\,l}{\kappa\,A\,U}$</td></tr>
</tbody></table>
<p>Die rechte Form zeigt etwas, das in Single-Choice-Fragen gern abgefragt wird: Bei gegebener Wirkleistung $P$ kürzt sich $\cos\varphi$ heraus. Umgestellt nach dem Querschnitt: $A_{\min} = \dfrac{P\,l}{\kappa\,\Delta U_{\max}\,U}$, dann den nächstgrößeren Normquerschnitt (1,5; 2,5; 4; 6; 10 mm²) nehmen.</p>

<h4>2. Erwärmung <span class="ref">Klausur SS 2026 A6</span></h4>
<p>Im Dauerbetrieb wird so viel Wärme abgegeben, wie entsteht. Erzeugt wird $I^2R$ in jeder stromführenden Ader, abgegeben über die Oberfläche $A_O = \pi d l$ mit der Wärmeübergangszahl $\alpha$:
\[ n\,I^2R = \alpha\,\pi d l\,\Delta T,\qquad \Delta T = T_{\max} - T_{\text{Umgebung}} \]
$n$ ist die Zahl der belasteten Adern: 3 bei symmetrischem Drehstrom (N stromlos), 2 bei Wechselstrom. Daraus der höchste Dauerstrom $I_Z$.</p>

<h4>3. Strombelastbarkeit nach Tabelle <span class="ref">Kapitel 5, Aufgaben zur Leitungsberechnung</span></h4>
<p>In der Praxis kommt $I_Z$ aus der Tabelle (DIN VDE 0298-4): Bemessungswert $I_r$ für die Verlegeart, korrigiert mit Reduktionsfaktoren für Häufung und Umgebungstemperatur:
\[ I_Z = I_r\cdot f_1\cdot f_2\cdots \]
Ablauf laut Skript: Bemessungsstrom und Schutzorgan festlegen, belastete Adern zählen, Verlegeart, $I_r$ ablesen, Faktoren, $I_Z$ prüfen, zum Schluss den Spannungsfall.</p>

<h4>4. Passender Leitungsschutzschalter <span class="ref">Kapitel 5, Der Leitungsschutzschalter</span></h4>
<p class="key">\[ I_B \le I_N \le I_Z,\qquad I_2 \le 1{,}45\,I_Z \]</p>
<p>$I_B$ ist der Betriebsstrom, $I_N$ der Nennstrom des LS-Schalters, $I_2$ der große Prüfstrom, bei dem er sicher (thermisch) auslöst. Bei LS-Schaltern ist $I_2 = 1{,}45\,I_N$, deshalb folgt die zweite Bedingung aus der ersten. Der magnetische Auslöser ist für den Kurzschluss: B bei $3$ bis $5\,I_N$, C bei $5$ bis $10\,I_N$, D bei $10$ bis $20\,I_N$. Für die Abschaltbedingung zählt die obere Grenze (siehe <a href="#/lern/schutz">Netzformen</a>).</p>

<h4>5. RCD <span class="ref">Kapitel 5, Der Fehlerstromschutzschalter</span></h4>
<p>Der Summenstromwandler vergleicht hin- und zurückfließende Ströme. Fließt ein Teil über PE oder Erde ab, ist die Summe nicht null, und der RCD schaltet allpolig ab, schon bei $I_{\Delta N} = 30\,\text{mA}$. Er schützt Menschen, nicht die Leitung: Gegen Überlast braucht es trotzdem den LS-Schalter.</p>`,
    mistake: S`Beim Wechselstrom die Rückleitung vergessen (Faktor 2), beim Drehstrom dagegen $2l$ statt $\sqrt3 l$ nehmen. Und bei der Erwärmung die Zahl der belasteten Adern falsch zählen: zwei Stränge einer Sternlast ohne dritten Verbraucher führen nur 2 Adern Strom (Klausur WS 2024/25).`,
    tip: S`Prozent direkt: $\Delta u = \dfrac{P\,l}{\kappa A U^2}$. Mit $\kappa = 56$, $l$ in m, $A$ in mm², $U$ in V kommt eine reine Zahl heraus, mal 100 gibt Prozent.`,
    tasks: ['D3'],
  },
  {
    id: 'leitung', title: 'Leitungstheorie: u⁺, u⁻ und der Abschluss', short: 'Wellen, Reflexion, Z_e, λ/4, λ/2',
    src: 'Kapitel 6 (Seiten 6-1 bis 6-38)', embed: 'line',
    body: S`
<h4>1. Wann braucht man das überhaupt? <span class="ref">Kapitel 6, Seiten 6-1 bis 6-5</span></h4>
<p>Solange eine Leitung kurz gegen die Wellenlänge ist, ist sie ein Draht: überall dieselbe Spannung. Wird sie lang (Hochfrequenz, sehr lange Energieleitungen), braucht das Signal <b>Zeit</b>, um vom Anfang zum Ende zu kommen. Dann hängen Spannung und Strom vom Ort $x$ ab.</p>
<p>Modell: Jedes kurze Stück $dx$ hat eine Längsinduktivität $L'dx$ (und Widerstand $R'dx$) und eine Querkapazität $C'dx$ (und Leitwert $G'dx$). Die Striche heißen "pro Meter". Verlustlos: $R' = G' = 0$.</p>
<table class="tab"><tbody>
<tr><td>Wellenwiderstand</td><td>$Z_W = \sqrt{L'/C'}$</td><td>Verhältnis $u/i$ <b>einer einzelnen</b> Welle. Kein Bauteil, das man messen könnte, sondern eine Eigenschaft der Leitung.</td></tr>
<tr><td>Ausbreitungsgeschwindigkeit</td><td>$v = 1/\sqrt{L'C'}$</td><td>Koax mit PE: etwa $2\cdot10^8$ m/s</td></tr>
<tr><td>Wellenlänge, Phasenkonstante</td><td>$\lambda = v/f$, $\beta = 2\pi/\lambda$</td><td>$\beta l$ ist die "elektrische Länge" als Winkel</td></tr>
</tbody></table>

<h4>2. Was bedeuten $u^+$ und $u^-$? <span class="ref">Kapitel 6, Seiten 6-5 bis 6-8</span></h4>
<p>Die Leitungsgleichungen haben als Lösung immer die Summe aus zwei Wellen:</p>
<p class="key">\[ \underline U(x) = \underbrace{\underline U^+e^{-j\beta x}}_{\text{hinlaufend}} + \underbrace{\underline U^-e^{+j\beta x}}_{\text{rücklaufend}},\qquad \underline I(x) = \frac{\underline U^+e^{-j\beta x} - \underline U^-e^{+j\beta x}}{Z_W} \]</p>
<ul>
<li>$u^+$ ist die Welle, die von der Quelle zum Ende läuft (Richtung $+x$). Das Hochzeichen "+" heißt nur: <b>läuft in positive x-Richtung</b>.</li>
<li>$u^-$ ist die Welle, die vom Ende zurück zur Quelle läuft, also die <b>Reflexion</b>.</li>
<li>Was ein Messgerät an einer Stelle zeigt, ist immer die Summe $u = u^+ + u^-$.</li>
<li>Beim Strom steht ein <b>Minus</b>: Die rücklaufende Welle schiebt ihren Strom in die andere Richtung. Jede Welle für sich hat $u^+/i^+ = Z_W$ bzw. $u^-/i^- = -Z_W$.</li>
</ul>

<h4>3. Was macht der Abschlusswiderstand? <span class="ref">Kapitel 6, Seiten 6-13 bis 6-15</span></h4>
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

<h4>4. Eingangsimpedanz Schritt für Schritt <span class="ref">Kapitel 6, Seiten 6-19 bis 6-31</span></h4>
<p>Die Quelle "sieht" am Anfang $\underline Z_e = \underline U(0)/\underline I(0)$. Einsetzen der Wellen und Umformen ergibt:</p>
\[ \underline Z_e = Z_W\,\frac{\underline Z_2 + jZ_W\tan\beta l}{Z_W + j\underline Z_2\tan\beta l} \]
<p><b>Beispiel</b> $Z_W = ${tn(ln2.ZW)}\,\Omega$, $Z_2 = ${tn(ln2.Z2)}\,\Omega$, $l = \lambda/8$:</p>
<ol class="steps">
<li>$\beta l = \frac{2\pi}{\lambda}\cdot\frac{\lambda}{8} = \frac{\pi}{4} = 45^\circ$, also $\tan\beta l = 1$.</li>
<li>Einsetzen: $\underline Z_e = ${tn(ln2.ZW)}\cdot\dfrac{${tn(ln2.Z2)} + j${tn(ln2.ZW)}}{${tn(ln2.ZW)} + j${tn(ln2.Z2)}}\,\Omega$</li>
<li>Zähler und Nenner in Polarform: $|${tn(ln2.Z2)} + j${tn(ln2.ZW)}| = ${tn(ln2.absN)}$ bei $${tn(ln2.argN)}^\circ$; $|${tn(ln2.ZW)} + j${tn(ln2.Z2)}| = ${tn(ln2.absD)}$ bei $${tn(ln2.argD)}^\circ$ (gleicher Betrag!).</li>
<li>$\underline Z_e = ${tn(ln2.ZW)}\,\Omega\cdot 1\angle(${tn(ln2.argN)}^\circ - ${tn(ln2.argD)}^\circ) = ${tn(ln2.ZW)}\,\Omega\angle${tn(ln2.argZ)}^\circ = (${tn(ln2.Ze.re)} ${ln2.Ze.im < 0 ? '-' : '+'} j${tn(Math.abs(ln2.Ze.im))})\,\Omega$</li>
</ol>
<h4>5. Die Sonderfälle herleiten statt auswendig lernen <span class="ref">Kapitel 6, Seiten 6-23 und 6-32 bis 6-38</span></h4>
<ul>
<li>$l = \lambda/4$: $\beta l = 90^\circ$, $\tan\beta l\to\infty$. Zähler und Nenner durch $\tan\beta l$ teilen, dann fallen $Z_2/\tan$ und $Z_W/\tan$ weg: $\underline Z_e = Z_W\dfrac{jZ_W}{j\underline Z_2} = \dfrac{Z_W^2}{\underline Z_2}$. Beispiel: $${tn(ln2.ZW)}^2/${tn(ln2.Z2)} = ${tn(ln2.q4)}\,\Omega$. Kurzschluss wird zu Leerlauf und umgekehrt.</li>
<li>$l = \lambda/2$: $\beta l = 180^\circ$, $\tan\beta l = 0$: $\underline Z_e = Z_W\dfrac{\underline Z_2}{Z_W} = \underline Z_2$. Die Leitung ist "unsichtbar", egal welches $Z_W$.</li>
<li>Stichleitungen: Kurzschluss am Ende ($Z_2 = 0$): $\underline Z_e = jZ_W\tan\beta l$ (für $l\lt\lambda/4$ induktiv). Leerlauf: $\underline Z_e = -jZ_W\cot\beta l$ (für $l\lt\lambda/4$ kapazitiv).</li>
<li>Anpassung mit λ/4-Transformator: gesucht $Z_{WT}$ mit $Z_{WT}^2/Z_2 = Z_S$, also $Z_{WT} = \sqrt{Z_S Z_2}$.</li>
</ul>
<h4>6. Smith-Diagramm in einem Satz <span class="ref">Kapitel 6, Seiten 6-16 bis 6-18</span></h4>
<p>Das Smith-Diagramm trägt den Reflexionsfaktor $\underline r$ in der komplexen Ebene auf (Einheitskreis) und beschriftet jeden Punkt mit der zugehörigen normierten Impedanz $\underline Z/Z_W$. Eine verlustlose Leitung dreht $\underline r$ auf einem Kreis um den Mittelpunkt, eine halbe Wellenlänge ist eine volle Umdrehung. Mehr braucht die Klausur davon nicht.</p>
<h4>7. Die Formel aus der Formelsammlung <span class="ref">Formelsammlung der Klausur</span></h4>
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
    src: 'Kapitel 4: Netzformen nach IEC 60364-1 / VDE 0100-100',
    body: S`
<h4>Die Kennbuchstaben <span class="ref">Kapitel 4, Netzformen</span></h4>
<table class="tab"><tbody>
<tr><td>1. Buchstabe</td><td>Erdung der Quelle: T = direkt geerdet, I = isoliert</td></tr>
<tr><td>2. Buchstabe</td><td>Körper: N = über Schutzleiter mit dem Betriebserder verbunden, T = eigener Anlagenerder</td></tr>
<tr><td>weitere</td><td>S = PE und N getrennt, C = kombiniert als PEN</td></tr>
</tbody></table>
<table class="tab"><thead><tr><th>Netz</th><th>Aufbau</th><th>Fehlerstrom fließt über</th></tr></thead><tbody>
<tr><td>TN-S</td><td>N und PE getrennt ab Trafo</td><td>Außenleiter, Körper, PE zurück zum Sternpunkt (niederohmig, LS löst aus)</td></tr>
<tr><td>TN-C</td><td>N und PE in einem PEN-Leiter</td><td>wie TN-S; bricht der PEN, liegen Körper an Außenleiterspannung</td></tr>
<tr><td>TN-C-S</td><td>erst PEN, ab Aufteilungspunkt getrennt</td><td>wie TN-S; nach der Aufteilung nie wieder zusammenführen</td></tr>
<tr><td>TT</td><td>Körper an eigenem Anlagenerder $R_A$</td><td>Erdreich: $R_A + R_B$, oft zu hochohmig für den LS, daher RCD</td></tr>
<tr><td>IT</td><td>Quelle isoliert oder hochohmig geerdet</td><td>beim ersten Fehler nur über Leitungskapazitäten (kleiner Strom)</td></tr>
</tbody></table>
<h4>Schutz durch automatische Abschaltung (TN) <span class="ref">Kapitel 4; Klausur SS 2026 A3</span></h4>
<p class="key">\[ Z_S\cdot I_a \le U_0 \quad\Leftrightarrow\quad I_F = \frac{U_0}{Z_S} \ge I_a \]</p>
<p>LS-Schalter: B löst sicher bei $5I_N$ magnetisch aus, C bei $10I_N$, D bei $20I_N$. Maximale Abschaltzeit in Endstromkreisen bis 32 A: 0,4 s.</p>
<p>Schleifenimpedanz messen: Leerlaufspannung $U_0$, mit Prüfwiderstand $U_1$; $Z_S = (U_0-U_1)\,R/U_1$.</p>
<p>Berührungsspannung beim Körperschluss: Spannungsfall am Schutzleiteranteil, $U_B = I_F\,R_{PE}$.</p>
<h4>TT-System <span class="ref">Kapitel 4, Netzformen</span></h4>
<p>Der Fehlerstrom muss durch zwei Erder: $I_F = U_0/(R_B + R_A + R_L)$. Mit typischen Erderwiderständen von einigen Ohm sind das nur wenige Ampere. Ein 16-A-LS löst damit nicht schnell aus, und am Körper liegt fast die volle Spannung $U_B = I_F R_A$. Deshalb gehört ins TT-System ein RCD; dann reicht $R_A \le U_L/I_{\Delta N}$ mit $U_L = 50\,\text{V}$.</p>
<h4>IT-System <span class="ref">Kapitel 4, Netzformen</span></h4>
<p>Erster Fehler: kein geschlossener Stromkreis, nur ein kleiner kapazitiver Strom über die Leitungskapazitäten ($I_d \approx 3\omega C_E U_0$), also kleine Berührungsspannung. Die Isolationsüberwachung meldet, der Betrieb läuft weiter. Erst ein zweiter Fehler an einem anderen Außenleiter schließt einen Kreis über zwei Körper, und der muss abgeschaltet werden: $Z_S \le U/(2I_a)$ mit der Leiterspannung $U$.</p>`,
    mistake: S`Für Typ C mit $5I_N$ statt $10I_N$ prüfen. Es zählt immer der Strom, bei dem der Schalter <b>sicher</b> magnetisch auslöst.`,
    tip: S`RCD: misst die Summe der Ströme durch alle aktiven Leiter. Ist sie nicht null, fließt etwas über Erde ab.`,
    tasks: ['P1', 'P2'],
  },
];
export const LESSON = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
