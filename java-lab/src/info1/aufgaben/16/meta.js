export default {
  titel: { de: 'Rezepttresor mit drei Versuchen', en: 'Recipe safe with three attempts' }, thema: { de: 'Scanner, do-while', en: 'Scanner, do-while' }, schwer: 2,
  text: {
    de: `<p>Das Familienrezept liegt in einem Tresor. Der <code>Scanner</code> liefert die Eingaben, jede in einer eigenen Zeile.</p>
<p>Schreiben Sie <code>static int oeffne(Scanner scan, String code)</code>. Das Ergebnis ist die Nummer des Versuchs, bei dem der Code gestimmt hat (1 bis 3).</p>
<ul><li>Nach <b>3</b> falschen Versuchen ist Schluss, das Ergebnis ist -1. Danach darf keine weitere Zeile gelesen werden.</li><li>Leere Zeilen (nur Enter) zählen <b>nicht</b> als Versuch.</li><li>Groß- und Kleinschreibung ist wichtig.</li><li>Es gibt immer genug Eingaben. Verwenden Sie eine <code>do … while</code>-Schleife.</li></ul>`,
    en: `<p>The family recipe lies in a safe. The <code>Scanner</code> delivers the inputs, each on its own line.</p>
<p>Write <code>static int oeffne(Scanner scan, String code)</code>. The result is the number of the attempt in which the code was right (1 to 3).</p>
<ul><li>After <b>3</b> wrong attempts it is over, the result is -1. No further line may be read after that.</li><li>Empty lines (just Enter) do <b>not</b> count as an attempt.</li><li>Upper and lower case matter.</li><li>There is always enough input. Use a <code>do … while</code> loop.</li></ul>` },
  hinweise: [
    { de: 'Gelesen wird mindestens einmal. Genau dafür ist <code>do … while</code> da.', en: 'You read at least once. That is exactly what <code>do … while</code> is for.' },
    { de: 'Zählen Sie nur hoch, wenn die Zeile nicht leer ist: <code>eingabe.length() &gt; 0</code>.', en: 'Only count up if the line is not empty: <code>eingabe.length() &gt; 0</code>.' },
    { de: 'Strings mit <code>equals</code> vergleichen. Der Scanner erzeugt immer neue Strings, <code>==</code> ist deshalb nie wahr.', en: 'Compare strings with <code>equals</code>. The Scanner always creates new strings, so <code>==</code> is never true.' }],
  erkl: [
    { de: 'Zählt nur echte Versuche, nicht gelesene Zeilen.', en: 'Counts real attempts only, not lines read.' },
    { de: 'Wird mindestens einmal ausgeführt. <code>nextLine</code> liest auch Leerzeichen mit, <code>next</code> nicht.', en: 'Runs at least once. <code>nextLine</code> also reads spaces, <code>next</code> does not.' },
    { de: 'Leere Zeile: direkt zur Prüfung am Ende der Schleife.', en: 'Empty line: straight to the check at the end of the loop.' },
    { de: 'Inhalt vergleichen, nicht die Adresse.', en: 'Compare the content, not the address.' },
    { de: 'Die Bedingung steht am Ende, dahinter gehört ein Semikolon.', en: 'The condition is at the end, followed by a semicolon.' },
    { de: 'Hierher kommt das Programm nur nach drei falschen Versuchen.', en: 'The program only gets here after three wrong attempts.' }],
  komplex: { de: 'Ein Durchlauf pro gelesener Zeile.', en: 'One pass per line read.' },
  fallen: [
    { de: '<code>while (versuche &lt;= 3)</code> erlaubt einen vierten Versuch.', en: '<code>while (versuche &lt;= 3)</code> allows a fourth attempt.' }]
};
