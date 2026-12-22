export default {
  titel: { de: 'Etikettenrolle: Doppelte entfernen', en: 'Label roll: removing duplicates' }, thema: { de: 'Arrays in-place', en: 'Arrays in place' }, schwer: 3,
  text: {
    de: `<p>Der Etikettendrucker hat manche Nummern mehrfach gedruckt. Die Rolle ist aufsteigend sortiert, gleiche Nummern liegen also nebeneinander.</p>
<p>Schreiben Sie <code>static int entferneDoppelte(int[] rolle)</code>. Danach steht jede Nummer <b>einmal</b> vorne im Array, weiterhin sortiert. Die restlichen Plätze enthalten 0. Das Ergebnis ist die Anzahl der verschiedenen Nummern.</p>
<ul><li>In-place: kein zweites Array.</li><li>Nur ein Durchlauf, keine verschachtelten Schleifen.</li><li>Die Nummer 0 kann selbst vorkommen. <code>null</code> ergibt 0.</li></ul>`,
    en: `<p>The label printer printed some numbers several times. The roll is sorted in ascending order, so equal numbers lie next to each other.</p>
<p>Write <code>static int entferneDoppelte(int[] rolle)</code>. Afterwards each number stands <b>once</b> at the front of the array, still sorted. The remaining places hold 0. The result is the count of different numbers.</p>
<ul><li>In place: no second array.</li><li>Only one pass, no nested loops.</li><li>The number 0 can occur itself. <code>null</code> gives 0.</li></ul>` },
  verbote: [{ muster: '\\bnew\\s+int\\b|\\bArrays\\b|\\.clone\\b', in: ['entferneDoppelte'], de: 'Kein zweites Array.', en: 'No second array.' }],
  hinweise: [
    { de: 'Zwei Indizes wie beim Muffinblech im Kapitel Arrays: Einer liest, einer schreibt.', en: 'Two indexes, as with the muffin tray in the arrays chapter: one reads, one writes.' },
    { de: 'Eine Nummer ist neu, wenn sie sich von der <b>zuletzt geschriebenen</b> unterscheidet.', en: 'A number is new if it differs from the one <b>written last</b>.' },
    { de: 'Die erste Nummer ist immer neu: Beginnen Sie mit <code>schreibe = 1</code> und <code>lese = 1</code>. Vorher leer und <code>null</code> abfangen.', en: 'The first number is always new: start with <code>schreibe = 1</code> and <code>lese = 1</code>. Handle empty and <code>null</code> first.' }],
  erkl: [
    { de: 'Ohne diese Prüfung wäre das Ergebnis bei leerem Array fälschlich 1.', en: 'Without this check the result for an empty array would wrongly be 1.' },
    { de: 'Die erste Nummer bleibt immer stehen.', en: 'The first number always stays.' },
    { de: 'Vergleich mit der letzten <b>behaltenen</b> Nummer.', en: 'Comparison with the last number <b>kept</b>.' },
    { de: '<code>schreibe</code> ist nie größer als <code>lese</code>. Es wird also nichts Ungelesenes überschrieben.', en: '<code>schreibe</code> is never greater than <code>lese</code>. So nothing unread is overwritten.' },
    { de: 'Die alten Reste hinten löschen.', en: 'Clear the old leftovers at the end.' },
    { de: 'Der nächste freie Platz ist gleichzeitig die Anzahl.', en: 'The next free place is also the count.' }],
  komplex: { de: 'Ein Durchlauf, zwei Indizes, kein zusätzliches Array.', en: 'One pass, two indexes, no extra array.' },
  fallen: [
    { de: 'Die Methode kann das Array nicht kürzen, die Länge ist fix. Deshalb gibt sie die Anzahl zurück.', en: 'The method cannot shorten the array, its length is fixed. That is why it returns the count.' }]
};
