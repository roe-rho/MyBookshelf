export default {
  titel: { de: 'B2 kommt vor B12', en: 'B2 comes before B12' }, thema: { de: 'Comparable, compareTo', en: 'Comparable, compareTo' }, schwer: 3,
  text: {
    de: `<p>Regalplätze im Gewächshaus heißen <code>"B2"</code>, <code>"B12"</code> oder <code>"A7"</code>: ein Großbuchstabe und eine positive Zahl. Sortiert man die Texte, steht B12 vor B2. Das soll besser werden.</p>
<ul><li><code>Platz(String code)</code> zerlegt den Code. <code>toString()</code> liefert ihn wieder, ohne führende Nullen: <code>"B02"</code> wird zu <code>B2</code>.</li><li><code>Platz</code> implementiert <code>Comparable&lt;Platz&gt;</code>: erst nach Buchstabe, dann nach Zahl. Ergebnis ist genau -1, 0 oder 1.</li><li><code>Gewaechshaus.sortiert(String[] codes)</code>: aufsteigend sortierte Liste von Plätzen.</li><li><code>Gewaechshaus.letzter(ArrayList&lt;Platz&gt; plaetze)</code>: größter Platz, ohne zu sortieren und ohne die Liste zu ändern. Leere Liste: <code>null</code>.</li></ul>`,
    en: `<p>Shelf places in the greenhouse are called <code>"B2"</code>, <code>"B12"</code> or <code>"A7"</code>: a capital letter and a positive number. If you sort the texts, B12 comes before B2. This should get better.</p>
<ul><li><code>Platz(String code)</code> takes the code apart. <code>toString()</code> returns it again without leading zeros: <code>"B02"</code> becomes <code>B2</code>.</li><li><code>Platz</code> implements <code>Comparable&lt;Platz&gt;</code>: by letter first, then by number. The result is exactly -1, 0 or 1.</li><li><code>Gewaechshaus.sortiert(String[] codes)</code>: a list of places sorted ascending.</li><li><code>Gewaechshaus.letzter(ArrayList&lt;Platz&gt; plaetze)</code>: the largest place, without sorting and without changing the list. Empty list: <code>null</code>.</li></ul>` },
  verbote: [{ muster: '\\bsort\\b|\\bmax\\s*\\(', in: ['letzter'], de: 'letzter kommt ohne Sortieren und ohne max aus.', en: 'letzter works without sorting and without max.' }],
  hinweise: [
    { de: 'Speichern Sie Buchstabe und Zahl getrennt, die Zahl als <code>int</code>. Dann ist 2 kleiner als 12.', en: 'Store letter and number separately, the number as an <code>int</code>. Then 2 is less than 12.' },
    { de: '<code>charAt(0)</code> liefert den Buchstaben, <code>substring(1)</code> den Rest. <code>Integer.parseInt("02")</code> ist 2.', en: '<code>charAt(0)</code> gives the letter, <code>substring(1)</code> the rest. <code>Integer.parseInt("02")</code> is 2.' },
    { de: 'In <code>compareTo</code>: Sind die Buchstaben verschieden, entscheiden sie allein. Nur sonst zählt die Zahl. Danach sortiert <code>Collections.sort</code> von selbst richtig.', en: 'In <code>compareTo</code>: if the letters differ, they alone decide. Only otherwise the number counts. Then <code>Collections.sort</code> sorts correctly by itself.' }],
  erkl: [
    { de: 'Das Interface verspricht: Es gibt eine Methode <code>compareTo</code>. Darauf verlässt sich <code>Collections.sort</code>.', en: 'The interface promises: there is a method <code>compareTo</code>. <code>Collections.sort</code> relies on that.' },
    { de: 'Als Zahl gespeichert, verschwinden führende Nullen, und 2 ist kleiner als 12.', en: 'Stored as a number, leading zeros vanish and 2 is less than 12.' },
    { de: 'Wichtigstes Merkmal zuerst. Die Zahl darf hier nicht mehr mitreden.', en: 'The most important feature first. The number has no say here.' },
    { de: '-1 heißt: Das andere Objekt ist größer.', en: '-1 means: the other object is larger.' },
    { de: 'Mit <code>""</code> beginnen: Sonst würde <code>char + int</code> gerechnet statt aneinandergehängt.', en: 'Start with <code>""</code>: otherwise <code>char + int</code> would be calculated instead of joined.' },
    { de: 'Kein Wort darüber, <b>wie</b> sortiert wird. Das weiß die Klasse selbst.', en: 'Not a word about <b>how</b> to sort. The class itself knows that.' },
    { de: 'Auch hier hilft die natürliche Ordnung. Der erste Platz gewinnt immer gegen <code>null</code>.', en: 'The natural order helps here too. The first place always wins against <code>null</code>.' }],
  komplex: { de: '<code>letzter</code>: ein Durchlauf. Sortieren braucht deutlich mehr Vergleiche.', en: '<code>letzter</code>: one pass. Sorting needs clearly more comparisons.' },
  fallen: [
    { de: 'Dreht man die Vorzeichen um, sortiert Java klaglos absteigend. Merksatz: <code>this</code> kleiner ergibt -1.', en: 'If you swap the signs Java sorts in descending order without complaint. Rule: <code>this</code> smaller gives -1.' }]
};
