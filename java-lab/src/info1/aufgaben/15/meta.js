export default {
  titel: { de: 'Zwei Tüten für die Waage', en: 'Two bags for the scale' }, thema: { de: 'Verschachtelte Schleifen, Suchen', en: 'Nested loops, searching' }, schwer: 2,
  text: {
    de: `<p>Auf der Theke stehen Tüten mit Orchideenerde. Gesucht sind <b>zwei verschiedene</b> Tüten, die zusammen möglichst nah an <code>ziel</code> Gramm kommen, ohne darüber zu liegen.</p>
<p>Schreiben Sie <code>static int[] paar(int[] gramm, int ziel)</code>. Das Ergebnis ist <code>{i, j}</code> mit <code>i &lt; j</code>.</p>
<ul><li>Passt ein Paar genau, wird sofort aufgehört: Es zählt das erste genaue Paar (kleinstes i, dann kleinstes j).</li><li>Sonst zählt das schwerste Paar, das nicht über dem Ziel liegt. Bei gleichem Gewicht das zuerst gefundene.</li><li>Gibt es kein solches Paar oder ist das Array <code>null</code>, ist das Ergebnis <code>{-1, -1}</code>.</li><li>Alle Gewichte sind größer als 0 und höchstens 100000.</li></ul>`,
    en: `<p>Bags of orchid soil stand on the counter. We want <b>two different</b> bags that together come as close as possible to <code>ziel</code> grams without going over.</p>
<p>Write <code>static int[] paar(int[] gramm, int ziel)</code>. The result is <code>{i, j}</code> with <code>i &lt; j</code>.</p>
<ul><li>If a pair fits exactly, stop at once: the first exact pair counts (smallest i, then smallest j).</li><li>Otherwise the heaviest pair that does not exceed the target counts. With equal weight, the one found first.</li><li>If there is no such pair or the array is <code>null</code>, the result is <code>{-1, -1}</code>.</li><li>All weights are greater than 0 and at most 100000.</li></ul>` },
  hinweise: [
    { de: 'Wie kommt man an jedes Paar genau einmal? Die zweite Tüte steht immer rechts von der ersten.', en: 'How do you get every pair exactly once? The second bag always stands to the right of the first.' },
    { de: 'Zwei Schleifen: i ab 0, j ab <code>i + 1</code>. Dazu die Suche nach dem größten passenden Gewicht.', en: 'Two loops: i from 0, j from <code>i + 1</code>. Plus the search for the largest fitting weight.' },
    { de: '<code>return</code> beendet beide Schleifen auf einmal, <code>break</code> nur die innere. Starten Sie das beste Gewicht mit 0.', en: '<code>return</code> ends both loops at once, <code>break</code> only the inner one. Start the best weight at 0.' }],
  erkl: [
    { de: 'Alle Gewichte sind größer als 0, also ist jedes Paar schwerer als 0.', en: 'All weights are greater than 0, so every pair is heavier than 0.' },
    { de: 'Start bei <code>i + 1</code>: keine Tüte mit sich selbst, kein Paar doppelt.', en: 'Starts at <code>i + 1</code>: no bag with itself, no pair twice.' },
    { de: 'Besser geht es nicht. <code>return</code> verlässt sofort beide Schleifen.', en: 'It cannot get better. <code>return</code> leaves both loops at once.' },
    { de: 'Echt größer: Bei gleichem Gewicht bleibt das erste Paar.', en: 'Strictly greater: with equal weight the first pair stays.' },
    { de: 'Wurde nie etwas gefunden, steht hier noch <code>{-1, -1}</code>.', en: 'If nothing was ever found, this is still <code>{-1, -1}</code>.' }],
  komplex: { de: 'Bei n Tüten höchstens n · (n - 1) / 2 Paare, wie beim Bubble Sort.', en: 'With n bags at most n · (n - 1) / 2 pairs, as in bubble sort.' },
  fallen: [
    { de: 'j bei 0 starten: Für <code>{5, 3, 6}</code> und Ziel 10 wird dann die 5 mit sich selbst gewogen.', en: 'Starting j at 0: for <code>{5, 3, 6}</code> and target 10 the 5 is then weighed with itself.' }]
};
