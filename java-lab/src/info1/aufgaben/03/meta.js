export default {
  titel: { de: 'Backwettbewerb: Notenspiegel', en: 'Baking contest: grade overview' }, thema: { de: 'Verzweigungen, Arrays', en: 'Branches, arrays' }, schwer: 2,
  text: {
    de: `<p>Beim Backwettbewerb bekommt jeder Kuchen 0 bis 100 Punkte. Die Jury braucht zwei Auswertungen in einer Methode.</p>
<p>Schreiben Sie <code>static int[] spiegel(int[] punkte)</code>. Das Ergebnis hat <b>6</b> Felder:</p>
<ul><li>Index 0 bis 4: Anzahl der Kuchen mit <i>sehr gut</i> (ab 91), <i>gut</i> (ab 75), <i>befriedigend</i> (ab 58), <i>ausreichend</i> (ab 50), <i>nicht ausreichend</i>.</li><li>Index 5: Index der <b>häufigsten</b> Note (0 bis 4). Bei gleicher Anzahl gewinnt die bessere Note. Ohne gültigen Kuchen steht hier -1.</li><li>Werte unter 0 oder über 100 sind Tippfehler und zählen nicht. <code>null</code> zählt wie ein leeres Array.</li></ul>`,
    en: `<p>In the baking contest every cake gets 0 to 100 points. The jury needs two results from one method.</p>
<p>Write <code>static int[] spiegel(int[] punkte)</code>. The result has <b>6</b> fields:</p>
<ul><li>Index 0 to 4: number of cakes graded <i>very good</i> (from 91), <i>good</i> (from 75), <i>satisfactory</i> (from 58), <i>sufficient</i> (from 50), <i>not sufficient</i>.</li><li>Index 5: index of the <b>most frequent</b> grade (0 to 4). On a tie the better grade wins. Without any valid cake it is -1.</li><li>Values below 0 or above 100 are typing errors and do not count. <code>null</code> counts like an empty array.</li></ul>` },
  hinweise: [
    { de: 'Zwei getrennte Schritte: erst zählen, dann im fertigen Zähler das Maximum suchen.', en: 'Two separate steps: count first, then search the finished counters for the maximum.' },
    { de: 'Eine <code>if / else if</code>-Kette von der höchsten Grenze abwärts. Tippfehler mit <code>continue</code> überspringen.', en: 'An <code>if / else if</code> chain from the highest limit downwards. Skip typing errors with <code>continue</code>.' },
    { de: 'Starten Sie die Maximumsuche mit <code>bester = -1</code> und <code>meiste = 0</code>. Mit echt größer (<code>&gt;</code>) bleibt bei Gleichstand die bessere Note stehen.', en: 'Start the maximum search with <code>bester = -1</code> and <code>meiste = 0</code>. With strictly greater (<code>&gt;</code>) the better grade stays on a tie.' }],
  erkl: [
    { de: 'Ein <code>int</code>-Array startet mit lauter Nullen, die Zähler sind also schon bereit.', en: 'An <code>int</code> array starts filled with zeros, so the counters are ready.' },
    { de: '<code>continue</code> springt sofort zum nächsten Kuchen.', en: '<code>continue</code> jumps straight to the next cake.' },
    { de: 'Von oben nach unten: Der erste passende Zweig gewinnt. Deshalb reicht jeweils die untere Grenze.', en: 'From top to bottom: the first matching branch wins. So the lower limit is enough each time.' },
    { de: 'Nur die fünf Notenfelder, nicht Index 5.', en: 'Only the five grade fields, not index 5.' },
    { de: 'Echt größer: Bei Gleichstand bleibt der kleinere Index, also die bessere Note.', en: 'Strictly greater: on a tie the smaller index stays, so the better grade.' }],
  komplex: { de: 'Ein Durchlauf durch die Punkte, dazu fünf Schritte. Ein Array mit 6 Feldern.', en: 'One pass through the points plus five steps. One array with 6 fields.' },
  fallen: [
    { de: '<code>&gt;= 50</code> vor <code>&gt;= 58</code>: Dann wird niemand mehr „befriedigend“.', en: '<code>&gt;= 50</code> before <code>&gt;= 58</code>: then nobody gets “satisfactory” any more.' }]
};
