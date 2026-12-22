export default {
  titel: { de: 'Backprotokoll auswerten', en: 'Evaluating the baking log' }, thema: { de: 'Alles aus Info 1', en: 'Everything from Info 1' }, schwer: 3,
  text: {
    de: `<p>Der Ofen schreibt ein Protokoll, zum Beispiel <code>"180;x;175;200;;1750"</code>. Manche Einträge sind unbrauchbar.</p>
<p>Schreiben Sie drei Methoden, die aufeinander aufbauen:</p>
<ul><li><code>static boolean istZahl(String s)</code>: <code>true</code>, wenn s aus 1 bis 3 Ziffern besteht. <code>null</code> ist keine Zahl.</li><li><code>static int[] lies(String protokoll)</code>: alle gültigen Zahlen in der Reihenfolge des Protokolls. Das Array ist <b>genau</b> so lang wie die Anzahl der gültigen Einträge. <code>null</code> ergibt ein leeres Array.</li><li><code>static double median(String protokoll)</code>: Der mittlere der sortierten gültigen Werte. Bei gerader Anzahl der Mittelwert der beiden mittleren, ohne gültigen Wert 0.0.</li></ul><p>Keine Klassen aus <code>java.util</code>.</p>`,
    en: `<p>The oven writes a log, for example <code>"180;x;175;200;;1750"</code>. Some entries are useless.</p>
<p>Write three methods that build on each other:</p>
<ul><li><code>static boolean istZahl(String s)</code>: <code>true</code> if s consists of 1 to 3 digits. <code>null</code> is not a number.</li><li><code>static int[] lies(String protokoll)</code>: all valid numbers in the order of the log. The array is <b>exactly</b> as long as the number of valid entries. <code>null</code> gives an empty array.</li><li><code>static double median(String protokoll)</code>: the middle one of the sorted valid values. With an even count the average of the two middle ones, without a valid value 0.0.</li></ul><p>No classes from <code>java.util</code>.</p>` },
  verbote: [{ muster: '\\bjava\\.util\\b|\\bArrays\\b|\\bmatches\\b', de: 'Keine Klassen aus java.util, kein matches.', en: 'No classes from java.util, no matches.' }],
  hinweise: [
    { de: 'Von unten nach oben: Wenn <code>istZahl</code> sicher ist, kann <code>lies</code> bedenkenlos <code>parseInt</code> aufrufen.', en: 'Bottom up: once <code>istZahl</code> is safe, <code>lies</code> can call <code>parseInt</code> without worries.' },
    { de: 'Die Länge eines Arrays steht beim <code>new</code> fest. Laufen Sie deshalb zweimal über die Einträge: erst zählen, dann füllen.', en: 'The length of an array is fixed at <code>new</code>. So go over the entries twice: count first, then fill.' },
    { de: 'Median bei n sortierten Werten: ungerade <code>a[n / 2]</code>, gerade <code>(a[n / 2 - 1] + a[n / 2]) / 2.0</code>. Mit <code>/ 2</code> gehen die Nachkommastellen verloren.', en: 'Median of n sorted values: odd <code>a[n / 2]</code>, even <code>(a[n / 2 - 1] + a[n / 2]) / 2.0</code>. With <code>/ 2</code> the decimals are lost.' }],
  erkl: [
    { de: 'Erst <code>null</code>, dann die Länge. Höchstens 3 Ziffern passen immer in <code>int</code>.', en: 'First <code>null</code>, then the length. At most 3 digits always fit into <code>int</code>.' },
    { de: 'Erster Durchlauf: nur zählen.', en: 'First pass: only count.' },
    { de: 'Jetzt steht die richtige Größe fest.', en: 'Now the right size is known.' },
    { de: '<code>platz</code> läuft getrennt von <code>i</code>, weil ungültige Einträge keinen Platz bekommen.', en: '<code>platz</code> runs separately from <code>i</code> because invalid entries get no place.' },
    { de: 'Sonst greift <code>a[n / 2]</code> auf ein leeres Array zu.', en: 'Otherwise <code>a[n / 2]</code> accesses an empty array.' },
    { de: 'Bubble Sort auf dem eigenen Array aus <code>lies</code>.', en: 'Bubble sort on our own array from <code>lies</code>.' },
    { de: 'Ungerade Anzahl: Es gibt genau eine Mitte. <code>int</code> wird automatisch zu <code>double</code>.', en: 'Odd count: there is exactly one middle. <code>int</code> becomes <code>double</code> automatically.' },
    { de: 'Durch <code>2.0</code> teilen, damit 177.5 nicht zu 177 wird.', en: 'Divide by <code>2.0</code> so that 177.5 does not become 177.' }],
  komplex: { de: 'Zwei Durchläufe zum Lesen, höchstens n · (n - 1) / 2 Vergleiche zum Sortieren.', en: 'Two passes for reading, at most n · (n - 1) / 2 comparisons for sorting.' },
  fallen: [
    { de: 'Ein Array mit <code>teile.length</code> Plätzen anlegen: Die übrigen Nullen verfälschen den Median.', en: 'Creating an array with <code>teile.length</code> places: the leftover zeros distort the median.' }]
};
