export default {
  titel: { de: 'Siegerehrung beim Tortenwettbewerb', en: 'Award ceremony at the cake contest' }, thema: { de: 'Comparator', en: 'Comparator' }, schwer: 3,
  text: {
    de: `<p>Beim Tortenwettbewerb hat jeder <code>Beitrag</code> Name, Punkte und Backzeit. Die Klasse ist fertig.</p>
<ul><li><code>rangliste(beitraege)</code>: neue Liste, sortiert nach <b>meisten Punkten</b>, bei Gleichstand nach <b>kürzerer Zeit</b>, danach alphabetisch nach Name. Die übergebene Liste bleibt unverändert.</li><li><code>urkunden(beitraege)</code>: Texte in dieser Reihenfolge, zum Beispiel <code>1. Rose</code>. Gleiche Punkte <b>und</b> gleiche Zeit bedeuten denselben Platz. Danach wird übersprungen: 1, 1, 3.</li></ul>
<p>Benutzen Sie <code>Comparator.comparing</code>, <code>reversed</code> und <code>thenComparing</code>.</p>`,
    en: `<p>At the cake contest every <code>Beitrag</code> (entry) has a name, points and a baking time. The class is finished.</p>
<ul><li><code>rangliste(beitraege)</code>: a new list sorted by <b>most points</b>, for ties by <b>shorter time</b>, then alphabetically by name. The passed list stays unchanged.</li><li><code>urkunden(beitraege)</code>: texts in this order, for example <code>1. Rose</code>. Equal points <b>and</b> equal time mean the same place. After that places are skipped: 1, 1, 3.</li></ul>
<p>Use <code>Comparator.comparing</code>, <code>reversed</code> and <code>thenComparing</code>.</p>` },
  hinweise: [
    { de: 'Zuerst eine Kopie anlegen: leere Liste und <code>addAll</code>. Dann nur die Kopie sortieren.', en: 'Make a copy first: an empty list and <code>addAll</code>. Then sort only the copy.' },
    { de: '<code>reversed()</code> dreht <b>alles</b> um, was davor in der Kette steht. Wo muss es also stehen?', en: '<code>reversed()</code> turns round <b>everything</b> before it in the chain. So where does it have to be?' },
    { de: 'Für die Plätze: Beim Index i ist der Platz normalerweise i + 1. Hat der Vorgänger gleiche Punkte und Zeit, bleibt der alte Platz stehen.', en: 'For the places: at index i the place is normally i + 1. If the previous entry has equal points and time, the old place stays.' }],
  erkl: [
    { de: 'Neue Liste mit denselben Objekten. Sortiert wird nur sie.', en: 'A new list with the same objects. Only this one is sorted.' },
    { de: '<code>Beitrag::getPunkte</code> nennt die Methode, nach deren Ergebnis verglichen wird.', en: '<code>Beitrag::getPunkte</code> names the method whose result is compared.' },
    { de: 'Dreht nur die Punkte um, weil bisher nichts anderes in der Kette steht.', en: 'Only reverses the points, because nothing else is in the chain yet.' },
    { de: 'Gilt nur bei Gleichstand, und wieder aufsteigend.', en: 'Only applies to ties, and ascending again.' },
    { de: 'Die andere Methode wiederverwenden, statt noch einmal zu sortieren.', en: 'Reuse the other method instead of sorting again.' },
    { de: 'Bei Gleichstand bleibt der alte Platz stehen. Sonst zählt die Position, dadurch werden Plätze von allein übersprungen.', en: 'For ties the old place stays. Otherwise the position counts, so places are skipped by themselves.' },
    { de: 'Der Name spielt für den Platz keine Rolle, nur für die Reihenfolge.', en: 'The name plays no role for the place, only for the order.' }],
  komplex: { de: 'Einmal sortieren, danach ein Durchlauf für die Plätze.', en: 'Sort once, then one pass for the places.' },
  fallen: [
    { de: 'Steht <code>.reversed()</code> am Ende der Kette, gewinnen plötzlich die längste Zeit und der letzte Name im Alphabet.', en: 'If <code>.reversed()</code> is at the end of the chain, the longest time and the last name in the alphabet suddenly win.' }]
};
