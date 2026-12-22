export default {
  titel: { de: 'Tortenwaage: Auswahlen zählen', en: 'Cake scale: counting selections' }, thema: { de: 'Rekursion, Backtracking', en: 'Recursion, backtracking' }, schwer: 3,
  text: {
    de: `<p>Auf der Theke liegen Zutaten mit den Gewichten <code>g</code>. Auf wie viele Arten lässt sich eine Auswahl treffen, die zusammen genau <code>ziel</code> wiegt? Jede Zutat wird höchstens einmal benutzt.</p>
<p>Schreiben Sie <code>static int anzahl(int[] g, int ziel)</code>. Beispiel: <code>{2,3,5,7}</code> und Ziel 10 ergibt 2, nämlich 3 + 7 und 2 + 3 + 5.</p>
<ul><li>Rein <b>rekursiv</b>: keine Schleife, keine Hilfsarrays, <code>g</code> bleibt unverändert.</li><li>Gleiche Gewichte an verschiedenen Positionen zählen als verschiedene Zutaten.</li><li>Gewichte dürfen 0 oder negativ sein (die Dose wird abgezogen).</li><li>Die leere Auswahl wiegt 0 und zählt mit. <code>null</code> ergibt 0.</li></ul>`,
    en: `<p>Ingredients with the weights <code>g</code> lie on the counter. In how many ways can you pick a selection that weighs exactly <code>ziel</code>? Each ingredient is used at most once.</p>
<p>Write <code>static int anzahl(int[] g, int ziel)</code>. Example: <code>{2,3,5,7}</code> with target 10 gives 2, namely 3 + 7 and 2 + 3 + 5.</p>
<ul><li>Purely <b>recursive</b>: no loop, no helper arrays, <code>g</code> stays unchanged.</li><li>Equal weights at different positions count as different ingredients.</li><li>Weights may be 0 or negative (the tin is subtracted).</li><li>The empty selection weighs 0 and counts. <code>null</code> gives 0.</li></ul>` },
  verbote: [{ muster: '\\b(for|while|do)\\b|\\.stream\\b', in: ['anzahl', 'zaehle'], de: 'Keine Schleifen und keine Streams.', en: 'No loops and no streams.' }],
  hinweise: [
    { de: 'Schauen Sie nur auf <b>eine</b> Zutat: Entweder sie kommt in die Schüssel oder nicht. Der Rest ist dieselbe Aufgabe, nur kleiner.', en: 'Look at just <b>one</b> ingredient: either it goes in the bowl or not. The rest is the same task, only smaller.' },
    { de: 'Hilfsmethode <code>zaehle(g, i, rest)</code>: Zutat i weglassen oder nehmen (<code>rest - g[i]</code>), beide Ergebnisse addieren.', en: 'Helper <code>zaehle(g, i, rest)</code>: skip ingredient i or take it (<code>rest - g[i]</code>), then add both results.' },
    { de: 'Erst prüfen, wenn alle Zutaten entschieden sind (<code>i == g.length</code>). Wer schon bei <code>rest == 0</code> aufhört, übersieht Nullen und negative Gewichte.', en: 'Only check once every ingredient is decided (<code>i == g.length</code>). Stopping early at <code>rest == 0</code> misses zeros and negative weights.' }],
  erkl: [
    { de: 'Die öffentliche Methode startet nur: ab Zutat 0, noch das ganze Ziel übrig.', en: 'The public method only starts things: from ingredient 0 with the whole target left.' },
    { de: '<code>rest</code> ist <code>long</code>. Mit <code>int</code> würde <code>MAX_VALUE + 1</code> scheinbar <code>MIN_VALUE</code> treffen.', en: '<code>rest</code> is a <code>long</code>. With <code>int</code>, <code>MAX_VALUE + 1</code> would seem to hit <code>MIN_VALUE</code>.' },
    { de: 'Basisfall: Über jede Zutat wurde entschieden. Damit endet die Rekursion immer.', en: 'Base case: every ingredient has been decided. This guarantees termination.' },
    { de: 'Genau getroffen zählt als eine Auswahl.', en: 'An exact hit counts as one selection.' },
    { de: 'Ast „ohne“: Zutat i bleibt liegen.', en: 'Branch “without”: ingredient i stays on the counter.' },
    { de: 'Ast „mit“: Das Restgewicht sinkt. Weil <code>rest</code> eine Kopie ist, muss nichts zurückgenommen werden.', en: 'Branch “with”: the remaining weight drops. Because <code>rest</code> is a copy nothing has to be undone.' },
    { de: 'Die beiden Äste überschneiden sich nicht, also darf man addieren.', en: 'The two branches do not overlap, so adding is correct.' }],
  komplex: { de: 'Zeit O(2ⁿ), denn jede Zutat verdoppelt die Fälle. Speicher O(n) für den Aufrufstapel.', en: 'Time O(2ⁿ), since every ingredient doubles the cases. Memory O(n) for the call stack.' },
  fallen: [{ de: 'Abkürzung <code>if (rest &lt; 0) return 0;</code> ist nur erlaubt, wenn alle Gewichte positiv sind.', en: 'The shortcut <code>if (rest &lt; 0) return 0;</code> is only allowed if all weights are positive.' }]
};
