export default {
  titel: { de: 'Kuchenvitrine: Durchgänge zählen', en: 'Cake display: counting passes' }, thema: { de: 'Bubble Sort', en: 'Bubble sort' }, schwer: 2,
  text: {
    de: `<p>In der Vitrine soll der teuerste Kuchen links stehen. Die Aushilfe tauscht nur Nachbarn und hört auf, sobald ein ganzer Durchgang <b>ohne Tausch</b> war.</p>
<p>Schreiben Sie <code>static int[] sortiere(int[] preise)</code>. Das Array wird in-place <b>absteigend</b> sortiert. Das Ergebnis ist <code>{durchgaenge, tausche}</code>.</p>
<ul><li>Der letzte Durchgang ohne Tausch zählt mit. Ein schon sortiertes Array braucht also 1 Durchgang.</li><li>Gleiche Preise werden nicht getauscht.</li><li>Bei <code>null</code> und weniger als 2 Kuchen ist das Ergebnis <code>{0, 0}</code>.</li></ul>`,
    en: `<p>The most expensive cake should stand on the left of the display. The helper only swaps neighbours and stops as soon as a whole pass went <b>without a swap</b>.</p>
<p>Write <code>static int[] sortiere(int[] preise)</code>. The array is sorted in place in <b>descending</b> order. The result is <code>{passes, swaps}</code>.</p>
<ul><li>The last pass without a swap counts too. So an already sorted array takes 1 pass.</li><li>Equal prices are not swapped.</li><li>For <code>null</code> and fewer than 2 cakes the result is <code>{0, 0}</code>.</li></ul>` },
  verbote: [{ muster: '\\bArrays\\b', de: 'Kein java.util.Arrays.', en: 'No java.util.Arrays.' }],
  hinweise: [
    { de: 'Eine <code>boolean</code>-Variable merkt sich, ob im aktuellen Durchgang getauscht wurde.', en: 'A <code>boolean</code> variable remembers whether there was a swap in the current pass.' },
    { de: '„Mindestens ein Durchgang, dann prüfen“ ist genau <code>do … while (getauscht)</code>.', en: '“At least one pass, then check” is exactly <code>do … while (getauscht)</code>.' },
    { de: '<code>getauscht = false</code> gehört an den Anfang <b>jedes</b> Durchgangs. Die innere Grenze ist <code>length - 1</code>, weil <code>[j + 1]</code> gelesen wird.', en: '<code>getauscht = false</code> belongs at the start of <b>every</b> pass. The inner limit is <code>length - 1</code> because <code>[j + 1]</code> is read.' }],
  erkl: [
    { de: 'Der erste Durchgang läuft immer, geprüft wird danach.', en: 'The first pass always runs, the check comes afterwards.' },
    { de: 'In jedem Durchgang neu, sonst endet die Schleife nie.', en: 'Reset in every pass, otherwise the loop never ends.' },
    { de: 'Nach jedem Durchgang steht ein weiterer billigster Kuchen rechts richtig. Bei umgekehrter Reihenfolge ist die Grenze im letzten Durchgang 0, dann endet die Schleife von selbst.', en: 'After each pass one more cheapest cake is in place on the right. In reversed order the limit is 0 in the last pass, so the loop ends by itself.' },
    { de: 'Absteigend: tauschen, wenn links der kleinere Preis steht.', en: 'Descending: swap if the smaller price is on the left.' },
    { de: 'Tausch mit Hilfsvariable.', en: 'Swap with a helper variable.' },
    { de: 'Ein Durchgang ohne Tausch beweist: Alle Nachbarn stimmen, also ist alles sortiert.', en: 'A pass without a swap proves it: all neighbours are right, so everything is sorted.' }],
  komplex: { de: 'Bestenfalls ein Durchgang (n - 1 Vergleiche), schlimmstenfalls n · (n - 1) / 2 Vergleiche.', en: 'At best one pass (n - 1 comparisons), at worst n · (n - 1) / 2 comparisons.' },
  fallen: [
    { de: 'Mit <code>&lt;=</code> statt <code>&lt;</code> tauschen gleiche Preise endlos hin und her: Das Programm hält nie an.', en: 'With <code>&lt;=</code> instead of <code>&lt;</code> equal prices keep swapping forever: the program never stops.' }]
};
