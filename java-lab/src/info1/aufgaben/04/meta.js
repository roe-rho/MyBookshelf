export default {
  titel: { de: 'Orchideen gleicher Höhe', en: 'Orchids of equal height' }, thema: { de: 'Binäre Suche', en: 'Binary search' }, schwer: 3,
  text: {
    de: `<p>Im Gewächshaus stehen Orchideen aufsteigend nach Höhe sortiert. Oft sind mehrere gleich hoch. Gesucht ist der ganze Block einer Höhe.</p>
<p>Schreiben Sie <code>static int[] bereich(int[] hoehen, int h)</code>. Das Ergebnis ist <code>{erster, letzter}</code>, also der erste und der letzte Index mit dem Wert <code>h</code>. Kommt <code>h</code> nicht vor, ist es <code>{-1, -1}</code>, ebenso bei <code>null</code> und leerem Array.</p>
<p><b>Laufzeit O(log n)</b>, auch wenn alle Pflanzen gleich hoch sind. Einen Treffer suchen und dann nach links und rechts laufen reicht also nicht.</p>`,
    en: `<p>In the greenhouse, orchids stand sorted by height in ascending order. Often several have the same height. We want the whole block of one height.</p>
<p>Write <code>static int[] bereich(int[] hoehen, int h)</code>. It returns <code>{first, last}</code>, the first and last index holding <code>h</code>. If <code>h</code> does not occur the result is <code>{-1, -1}</code>, also for <code>null</code> and an empty array.</p>
<p><b>Running time O(log n)</b>, even if all plants are equally tall. Finding one hit and then walking left and right is therefore not enough.</p>` },
  verbote: [{ muster: '\\bArrays\\b|binarySearch', de: 'Kein java.util.Arrays.', en: 'No java.util.Arrays.' }],
  hinweise: [
    { de: 'Suchen Sie keine Pflanze, sondern eine <b>Grenze</b>: Ab welcher Stelle sind alle Pflanzen mindestens h hoch?', en: 'Do not search for a plant, search for a <b>boundary</b>: from which position on are all plants at least h tall?' },
    { de: 'Eine Methode reicht für beide Seiten. Erster Index: kleinster mit <code>a[i] &gt;= h</code>. Letzter Index: kleinster mit <code>a[i] &gt; h</code>, minus 1.', en: 'One method serves both sides. First index: smallest with <code>a[i] &gt;= h</code>. Last index: smallest with <code>a[i] &gt; h</code>, minus 1.' },
    { de: 'Halboffenes Intervall: <code>rechts = a.length</code>, <code>while (links &lt; rechts)</code>, bei Treffer <code>rechts = mitte</code>. Nicht nach <code>h + 1</code> suchen, das läuft bei <code>MAX_VALUE</code> über.', en: 'Half-open interval: <code>rechts = a.length</code>, <code>while (links &lt; rechts)</code>, on a match <code>rechts = mitte</code>. Do not search for <code>h + 1</code>, it overflows for <code>MAX_VALUE</code>.' }],
  erkl: [
    { de: 'Erste Stelle mit Höhe mindestens h.', en: 'First position with height at least h.' },
    { de: 'Zwei Gründe für „nicht gefunden“: Grenze liegt hinter dem Array, oder dort steht etwas Größeres. Die Reihenfolge schützt vor einem Zugriff außerhalb.', en: 'Two reasons for “not found”: the boundary is behind the array, or something larger stands there. The order protects against an out-of-bounds access.' },
    { de: 'Erste Stelle, die echt größer ist. Eins davor steht das letzte h.', en: 'First position that is strictly greater. The last h stands just before it.' },
    { de: '<code>rechts</code> zeigt <b>hinter</b> den Suchraum. So ist „keiner passt“ als Ergebnis <code>a.length</code> darstellbar.', en: '<code>rechts</code> points <b>behind</b> the search space. This way “none matches” can be returned as <code>a.length</code>.' },
    { de: 'Invariante: Alles links von <code>links</code> passt nicht, alles ab <code>rechts</code> passt.', en: 'Invariant: everything left of <code>links</code> does not match, everything from <code>rechts</code> on matches.' },
    { de: 'Wie <code>(links + rechts) / 2</code>, aber ohne Überlauf bei riesigen Indizes.', en: 'Like <code>(links + rechts) / 2</code>, but without overflow for huge indexes.' },
    { de: 'Ein Treffer ist nur ein Kandidat. Weiter links könnte noch einer stehen, daher nicht zurückkehren.', en: 'A match is only a candidate. There may be another one further left, so do not return.' },
    { de: '<code>+ 1</code> ist nötig, sonst bleibt die Schleife bei zwei Elementen hängen.', en: '<code>+ 1</code> is required, otherwise the loop gets stuck with two elements.' }],
  komplex: { de: 'Zeit O(log n): zwei Suchen mit je höchstens ⌊log₂ n⌋ + 1 Vergleichen. Speicher O(1).', en: 'Time O(log n): two searches with at most ⌊log₂ n⌋ + 1 comparisons each. Memory O(1).' },
  fallen: [{ de: 'Der Klassiker aus der Vorlesung (<code>links &lt;= rechts</code>, sofort zurück) findet irgendeinen Treffer, nicht den ersten.', en: 'The classic from the lecture (<code>links &lt;= rechts</code>, return at once) finds some hit, not the first one.' }]
};
