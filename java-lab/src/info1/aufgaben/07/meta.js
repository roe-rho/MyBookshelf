export default {
  titel: { de: 'Geheimrezept: Buchstaben verschieben', en: 'Secret recipe: shifting letters' }, thema: { de: 'char, Strings', en: 'char, strings' }, schwer: 2,
  text: {
    de: `<p>Omas Rezept soll geheim bleiben. Jeder Buchstabe rückt im Alphabet um <code>k</code> Plätze weiter. Nach Z geht es wieder bei A los.</p>
<p>Schreiben Sie <code>static String verschluessle(String text, int k)</code>:</p>
<ul><li><code>'A'</code> bis <code>'Z'</code> und <code>'a'</code> bis <code>'z'</code> werden verschoben, groß bleibt groß.</li><li>Alle anderen Zeichen bleiben, auch Umlaute.</li><li>Negatives <code>k</code> schiebt zurück und entschlüsselt damit. <code>k</code> darf jeder <code>int</code> sein.</li><li><code>null</code> ergibt <code>null</code>.</li></ul>`,
    en: `<p>Grandma’s recipe must stay secret. Every letter moves <code>k</code> places along the alphabet. After Z it starts again at A.</p>
<p>Write <code>static String verschluessle(String text, int k)</code>:</p>
<ul><li><code>'A'</code> to <code>'Z'</code> and <code>'a'</code> to <code>'z'</code> are shifted, upper case stays upper case.</li><li>All other characters stay, including umlauts.</li><li>Negative <code>k</code> shifts back and so decrypts. <code>k</code> may be any <code>int</code>.</li><li><code>null</code> gives <code>null</code>.</li></ul>` },
  hinweise: [
    { de: `Mit Buchstaben kann man rechnen. <code>c - 'A'</code> ist die Nummer des Buchstabens ab 0.`, en: `You can calculate with letters. <code>c - 'A'</code> is the number of the letter starting at 0.` },
    { de: `Nummer plus k, dann <code>% 26</code>, dann <code>'A'</code> wieder dazu. Das Ergebnis ist ein <code>int</code> und braucht den Cast <code>(char)</code>.`, en: `Number plus k, then <code>% 26</code>, then add <code>'A'</code> again. The result is an <code>int</code> and needs the cast <code>(char)</code>.` },
    { de: 'Der Rest einer negativen Zahl ist negativ. Einmal vorab <code>k = (k % 26 + 26) % 26</code>, und k liegt sicher zwischen 0 und 25.', en: 'The remainder of a negative number is negative. Do <code>k = (k % 26 + 26) % 26</code> once, and k is safely between 0 and 25.' }],
  erkl: [
    { de: 'Bringt jedes k in den Bereich 0 bis 25.', en: 'Brings every k into the range 0 to 25.' },
    { de: 'Bereichsprüfung: <code>char</code> lässt sich wie eine Zahl vergleichen.', en: 'Range check: <code>char</code> can be compared like a number.' },
    { de: '<code>String + char</code> hängt das Zeichen an.', en: '<code>String + char</code> appends the character.' },
    { de: '<code>char - char</code> ergibt <code>int</code>: A ist 0, Z ist 25.', en: '<code>char - char</code> gives an <code>int</code>: A is 0, Z is 25.' },
    { de: 'Modulo sorgt für den Sprung von Z nach A.', en: 'Modulo takes care of the jump from Z to A.' },
    { de: 'Zurück zum Zeichen. Ohne Cast meldet der Compiler einen Fehler.', en: 'Back to a character. Without the cast the compiler reports an error.' }],
  komplex: { de: 'Ein Durchlauf durch den Text.', en: 'One pass through the text.' },
  fallen: [
    { de: '<code>geheim + erster + nummer</code> ohne Klammern und Cast hängt eine Zahl als Text an.', en: '<code>geheim + erster + nummer</code> without parentheses and cast appends a number as text.' }]
};
