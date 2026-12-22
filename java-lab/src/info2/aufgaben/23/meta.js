export default {
  titel: { de: 'Samenbaum', en: 'Seed tree' }, thema: { de: 'Binärbaum', en: 'Binary tree' }, schwer: 3,
  text: {
    de: `<p>Samentüten werden nach ihrer Nummer in einem Binärbaum abgelegt: Links von jedem Knoten stehen nur kleinere Nummern, rechts nur größere.</p>
<ul><li><code>add(nr)</code>: hängt die Nummer als neues Blatt an. Gibt es sie schon, bleibt alles gleich und das Ergebnis ist <code>false</code>, sonst <code>true</code>.</li><li><code>vergleiche(nr)</code>: Wie viele Knoten sieht man sich an, bis man die Nummer findet oder weiß, dass sie fehlt?</li><li><code>hoehe()</code>: Anzahl der Ebenen. Leerer Baum 0, nur Wurzel 1.</li><li><code>sortiert()</code>: alle Nummern aufsteigend, ohne eine Sortiermethode.</li></ul>`,
    en: `<p>Seed packets are stored in a binary tree by number: to the left of each node there are only smaller numbers, to the right only larger ones.</p>
<ul><li><code>add(nr)</code>: attaches the number as a new leaf. If it already exists, everything stays the same and the result is <code>false</code>, otherwise <code>true</code>.</li><li><code>vergleiche(nr)</code>: how many nodes do you look at until you find the number or know that it is missing?</li><li><code>hoehe()</code>: number of levels. Empty tree 0, only the root 1.</li><li><code>sortiert()</code>: all numbers ascending, without a sorting method.</li></ul>` },
  verbote: [{ muster: '\\bsort\\b|\\bTree(Set|Map)\\b', de: 'Kein fertiges Sortieren, der Baum kann das schon.', en: 'No ready-made sorting, the tree can already do that.' }],
  hinweise: [
    { de: '<code>add</code> und <code>vergleiche</code> laufen von der Wurzel einen einzigen Weg nach unten: kleiner heißt links, größer heißt rechts.', en: '<code>add</code> and <code>vergleiche</code> walk a single path down from the root: smaller means left, larger means right.' },
    { de: 'Bei <code>hoehe</code> und <code>sortiert</code> hilft Rekursion mit einer privaten Methode, die einen Knoten bekommt. <code>null</code> ist der Basisfall.', en: 'For <code>hoehe</code> and <code>sortiert</code> recursion helps, with a private method that takes a node. <code>null</code> is the base case.' },
    { de: 'Höhe eines Knotens: 1 + die größere Höhe seiner beiden Seiten. Sortiert: erst alles links, dann der Knoten, dann alles rechts.', en: 'Height of a node: 1 + the larger height of its two sides. Sorted: first everything on the left, then the node, then everything on the right.' }],
  erkl: [
    { de: 'Der erste Knoten hat keinen Platz zum Vergleichen, er wird die Wurzel.', en: 'The first node has nothing to be compared with, it becomes the root.' },
    { de: 'Hier ist der Weg zu Ende, also gehört die neue Nummer genau an diese Stelle.', en: 'The path ends here, so the new number belongs exactly in this place.' },
    { de: 'Die Schleife endet nur, wenn die Nummer gefunden wurde.', en: 'The loop only ends if the number was found.' },
    { de: 'Jeder besuchte Knoten zählt, auch der Treffer selbst.', en: 'Every visited node counts, including the hit itself.' },
    { de: 'Überladen: außen ohne Parameter, innen mit einem Knoten.', en: 'Overloaded: no parameter outside, a node inside.' },
    { de: 'Die tiefere Seite entscheidet, plus der Knoten selbst.', en: 'The deeper side decides, plus the node itself.' },
    { de: 'Links, selbst, rechts: Diese Reihenfolge ergibt automatisch die Sortierung.', en: 'Left, itself, right: this order automatically gives the sorted sequence.' }],
  komplex: { de: 'Suchen und Einfügen gehen höchstens so viele Schritte, wie der Baum Ebenen hat. <code>hoehe</code> und <code>sortiert</code> besuchen jeden Knoten einmal.', en: 'Searching and inserting take at most as many steps as the tree has levels. <code>hoehe</code> and <code>sortiert</code> visit every node once.' },
  fallen: [
    { de: 'Fügt man schon sortierte Zahlen ein, entsteht nur ein langer Ast. Dann ist der Baum nicht schneller als eine Liste.', en: 'If you insert numbers that are already sorted, only one long branch grows. Then the tree is no faster than a list.' }]
};
