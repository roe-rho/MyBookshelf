export default {
  titel: { de: 'Die passende Backform', en: 'The best-fitting tin' }, thema: { de: 'Binäre Suche', en: 'Binary search' }, schwer: 3,
  text: {
    de: `<p>Backformen sind nach Durchmesser aufsteigend sortiert, jede Größe kommt nur einmal vor. Eine Größe wie im Rezept gibt es selten, dann nimmt man die <b>nächstliegende</b>.</p>
<p>Schreiben Sie <code>static int passende(int[] formen, int wunsch)</code>. Das Ergebnis ist der <b>Index</b> der Form mit dem kleinsten Unterschied zum Wunsch.</p>
<ul><li>Sind zwei gleich weit entfernt, wird die kleinere genommen.</li><li><code>null</code> und leeres Array ergeben -1.</li><li>Verwenden Sie die <b>binäre Suche</b>. Alle Formen der Reihe nach anzusehen ist zu langsam.</li></ul>`,
    en: `<p>Baking tins are sorted by diameter in ascending order, each size occurs only once. The size in the recipe rarely exists, so you take the <b>nearest</b> one.</p>
<p>Write <code>static int passende(int[] formen, int wunsch)</code>. The result is the <b>index</b> of the tin with the smallest difference to the wish.</p>
<ul><li>If two are equally far away, take the smaller one.</li><li><code>null</code> and an empty array give -1.</li><li>Use <b>binary search</b>. Looking at all tins one by one is too slow.</li></ul>` },
  verbote: [{ muster: '\\bArrays\\b', de: 'Kein java.util.Arrays.', en: 'No java.util.Arrays.' }],
  hinweise: [
    { de: 'Lassen Sie die normale binäre Suche laufen, auch wenn der Wert fehlt. Wo stehen <code>links</code> und <code>rechts</code> danach?', en: 'Let the normal binary search run even if the value is missing. Where are <code>links</code> and <code>rechts</code> afterwards?' },
    { de: 'Sie haben sich überkreuzt: <code>rechts</code> steht auf der nächstkleineren, <code>links</code> auf der nächstgrößeren Form. Nur diese zwei kommen infrage.', en: 'They have crossed: <code>rechts</code> is on the next smaller tin, <code>links</code> on the next larger one. Only these two are candidates.' },
    { de: 'Ist der Wunsch kleiner als alle, ist <code>rechts</code> = -1. Ist er größer als alle, ist <code>links</code> = length. Beides vor dem Vergleich abfangen.', en: 'If the wish is smaller than all, <code>rechts</code> is -1. If it is larger than all, <code>links</code> is length. Handle both before comparing.' }],
  erkl: [
    { de: 'Die binäre Suche aus der Vorlesung, unverändert.', en: 'The binary search from the lecture, unchanged.' },
    { de: 'Genauer Treffer: Unterschied 0, besser geht es nicht.', en: 'Exact hit: difference 0, it cannot get better.' },
    { de: 'Der Wunsch ist kleiner als alle Formen.', en: 'The wish is smaller than all tins.' },
    { de: 'Der Wunsch ist größer als alle Formen.', en: 'The wish is larger than all tins.' },
    { de: 'Nach dem Überkreuzen gilt: <code>formen[rechts] &lt; wunsch &lt; formen[links]</code>. Beide Unterschiede sind positiv.', en: 'After crossing: <code>formen[rechts] &lt; wunsch &lt; formen[links]</code>. Both differences are positive.' },
    { de: '<code>&lt;=</code> nimmt bei Gleichstand die kleinere Form.', en: '<code>&lt;=</code> takes the smaller tin on a tie.' }],
  komplex: { de: 'Höchstens ⌊log₂ n⌋ + 1 Schritte. Bei einer Million Formen sind das 20.', en: 'At most ⌊log₂ n⌋ + 1 steps. For a million tins that is 20.' },
  fallen: [
    { de: 'Einfach <code>links</code> zurückgeben: Das ist immer die größere Form, und bei großen Wünschen liegt der Index hinter dem Array.', en: 'Simply returning <code>links</code>: that is always the larger tin, and for large wishes the index lies behind the array.' }]
};
