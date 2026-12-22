export default {
  titel: { de: 'Gießroboter: die nächste Orchidee', en: 'Watering robot: the nearest orchid' }, thema: { de: '2D-Arrays, Math', en: '2D arrays, Math' }, schwer: 2,
  text: {
    de: `<p>Ein Gießroboter steht im Gewächshaus. Jede Zeile von <code>pflanzen</code> ist die Position <code>{x, y}</code> einer Orchidee.</p>
<p>Schreiben Sie <code>static int naechste(double[][] pflanzen, double x, double y, double reichweite)</code>. Das Ergebnis ist der Index der Orchidee mit dem <b>kleinsten Abstand</b> zum Roboter.</p>
<ul><li>Abstand: Wurzel aus dx² + dy².</li><li>Orchideen, die weiter weg sind als <code>reichweite</code>, zählen nicht. Genau auf der Grenze zählt.</li><li>Bei gleichem Abstand gewinnt der kleinere Index.</li><li>Ist keine erreichbar oder das Array <code>null</code>, ist das Ergebnis -1.</li></ul>`,
    en: `<p>A watering robot stands in the greenhouse. Each row of <code>pflanzen</code> is the position <code>{x, y}</code> of an orchid.</p>
<p>Write <code>static int naechste(double[][] pflanzen, double x, double y, double reichweite)</code>. The result is the index of the orchid with the <b>smallest distance</b> to the robot.</p>
<ul><li>Distance: square root of dx² + dy².</li><li>Orchids further away than <code>reichweite</code> (range) do not count. Exactly on the limit counts.</li><li>With equal distance the smaller index wins.</li><li>If none is reachable or the array is <code>null</code>, the result is -1.</li></ul>` },
  hinweise: [
    { de: 'Das ist die Suche nach dem Minimum, nur dass jeder Wert erst ausgerechnet werden muss.', en: 'This is a search for the minimum, except that each value has to be calculated first.' },
    { de: '<code>pflanzen[i][0]</code> ist x, <code>pflanzen[i][1]</code> ist y. Für die Wurzel gibt es <code>Math.sqrt</code>.', en: '<code>pflanzen[i][0]</code> is x, <code>pflanzen[i][1]</code> is y. <code>Math.sqrt</code> gives the square root.' },
    { de: 'Merken Sie sich den besten <b>Index</b>, am Anfang -1. Ist er noch -1, gewinnt jede erreichbare Orchidee.', en: 'Remember the best <b>index</b>, -1 at first. While it is -1, any reachable orchid wins.' }],
  erkl: [
    { de: '-1 heißt: noch keine gefunden. Bleibt es dabei, ist es gleich das richtige Ergebnis.', en: '-1 means: none found yet. If it stays, it is already the right result.' },
    { de: '<code>pflanzen[i]</code> ist selbst ein Array und lässt sich an eine Methode übergeben.', en: '<code>pflanzen[i]</code> is itself an array and can be passed to a method.' },
    { de: 'Echt größer: Genau an der Grenze zählt noch.', en: 'Strictly greater: exactly on the limit still counts.' },
    { de: 'Short-Circuit: Bei der ersten erreichbaren Orchidee gibt es noch kein Minimum zum Vergleichen.', en: 'Short circuit: for the first reachable orchid there is no minimum to compare with yet.' },
    { de: 'Durch das Quadrieren spielt das Vorzeichen von dx und dy keine Rolle.', en: 'Squaring makes the sign of dx and dy irrelevant.' }],
  komplex: { de: 'Ein Durchlauf durch alle Pflanzen.', en: 'One pass through all plants.' },
  fallen: [
    { de: 'Mit <code>kleinster = 0</code> starten und nur auf <code>d &lt; kleinster</code> prüfen: Dann gewinnt nie eine Pflanze.', en: 'Starting with <code>kleinster = 0</code> and only checking <code>d &lt; kleinster</code>: then no plant ever wins.' }]
};
