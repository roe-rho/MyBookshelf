export default {
  titel: { de: 'Die Waage versteht vier Sprachen', en: 'The scale speaks four languages' }, thema: { de: 'Methoden überladen', en: 'Overloading methods' }, schwer: 2,
  text: {
    de: `<p>Eine Küchenwaage addiert alles, was man auflegt. Dafür ist die Methode <code>lege</code> vierfach <b>überladen</b>:</p>
<ul><li><code>lege(int gramm)</code></li><li><code>lege(double kilogramm)</code>, auf ganze Gramm gerundet</li><li><code>lege(int gramm, int anzahl)</code> für mehrere gleiche Dinge</li><li><code>lege(String text)</code> für Texte wie <code>"250 g"</code> oder <code>"1.5 kg"</code>. Texte ohne genau zwei Teile, mit anderer Einheit oder <code>null</code> werden ignoriert. Stimmt die Einheit, ist auch die Zahl gültig, bei <code>g</code> ist sie ganz.</li></ul>
<p>Negative Gewichte und negative Anzahlen werden ignoriert. <code>getGramm()</code> liefert die Summe. Addiert wird nur an <b>einer</b> Stelle: Die anderen Varianten rufen <code>lege(int)</code> auf.</p>`,
    en: `<p>A kitchen scale adds up everything you put on it. For this the method <code>lege</code> is <b>overloaded</b> four times:</p>
<ul><li><code>lege(int gramm)</code></li><li><code>lege(double kilogramm)</code>, rounded to whole grams</li><li><code>lege(int gramm, int anzahl)</code> for several equal things</li><li><code>lege(String text)</code> for texts such as <code>"250 g"</code> or <code>"1.5 kg"</code>. Texts without exactly two parts, with another unit, or <code>null</code> are ignored. If the unit is right the number is valid too, and with <code>g</code> it is whole.</li></ul>
<p>Negative weights and negative counts are ignored. <code>getGramm()</code> returns the sum. Adding happens in <b>one</b> place only: the other variants call <code>lege(int)</code>.</p>` },
  hinweise: [
    { de: 'Der Compiler wählt die Variante nach Anzahl und Typ der Parameter: <code>lege(2)</code> sind 2 Gramm, <code>lege(2.0)</code> sind 2 Kilogramm.', en: 'The compiler picks the variant by number and type of the parameters: <code>lege(2)</code> is 2 grams, <code>lege(2.0)</code> is 2 kilograms.' },
    { de: '<code>Math.round</code> liefert bei <code>double</code> einen <code>long</code>. Für den Aufruf von <code>lege(int)</code> brauchen Sie einen Cast.', en: '<code>Math.round</code> gives a <code>long</code> for a <code>double</code>. To call <code>lege(int)</code> you need a cast.' },
    { de: 'Beim Text: <code>split(" ")</code>, Länge prüfen, Einheit mit <code>equals</code> prüfen. Danach <code>lege(Integer.parseInt(…))</code> oder <code>lege(Double.parseDouble(…))</code>.', en: 'For the text: <code>split(" ")</code>, check the length, check the unit with <code>equals</code>. Then <code>lege(Integer.parseInt(…))</code> or <code>lege(Double.parseDouble(…))</code>.' }],
  erkl: [
    { de: 'Die einzige Stelle, an der sich die Summe ändert.', en: 'The only place where the sum changes.' },
    { de: '1.001 · 1000 ist im Rechner 1000.9999…, ein Cast allein würde daraus 1000 machen.', en: '1.001 · 1000 is 1000.9999… on a computer, a cast alone would make it 1000.' },
    { de: 'Minus mal minus ergibt plus. Deshalb beide Werte einzeln prüfen.', en: 'Minus times minus is plus. So check both values separately.' },
    { de: 'Erst die Länge prüfen, dann auf <code>teile[1]</code> zugreifen.', en: 'Check the length first, then access <code>teile[1]</code>.' },
    { de: '<code>parseInt</code> liefert <code>int</code>, also läuft die Gramm-Variante.', en: '<code>parseInt</code> returns <code>int</code>, so the gram variant runs.' },
    { de: '<code>parseDouble</code> liefert <code>double</code>, also läuft die Kilogramm-Variante. Das gilt auch für <code>"2"</code>.', en: '<code>parseDouble</code> returns <code>double</code>, so the kilogram variant runs. This also holds for <code>"2"</code>.' }],
  komplex: { de: 'Keine Schleife. Jede Variante endet bei <code>lege(int)</code>.', en: 'No loop. Every variant ends at <code>lege(int)</code>.' },
  fallen: [
    { de: 'Zwei Methoden, die sich nur im Rückgabetyp unterscheiden, sind keine Überladung, sondern ein Compilerfehler.', en: 'Two methods that differ only in the return type are not overloading but a compile error.' }]
};
