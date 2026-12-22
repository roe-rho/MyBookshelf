export default {
  titel: { de: 'Tortenschilder nach Länge ordnen', en: 'Ordering cake signs by length' }, thema: { de: 'Sortieren, Strings, null', en: 'Sorting, strings, null' }, schwer: 3,
  text: {
    de: `<p>Für die Theke werden Schilder nach <b>Länge des Textes</b> geordnet, kurze zuerst. Manche Schilder fehlen noch, dort steht <code>null</code>.</p>
<p>Schreiben Sie <code>static void ordne(String[] schilder)</code>. Sortiert wird in-place mit Bubble Sort.</p>
<ul><li>Bei gleicher Länge bleibt die bisherige Reihenfolge.</li><li>Alle <code>null</code> wandern ans Ende. Ein leerer Text <code>""</code> ist ein Schild mit Länge 0 und steht vorne.</li><li>Ist das Array selbst <code>null</code>, passiert nichts.</li></ul>`,
    en: `<p>Signs for the counter are ordered by <b>length of the text</b>, short ones first. Some signs are still missing, those are <code>null</code>.</p>
<p>Write <code>static void ordne(String[] schilder)</code>. Sort in place with bubble sort.</p>
<ul><li>With equal length the previous order stays.</li><li>All <code>null</code> move to the end. An empty text <code>""</code> is a sign of length 0 and stands at the front.</li><li>If the array itself is <code>null</code>, nothing happens.</li></ul>` },
  verbote: [{ muster: '\\bArrays\\b|\\bnew\\s+String\\b', in: ['ordne'], de: 'Kein java.util.Arrays und kein zweites Array.', en: 'No java.util.Arrays and no second array.' }],
  hinweise: [
    { de: 'Bubble Sort bleibt gleich. Neu ist nur die Frage: Wann stehen zwei Nachbarn falsch?', en: 'Bubble sort stays the same. The only new question: when are two neighbours in the wrong order?' },
    { de: 'Lagern Sie diese Frage in eine Methode <code>static boolean falsch(String links, String rechts)</code> aus.', en: 'Move that question into a method <code>static boolean falsch(String links, String rechts)</code>.' },
    { de: 'Reihenfolge der Fälle: rechts <code>null</code>: nie tauschen. Links <code>null</code>: immer tauschen. Erst dann sind beide Längen sicher abfragbar.', en: 'Order of the cases: right is <code>null</code>: never swap. Left is <code>null</code>: always swap. Only then can both lengths be read safely.' }],
  erkl: [
    { de: 'Auch <code>void</code>-Methoden können mit <code>return;</code> vorzeitig enden.', en: '<code>void</code> methods can also end early with <code>return;</code>.' },
    { de: 'Die Entscheidung steckt in einer eigenen Methode, der Sortieralgorithmus bleibt unverändert.', en: 'The decision sits in its own method, the sorting algorithm stays unchanged.' },
    { de: 'Getauscht werden nur die Adressen, nicht die Texte selbst.', en: 'Only the addresses are swapped, not the texts themselves.' },
    { de: 'Rechts <code>null</code> steht schon richtig. Das gilt auch, wenn beide <code>null</code> sind.', en: '<code>null</code> on the right is already in place. This also holds if both are <code>null</code>.' },
    { de: 'Nur links <code>null</code>: muss nach hinten.', en: 'Only the left is <code>null</code>: it has to move back.' },
    { de: 'Echt größer, damit gleich lange Schilder ihre Reihenfolge behalten.', en: 'Strictly greater, so signs of equal length keep their order.' }],
  komplex: { de: 'n · (n - 1) / 2 Vergleiche, kein zusätzliches Array.', en: 'n · (n - 1) / 2 comparisons, no extra array.' },
  fallen: [
    { de: '<code>null</code> und <code>""</code> verwechseln: <code>"".length()</code> ist 0, <code>null.length()</code> bricht das Programm ab.', en: 'Mixing up <code>null</code> and <code>""</code>: <code>"".length()</code> is 0, <code>null.length()</code> aborts the program.' }]
};
