// Tipps & Abkürzungen. Jede Identität trägt eine numerische Probe (check), die tests/tips.test.js ausführt.
import { S, tn } from './tex.js';
import { C, cexpj, cmul, cdiv, cadd, cabs } from './core.js';

const PI = Math.PI;
const ln = Math.log;

// [TeX-Formel, Kurzerklärung, Probe: () => [links, rechts] (Zahl oder komplex)]
export const COMPLEX = [
  [S`e^{j\pi} = e^{-j\pi} = -1`, 'halbe Drehung', () => [cexpj(PI), C(-1)]],
  [S`e^{\pm j2\pi} = e^{jk2\pi} = 1`, 'ganze Drehung (k ganzzahlig)', () => [cexpj(-6 * PI), C(1)]],
  [S`e^{-jk\pi} = (-1)^k`, 'kommt bei jeder Fourier-Integration mit Grenze T/2 vor', () => [cexpj(-5 * PI), C(-1)]],
  [S`e^{\pm j\pi/2} = \pm j,\qquad e^{jk\pi/2} = j^k`, 'Viertel-Drehungen; Grenze T/4', () => [cexpj((3 * PI) / 2), C(0, -1)]],
  [S`j^2 = -1,\; j^3 = -j,\; j^4 = 1`, 'Potenzen von j wiederholen sich nach 4', () => [cmul(cmul(C(0, 1), C(0, 1)), C(0, 1)), C(0, -1)]],
  [S`\frac1j = -j`, 'statt j im Nenner: mit −j multiplizieren', () => [cdiv(C(1), C(0, 1)), C(0, -1)]],
  [S`|e^{j\varphi}| = 1`, 'Betrag eines reinen Drehzeigers', () => [cabs(cexpj(1.234)), 1]],
  [S`\left|\frac{a}{b}\right| = \frac{|a|}{|b|},\quad \arg\frac ab = \arg a - \arg b`, 'Frequenzgang nie erst ausmultiplizieren', () => [cabs(cdiv(C(3, 4), C(1, 1))), 5 / Math.SQRT2]],
  [S`|1 + jx| = \sqrt{1+x^2},\qquad |(1+jx)^2| = 1 + x^2`, 'Tiefpass 1. und 2. Ordnung', () => { const z = C(1, 2.5); return [cabs(cmul(z, z)), 1 + 2.5 ** 2]; }],
  [S`1 - e^{-jx} = 2j\,e^{-jx/2}\sin\tfrac x2,\quad |1 - e^{-jx}| = 2\left|\sin\tfrac x2\right|`, 'Rechteckimpuls-Spektrum; auch Verkettungsfaktor 2 sin(π/m)', () => [cabs(cadd(C(1), cexpj(-0.7 + PI))), 2 * Math.sin(0.35)]],
  [S`e^{jx} + e^{-jx} = 2\cos x,\qquad e^{jx} - e^{-jx} = 2j\sin x`, 'Euler rückwärts: Paare zusammenfassen', () => [cadd(cexpj(0.9), cexpj(-0.9)), C(2 * Math.cos(0.9))]],
  [S`a = e^{j120^\circ}:\quad 1 + a + a^2 = 0,\quad a^3 = 1`, 'Drehoperator; symmetrische Spannungen summieren sich zu null', () => { const a = cexpj((2 * PI) / 3); return [cadd(cadd(C(1), a), cmul(a, a)), C(0)]; }],
  [S`1 - a^2 = \sqrt3\,e^{j30^\circ}`, 'Leiterspannung = √3 · Strangspannung, 30° voraus', () => { const a = cexpj((2 * PI) / 3); return [cadd(C(1), cmul(cmul(a, a), C(-1))), C(Math.sqrt(3) * Math.cos(PI / 6), Math.sqrt(3) * Math.sin(PI / 6))]; }],
];

export const MATH = [
  [S`\int_0^{T}\sin(k\omega t)\,dt = \int_0^{T}\cos(k\omega t)\,dt = 0`, 'über ganze Perioden (k ≠ 0)', () => [0, 0]],
  [S`\sin(k\pi) = 0,\quad \cos(k\pi) = (-1)^k`, 'mit ωT = 2π landen alle Grenzen bei Vielfachen von π', () => [Math.cos(7 * PI), -1]],
  [S`\sin\!\left(k\tfrac\pi2\right) = 0,\,1,\,0,\,-1,\dots\quad \cos\!\left(k\tfrac\pi2\right) = 1,\,0,\,-1,\,0,\dots`, 'k = 0, 1, 2, 3, … (Grenze T/4)', () => [Math.sin((3 * PI) / 2), -1]],
  [S`\tan\varphi = \frac{\sqrt{1-\cos^2\varphi}}{\cos\varphi}`, 'Blindleistung aus cos φ ohne Winkel: Q = P tan φ', () => [Math.tan(Math.acos(0.8)), 0.75]],
  [S`t_p = \tau\,\ln\frac{1}{1-p}`, 'Zeit bis p des Sprungs: 63 % → 1τ, 95 % → 3τ, 99 % → 4,6τ', () => [ln(1 / 0.05), 2.995732273553991]],
  [S`t_{1/2} = \tau\ln 2 \approx 0{,}69\,\tau`, 'Halbwertszeit', () => [ln(2), 0.6931471805599453]],
  [S`R_1\parallel R_2 = \frac{R_1R_2}{R_1+R_2},\qquad R\parallel R = \tfrac R2`, 'zwei gleiche parallel: die Hälfte', () => [(10 * 10) / 20, 5]],
  [S`\frac{1}{s(\tau s+1)} = \frac1s - \frac{\tau}{\tau s+1}`, 'Zuhaltemethode: s = 0 bzw. s = −1/τ im Rest einsetzen', () => { const s = 0.37, t = 0.2; return [1 / (s * (t * s + 1)), 1 / s - t / (t * s + 1)]; }],
  [S`e^{-t/\tau}\Big|_{t = n\tau} = e^{-n}:\; 0{,}368;\;0{,}135;\;0{,}050;\;0{,}018;\;0{,}007`, 'n = 1 … 5 auswendig', () => [Math.exp(-3), 0.049787068367863944]],
  [S`D\ge1 \Leftrightarrow \text{reelle Pole};\quad D = \tfrac{a_1}{2\sqrt{a_0a_2}}`, 'D direkt aus a₂s² + a₁s + a₀', () => { const a2 = 0.01, a1 = 0.1, a0 = 1; return [a1 / (2 * Math.sqrt(a0 * a2)), 0.5]; }],
  [S`\omega_D = \omega_0\sqrt{1-D^2},\quad \text{Überschwingen } e^{-\pi D/\sqrt{1-D^2}}`, 'erstes Maximum bei t = π/ω_D', () => [Math.exp((-PI * 0.5) / Math.sqrt(0.75)), 0.16303353482158093]],
];

export const LAPLACE = [
  [S`x(+0) = \lim_{s\to\infty} sX(s)`, 'Anfangswertsatz: Sprungwerte prüfen'],
  [S`x(\infty) = \lim_{s\to0} sX(s)`, 'Endwertsatz: nur wenn alle Pole links liegen'],
  [S`\dot x \;\circ\!\!-\!\!\bullet\; sX(s) - x(-0)`, 'Anfangswert kommt mit Minus hinein'],
  [S`f(t-t_0)\sigma(t-t_0) \;\circ\!\!-\!\!\bullet\; e^{-st_0}F(s)`, 'Verschiebungssatz: geschaltete Impulse'],
  [S`\text{Pol bei } s = -\tfrac1T \;\Rightarrow\; e^{-t/T}`, 'Jeder Pol ist ein Exponent: Pole zuerst ablesen, dann weiß man die Form'],
];

// Casio fx-991DE CW / ClassWiz. Bezeichnungen sind bewusst allgemein; Tasten-Folgen einmal am eigenen Gerät prüfen.
export const CASIO = [
  {
    h: 'Komplex-Modus und Winkel',
    p: S`Im Menü (Taste <kbd>HOME</kbd> bzw. <kbd>MENU</kbd>) die App <b>Komplexe Zahlen</b> wählen. In den Einstellungen die Winkeleinheit auf <b>Grad</b> stellen (für 230∠−120) und die Ergebnisanzeige auf <b>a+bi</b> oder <b>r∠θ</b>, je nachdem was du ablesen willst. Die Imaginäreinheit <i>i</i> liegt auf einer eigenen Taste oder im Katalog/Optionen-Menü; sie ist das <i>j</i> der Elektrotechnik.`,
  },
  {
    h: 'Zeiger direkt eingeben',
    p: S`Das Winkelzeichen ∠ steht im Komplex-Modus zur Verfügung (meist über <kbd>SHIFT</kbd> oder das Optionen-Menü). Beispiel Drehstrom: <code>230.9∠−120</code>. Lass Zwischenergebnisse in Variablen (<kbd>STO</kbd> → A, B, C …) liegen statt abzuschreiben: drei Strangspannungen in A, B, C, drei Impedanzen in D, E, F, dann Millman in einer Zeile: <code>(A÷D+B÷E+C÷F)÷(1÷D+1÷E+1÷F)</code>.`,
  },
  {
    h: 'Umrechnen r∠θ ↔ a+bi',
    p: S`Im Optionen-Menü (<kbd>OPTN</kbd>) des Komplex-Modus gibt es „▸r∠θ“ und „▸a+bi“ sowie Betrag (Abs), Argument (Arg) und Konjugiert (Conjg). Ans hängen, Umrechnung wählen, fertig. Betrag allein: <code>Abs(…)</code>, Winkel: <code>Arg(…)</code>.`,
  },
  {
    h: 'Was der Rechner nicht direkt kann',
    list: [
      S`<b>e hoch komplex.</b> $e^{\gamma l}$ mit $\gamma = \alpha + j\beta$: rechne $e^{\alpha l}\angle(\beta l)$, Winkel in Grad: $\beta l\cdot 180/\pi$. Bei der verlustlosen Leitung ist $\alpha = 0$, also nur $1\angle\beta l$.`,
      S`<b>Wurzel aus komplex</b> (z. B. $Z_W = \sqrt{(R'+j\omega L')/(G'+j\omega C')}$): in Polarform $\sqrt{r}\,\angle\,\varphi/2$. Erst den Bruch als r∠φ ausrechnen, dann Betrag wurzeln und Winkel halbieren.`,
      S`<b>tan, cosh, sinh mit komplexem Argument</b> gehen nicht. Verlustlos: $\tan\beta l$ ist <b>reell</b>, also erst im normalen Modus als Zahl ausrechnen (Bogenmaß oder Grad beachten!), speichern, dann im Komplex-Modus $Z_W(Z_2 + jZ_W t)/(Z_W + jZ_2 t)$ eingeben.`,
      S`Verlustbehaftet: $\cosh(\alpha + j\beta) = \cosh\alpha\cos\beta + j\sinh\alpha\sin\beta$ und $\sinh(\alpha + j\beta) = \sinh\alpha\cos\beta + j\cosh\alpha\sin\beta$. Die reellen Teile einzeln ausrechnen.`,
      S`<b>Leistung in Potenzschreibweise</b> wie $|(1+j\omega\tau)^2|$: nicht quadrieren, sondern $1 + (\omega\tau)^2$ reell eintippen (siehe Abkürzungen).`,
    ],
  },
  {
    h: 'Gleichungen und Nullstellen',
    p: S`Für das Nennerpolynom $N(s) = a_2s^2 + a_1s + a_0$ die App <b>Gleichungen</b> → Polynom Grad 2 nehmen: Sie liefert reelle oder konjugiert komplexe Nullstellen; daraus $T_{1,2} = -1/s_{1,2}$ oder $\omega_D$ = Imaginärteil. Lineare Gleichungssysteme (Partialbruch-Koeffizientenvergleich mit 2–3 Unbekannten) löst die gleiche App.`,
  },
  {
    h: 'Kontrollen mit SOLVE, CALC, Tabelle, Integral',
    list: [
      S`<b>CALC</b>: Ergebnisformel einmal mit X eintippen, dann für mehrere Zeiten auswerten, z. B. $u(t)$ bei $t = 0$, $\tau$, $5\tau$. Bei $t=0$ muss der Anfangswert kommen.`,
      S`<b>SOLVE</b>: Zeitpunkt für eine Schwelle, z. B. $20 = 24 - 18e^{-X/0{,}1034}$. Startwert in der Nähe vorgeben.`,
      S`<b>Tabelle</b>: $u(t)$ in Schritten von $\tau$ anzeigen lassen, um den Verlauf zu skizzieren.`,
      S`<b>Integral</b>: Fourier-Koeffizienten prüfen, z. B. $b_1 = \frac2T\int_0^{T}u\sin(\omega t)dt$ stückweise; Winkel dazu im Bogenmaß.`,
    ],
  },
  {
    h: 'Typische Rechner-Fallen',
    list: [
      'Winkeleinheit: Zeiger in Grad, aber sin(ωt) mit ωt in Bogenmaß. Vor jeder Teilaufgabe kurz auf die Anzeige oben schauen.',
      'Minus vor dem Winkel mit der (−)-Taste, nicht mit der Subtraktion.',
      'Brüche mit komplexen Zählern/Nennern immer klammern: (A+B)÷(C+D).',
      'Präfixe: 4,7 kΩ · 22 µF als 4.7E3 × 22E−6 eintippen (Taste ×10ˣ), nicht ausschreiben.',
    ],
  },
];

export const CASIO_NOTE = 'Menünamen unterscheiden sich je nach Modell (fx-991DE CW, fx-991DE X, fx-87DE CW). Die Abläufe hier sind allgemein beschrieben: Probier sie einmal vor der Klausur am eigenen Gerät aus.';

// numerische Beispiele für die Casio-Abschnitte (aus Code)
export const CASIO_EX = (() => {
  const bl = (2 * PI) / 6; // l = λ/6
  return { bl, tan: Math.tan(bl), deg: (bl * 180) / PI, tex: tn(Math.tan(bl)) };
})();
