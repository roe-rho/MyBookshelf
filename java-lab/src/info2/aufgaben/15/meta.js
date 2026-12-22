export default {
  titel: { de: 'Blütenkette umdrehen', en: 'Turning a flower chain around' }, thema: { de: 'Verkettete Liste umhängen', en: 'Relinking a linked list' }, schwer: 3,
  text: {
    de: `<p>Eine <code>Bluetenkette</code> besteht aus verketteten Knoten mit je einer Farbe. <code>add</code> und <code>toString</code> sind fertig.</p>
<ul><li><code>umdrehen()</code>: Die letzte Blüte wird die erste, und so weiter. Hängen Sie nur die Verweise um. Es entstehen <b>keine neuen Knoten</b>.</li><li><code>ausduennen()</code>: Folgen gleiche Farben direkt aufeinander, bleibt nur eine davon. Zurück kommt die Anzahl der entfernten Blüten. Gleiche Farben mit anderen dazwischen bleiben.</li></ul>`,
    en: `<p>A <code>Bluetenkette</code> consists of linked nodes with one colour each. <code>add</code> and <code>toString</code> are finished.</p>
<ul><li><code>umdrehen()</code>: the last flower becomes the first, and so on. Only relink the references. <b>No new nodes</b> are created.</li><li><code>ausduennen()</code>: if equal colours follow each other directly, only one of them stays. It returns the number of removed flowers. Equal colours with others in between stay.</li></ul>` },
  verbote: [{ muster: '\\b(ArrayList|LinkedList|ArrayDeque|HashSet|HashMap)\\b|\\[\\s*\\]\\s*\\w+\\s*=', de: 'Nur eigene Knoten, keine fertigen Listen oder Arrays.', en: 'Only your own nodes, no ready-made lists or arrays.' }, { muster: '\\bnew\\s+Knoten\\b', in: ['umdrehen', 'ausduennen'], de: 'Keine neuen Knoten.', en: 'No new nodes.' }],
  hinweise: [
    { de: 'Zeichnen Sie drei Knoten auf und drehen Sie einen Pfeil nach dem anderen um. Was geht verloren, sobald der erste Pfeil gedreht ist?', en: 'Draw three nodes and turn one arrow after the other. What gets lost once the first arrow is turned?' },
    { de: 'Sie brauchen drei Variablen: den schon gedrehten Teil, den aktuellen Knoten und den gemerkten Rest.', en: 'You need three variables: the part already turned, the current node and the remembered rest.' },
    { de: '<code>ausduennen</code>: Hat der Nachfolger dieselbe Farbe, überspringen Sie ihn und bleiben <b>stehen</b>. Nur sonst gehen Sie einen Knoten weiter.', en: '<code>ausduennen</code>: if the successor has the same colour, skip it and <b>stay</b>. Only otherwise move on one node.' }],
  erkl: [
    { de: 'Der gedrehte Teil ist am Anfang leer. So bekommt die alte erste Blüte automatisch <code>null</code> als Nachfolger.', en: 'The turned part is empty at first. So the old first flower automatically gets <code>null</code> as its successor.' },
    { de: 'Zuerst den Rest merken, sonst ist er nach der nächsten Zeile weg.', en: 'Remember the rest first, otherwise it is gone after the next line.' },
    { de: 'Der Pfeil zeigt jetzt nach hinten. Danach rücken beide Variablen weiter.', en: 'The arrow now points backwards. Then both variables move on.' },
    { de: 'Am Ende ist <code>fertig</code> die alte letzte Blüte.', en: 'In the end <code>fertig</code> is the old last flower.' },
    { de: 'Verglichen wird immer mit dem Nachfolger, also muss es einen geben.', en: 'We always compare with the successor, so there has to be one.' },
    { de: 'Nachfolger überspringen und stehen bleiben: Der neue Nachfolger kann noch einmal gleich sein.', en: 'Skip the successor and stay: the new successor may be equal again.' },
    { de: 'Nur weitergehen, wenn die Farben verschieden sind.', en: 'Only move on if the colours differ.' }],
  komplex: { de: 'Beide Methoden gehen genau einmal durch die Kette.', en: 'Both methods go through the chain exactly once.' },
  fallen: [
    { de: 'Geht man nach dem Überspringen trotzdem weiter, bleibt bei drei gleichen Blüten eine zu viel übrig.', en: 'If you move on after skipping anyway, one flower too many is left when there are three equal ones.' }]
};
