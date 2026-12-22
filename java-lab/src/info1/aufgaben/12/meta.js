export default {
  titel: { de: 'Backblech: die vollste Reihe', en: 'Baking tray: the fullest row' }, thema: { de: '2D-Arrays', en: '2D arrays' }, schwer: 3,
  text: {
    de: `<p>Ein Blech besteht aus Reihen mit Keksen. <code>blech[z][s]</code> ist das Gewicht in Gramm, 0 heißt leerer Platz. Die Reihen dürfen <b>verschieden lang</b> sein.</p>
<p>Schreiben Sie <code>static int[] vollsteReihe(int[][] blech)</code>. Das Ergebnis ist <code>{reihe, kekse, gramm}</code> für die Reihe mit den <b>meisten Keksen</b>.</p>
<ul><li>Haben zwei Reihen gleich viele Kekse, gewinnt die schwerere. Sind sie auch gleich schwer, gewinnt die obere.</li><li>Eine Reihe kann <code>null</code> sein, dann wird sie übersprungen.</li><li>Gibt es keinen einzigen Keks oder ist <code>blech</code> <code>null</code>, ist das Ergebnis <code>{-1, 0, 0}</code>.</li></ul>`,
    en: `<p>A tray consists of rows of cookies. <code>blech[z][s]</code> is the weight in grams, 0 means an empty place. The rows may have <b>different lengths</b>.</p>
<p>Write <code>static int[] vollsteReihe(int[][] blech)</code>. The result is <code>{row, cookies, grams}</code> for the row with the <b>most cookies</b>.</p>
<ul><li>If two rows have the same number of cookies, the heavier one wins. If they also weigh the same, the upper one wins.</li><li>A row can be <code>null</code>, then it is skipped.</li><li>If there is no cookie at all or <code>blech</code> is <code>null</code>, the result is <code>{-1, 0, 0}</code>.</li></ul>` },
  hinweise: [
    { de: 'Rechnen Sie für jede Reihe zwei Zahlen aus: Anzahl und Gewicht. Erst danach vergleichen.', en: 'Calculate two numbers for each row: count and weight. Compare only afterwards.' },
    { de: 'Die innere Schleife läuft bis <code>blech[z].length</code>, nicht bis <code>blech.length</code>. Zähler in der äußeren Schleife zurücksetzen.', en: 'The inner loop runs up to <code>blech[z].length</code>, not <code>blech.length</code>. Reset the counters in the outer loop.' },
    { de: 'Besser heißt: <code>kekse &gt; best[1] || kekse == best[1] &amp;&amp; gramm &gt; best[2]</code>. Mit dem Start <code>{-1, 0, 0}</code> gewinnt eine leere Reihe nie.', en: 'Better means: <code>kekse &gt; best[1] || kekse == best[1] &amp;&amp; gramm &gt; best[2]</code>. Starting with <code>{-1, 0, 0}</code> an empty row never wins.' }],
  erkl: [
    { de: 'Startwert ist schon das Ergebnis für „kein Keks“.', en: 'The start value is already the result for “no cookie”.' },
    { de: 'Eine Zeile ist selbst ein Objekt und kann deshalb <code>null</code> sein.', en: 'A row is itself an object and can therefore be <code>null</code>.' },
    { de: 'In der äußeren Schleife deklariert: Jede Reihe zählt wieder ab 0.', en: 'Declared in the outer loop: each row counts from 0 again.' },
    { de: 'Jede Reihe hat ihre eigene Länge.', en: 'Each row has its own length.' },
    { de: '<code>&amp;&amp;</code> bindet stärker als <code>||</code>. Bei völligem Gleichstand bleibt die obere Reihe.', en: '<code>&amp;&amp;</code> binds tighter than <code>||</code>. On a complete tie the upper row stays.' },
    { de: 'Neues Array mit den drei Werten.', en: 'A new array with the three values.' }],
  komplex: { de: 'Jeder Platz auf dem Blech wird genau einmal angesehen.', en: 'Each place on the tray is looked at exactly once.' },
  fallen: [
    { de: 'Zähler vor der äußeren Schleife deklarieren: Dann sammeln sich die Kekse aller Reihen an.', en: 'Declaring the counters before the outer loop: then the cookies of all rows pile up.' }]
};
