export default {
  titel: { de: 'Ein Ofen für alle', en: 'One oven for everyone' }, thema: { de: 'Warteschlange (FIFO)', en: 'Queue (FIFO)' }, schwer: 3,
  text: {
    de: `<p>Mehrere Aufträge teilen sich einen Ofen. Damit niemand ewig wartet, backt jeder höchstens <code>takt</code> Minuten am Stück und stellt sich dann <b>hinten wieder an</b>, falls er noch nicht fertig ist. Ist ein Auftrag früher fertig, kommt sofort der nächste.</p>
<ul><li>Vervollständigen Sie <code>Auftrag</code>: <code>backe(minuten)</code> backt höchstens so lange, wie noch nötig ist, und liefert die wirklich gebrauchten Minuten.</li><li><code>Backstube.ablauf(auftraege, takt)</code> liefert, die Aufträge in der Reihenfolge, in der sie fertig werden, jeweils mit der Minute ab Start: <code>[Kekse 5, Brot 12]</code> heißt, die Kekse sind nach 5 und das Brot nach 12 Minuten fertig. Alle sind am Anfang da, es beginnt der erste.</li></ul>
<p>Jeder Auftrag braucht mindestens 1 Minute, <code>takt</code> ist mindestens 1. Die übergebene Liste selbst bleibt unverändert.</p>`,
    en: `<p>Several orders share one oven. So that nobody waits forever, each bakes for at most <code>takt</code> minutes in one go and then <b>joins the end of the queue again</b> if it is not finished. If an order is finished earlier, the next one starts at once.</p>
<ul><li>Complete <code>Auftrag</code>: <code>backe(minuten)</code> bakes at most as long as still needed and returns the minutes really used.</li><li><code>Backstube.ablauf(auftraege, takt)</code> returns the orders in the sequence in which they finish, each with the minute counted from the start: <code>[Kekse 5, Brot 12]</code> means the Kekse are done after 5 and the Brot after 12 minutes. All are there at the start, the first one begins.</li></ul>
<p>Every order needs at least 1 minute, <code>takt</code> is at least 1. The passed list itself stays unchanged.</p>` },
  hinweise: [
    { de: 'Eine Uhr und eine Warteschlange genügen. Die Schleife läuft, solange jemand ansteht.', en: 'A clock and a queue are enough. The loop runs as long as someone is waiting.' },
    { de: 'Pro Runde: vorne holen, backen lassen, Uhr um die <b>wirklich</b> gebrauchten Minuten vorstellen.', en: 'Per round: take one from the front, let it bake, move the clock by the minutes <b>really</b> used.' },
    { de: 'Danach: Ist der Auftrag fertig, kommt Name und Uhrzeit ins Ergebnis, sonst <code>offerLast</code>. Die Warteschlange füllen Sie mit <code>addAll</code> aus der Liste.', en: 'Then: if the order is finished, its name and the time go into the result, otherwise <code>offerLast</code>. Fill the queue from the list with <code>addAll</code>.' }],
  erkl: [
    { de: 'Braucht der Auftrag weniger als den Takt, wird der Ofen früher frei.', en: 'If the order needs less than the turn, the oven is free earlier.' },
    { de: 'Eine eigene Warteschlange. Die Liste des Aufrufers behält alle Einträge.', en: 'A queue of our own. The caller’s list keeps all entries.' },
    { de: 'Wer fertig ist, kommt nicht zurück. Deshalb wird die Schlange irgendwann leer.', en: 'Whoever is finished does not come back. So the queue becomes empty eventually.' },
    { de: 'Vorne holen, hinten anstellen: First In First Out.', en: 'Take from the front, join at the back: First In First Out.' },
    { de: 'Nicht <code>uhr += takt</code>, sonst vergehen Minuten, in denen niemand backt.', en: 'Not <code>uhr += takt</code>, otherwise minutes pass in which nobody bakes.' },
    { de: 'Derselbe Auftrag stellt sich wieder an. Er merkt sich selbst, wie viel noch fehlt.', en: 'The same order joins again. It remembers itself how much is missing.' }],
  komplex: { de: 'Eine Runde pro Backphase. Kleiner Takt bedeutet mehr Runden.', en: 'One round per baking phase. A small turn means more rounds.' },
  fallen: [
    { de: 'Kopiert man nur die Liste, sind es trotzdem <b>dieselben Auftragsobjekte</b>. Nach dem Ablauf sind sie fertig gebacken.', en: 'Copying only the list still leaves <b>the same order objects</b>. After the run they are fully baked.' }]
};
