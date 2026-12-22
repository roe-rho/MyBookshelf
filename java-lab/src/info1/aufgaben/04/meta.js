export default {
  titel: { de: 'Orchideen gleicher Höhe', en: 'Orchids of equal height' }, thema: { de: 'Binäre Suche', en: 'Binary search' }, schwer: 3,
  text: {
    de: `<p>Im Gewächshaus stehen Orchideen aufsteigend nach Höhe sortiert. Oft sind mehrere gleich hoch. Gesucht ist der ganze Block einer Höhe.</p>
<p>Schreiben Sie <code>static int[] bereich(int[] hoehen, int h)</code>. Das Ergebnis ist <code>{erster, letzter}</code>, also der erste und der letzte Index mit dem Wert <code>h</code>. Kommt <code>h</code> nicht vor, ist es <code>{-1, -1}</code>, ebenso bei <code>null</code> und leerem Array.</p>
<p>Verwenden Sie die <b>binäre Suche</b>. Sie muss auch dann schnell sein, wenn alle Pflanzen gleich hoch sind. Einen Treffer suchen und dann nach links und rechts laufen reicht also nicht.</p>`,
    en: `<p>In the greenhouse, orchids stand sorted by height in ascending order. Often several have the same height. We want the whole block of one height.</p>
<p>Write <code>static int[] bereich(int[] hoehen, int h)</code>. It returns <code>{first, last}</code>, the first and last index holding <code>h</code>. If <code>h</code> does not occur the result is <code>{-1, -1}</code>, also for <code>null</code> and an empty array.</p>
<p>Use <b>binary search</b>. It must be fast even if all plants are equally tall. Finding one hit and then walking left and right is therefore not enough.</p>` },
  verbote: [{ muster: '\\bArrays\\b|binarySearch', de: 'Kein java.util.Arrays.', en: 'No java.util.Arrays.' }],
  hinweise: [
    { de: 'Suchen Sie zweimal: einmal das erste, einmal das letzte Vorkommen. Was müsste die binäre Suche bei einem Treffer anders machen?', en: 'Search twice: once for the first, once for the last occurrence. What would binary search have to do differently on a hit?' },
    { de: 'Bei einem Treffer nicht aufhören, sondern den Index merken und auf einer Seite weitersuchen: links für das erste, rechts für das letzte.', en: 'On a hit do not stop. Remember the index and keep searching on one side: left for the first, right for the last.' },
    { de: 'Eine Methode reicht für beide Seiten, mit einem <code>boolean</code> als Parameter. Startet der Merker mit -1, stimmt auch „nicht gefunden“ von selbst.', en: 'One method serves both sides, with a <code>boolean</code> parameter. If the remembered index starts at -1, “not found” works by itself.' }],
  erkl: [
    { de: 'Ein leeres Array braucht keinen eigenen Fall: rechts = -1, die Schleife läuft nicht.', en: 'An empty array needs no case of its own: right is -1, so the loop does not run.' },
    { de: 'Dieselbe Methode, zweimal mit anderer Richtung.', en: 'The same method twice, with a different direction.' },
    { de: 'Noch nichts gefunden.', en: 'Nothing found yet.' },
    { de: 'Die Schleife aus der Vorlesung: solange der Suchraum nicht leer ist.', en: 'The loop from the lecture: as long as the search space is not empty.' },
    { de: 'Ein Treffer ist nur ein Kandidat. Deshalb merken statt zurückkehren.', en: 'A hit is only a candidate. So remember it instead of returning.' },
    { de: 'Weiter links könnte noch eine gleich hohe Pflanze stehen.', en: 'There may be another plant of the same height further left.' },
    { de: 'Für das letzte Vorkommen geht es rechts weiter.', en: 'For the last occurrence continue on the right.' },
    { de: 'Der zuletzt gemerkte Treffer ist der äußerste.', en: 'The hit remembered last is the outermost one.' }],
  komplex: { de: 'Zwei Suchen mit je höchstens ⌊log₂ n⌋ + 1 Vergleichen. Kein zusätzliches Array.', en: 'Two searches with at most ⌊log₂ n⌋ + 1 comparisons each. No extra array.' },
  fallen: [{ de: 'Die Suche aus der Vorlesung kehrt beim ersten Treffer sofort zurück. Das ist irgendein Treffer, nicht der erste im Regal.', en: 'The search from the lecture returns at once on its first hit. That is some hit, not the first one on the shelf.' }]
};
