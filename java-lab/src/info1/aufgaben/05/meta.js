export default {
  titel: { de: 'Sauerteig: Schrumpfen bis zur Ziffer', en: 'Sourdough: shrinking to one digit' }, thema: { de: 'Rekursion, Quersumme', en: 'Recursion, digit sum' }, schwer: 3,
  text: {
    de: `<p>Ein Ansatz trägt eine Nummer. Jeden Tag wird sie durch ihre Quersumme ersetzt, bis nur noch <b>eine Ziffer</b> übrig ist: 9875 → 29 → 11 → 2, das sind 3 Tage.</p>
<p>Schreiben Sie zwei <b>rekursive</b> Methoden:</p>
<ul><li><code>static int quersumme(int n)</code>: Quersumme von n.</li><li><code>static int tage(int n)</code>: Anzahl der Tage, bis eine einzelne Ziffer übrig ist.</li><li>Negative Zahlen ergeben bei beiden 0.</li></ul><p>Schleifen sind verboten.</p>`,
    en: `<p>A sourdough starter carries a number. Every day it is replaced by its digit sum until only <b>one digit</b> is left: 9875 → 29 → 11 → 2, that is 3 days.</p>
<p>Write two <b>recursive</b> methods:</p>
<ul><li><code>static int quersumme(int n)</code>: digit sum of n.</li><li><code>static int tage(int n)</code>: number of days until a single digit is left.</li><li>Negative numbers give 0 for both.</li></ul><p>Loops are forbidden.</p>` },
  verbote: [{ muster: '\\b(for|while|do)\\b', de: 'Keine Schleifen, nur Rekursion.', en: 'No loops, recursion only.' }],
  hinweise: [
    { de: 'Fragen Sie bei jeder Methode: Welche Eingabe ist sofort fertig? Das ist der Basisfall.', en: 'For each method ask: which input is done at once? That is the base case.' },
    { de: '<code>quersumme</code>: letzte Ziffer plus Quersumme des Rests. <code>tage</code>: ein Tag plus die Tage der Quersumme.', en: '<code>quersumme</code>: last digit plus the digit sum of the rest. <code>tage</code>: one day plus the days of the digit sum.' },
    { de: 'Basisfall von <code>tage</code> ist <code>n &lt; 10</code>, nicht <code>n == 0</code>. Der deckt auch die negativen Zahlen ab.', en: 'The base case of <code>tage</code> is <code>n &lt; 10</code>, not <code>n == 0</code>. It also covers the negative numbers.' }],
  erkl: [
    { de: 'Basisfall. <code>&lt;=</code> fängt auch negative Zahlen ab.', en: 'Base case. <code>&lt;=</code> also catches negative numbers.' },
    { de: 'Eine Ziffer abschneiden, der Rest ist dieselbe Aufgabe mit einer kürzeren Zahl.', en: 'Cut off one digit, the rest is the same task with a shorter number.' },
    { de: 'Eine Ziffer oder negativ: kein Tag nötig.', en: 'One digit or negative: no day needed.' },
    { de: 'Ein Tag vergeht: Die Quersumme ist ab 10 immer kleiner als n. So wird der Basisfall sicher erreicht.', en: 'One day passes: from 10 on the digit sum is always smaller than n. So the base case is surely reached.' },
    { de: 'Dieser Tag zählt 1, den Rest zählt der nächste Aufruf.', en: 'This day counts 1, the next call counts the rest.' }],
  komplex: { de: 'quersumme: ein Aufruf pro Ziffer. tage: bei int höchstens 3 Tage.', en: 'quersumme: one call per digit. tage: at most 3 days for an int.' },
  fallen: [
    { de: '<code>return tage(quersumme(n));</code> ohne <code>1 +</code> liefert immer 0: Niemand zählt mit.', en: '<code>return tage(quersumme(n));</code> without <code>1 +</code> always gives 0: nobody is counting.' }]
};
