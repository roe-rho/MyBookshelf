export default {
  titel: { de: 'Nummerierte Setzlinge', en: 'Numbered seedlings' }, thema: { de: 'ArrayList, Integer', en: 'ArrayList, Integer' }, schwer: 2,
  text: {
    de: `<p>In einer <code>ArrayList&lt;Integer&gt;</code> stehen die Nummern von Setzlingen in Beetreihenfolge. Schreiben Sie drei statische Methoden der Klasse <code>Beet</code>:</p>
<ul><li><code>nimm(beet, nummer)</code>: entfernt den ersten Setzling mit dieser <b>Nummer</b> (nicht an diesem Platz!) und liefert, ob es einen gab.</li><li><code>jaete(beet, nummer)</code>: entfernt <b>alle</b> mit dieser Nummer und liefert die Anzahl.</li><li><code>mische(a, b)</code>: neue Liste im Reißverschluss: abwechselnd aus a und b, beginnend mit a. Ist eine Liste zu Ende, kommt der Rest der anderen. a und b bleiben unverändert.</li></ul>`,
    en: `<p>An <code>ArrayList&lt;Integer&gt;</code> holds the numbers of seedlings in the order of the bed. Write three static methods of the class <code>Beet</code>:</p>
<ul><li><code>nimm(beet, nummer)</code>: removes the first seedling with this <b>number</b> (not at this place!) and returns whether there was one.</li><li><code>jaete(beet, nummer)</code>: removes <b>all</b> with this number and returns the count.</li><li><code>mische(a, b)</code>: a new list like a zip: alternately from a and b, starting with a. If one list ends, the rest of the other follows. a and b stay unchanged.</li></ul>` },
  hinweise: [
    { de: '<code>remove</code> ist überladen: Mit <code>int</code> ist der Platz gemeint, mit einem Objekt der Inhalt.', en: '<code>remove</code> is overloaded: with an <code>int</code> it means the place, with an object the content.' },
    { de: 'Aus der Zahl ein Objekt machen: <code>Integer.valueOf(nummer)</code>. <code>jaete</code> ist dann nur noch „nimm, solange es klappt“.', en: 'Turn the number into an object: <code>Integer.valueOf(nummer)</code>. <code>jaete</code> is then just “take as long as it works”.' },
    { de: '<code>mische</code>: eine Schleife über i bis zur größeren Länge. Bei jedem i erst prüfen, ob a noch so lang ist, dann ob b noch so lang ist.', en: '<code>mische</code>: one loop over i up to the larger length. For each i first check whether a is still that long, then whether b is.' }],
  erkl: [
    { de: 'Mit einem <code>Integer</code>-Objekt wählt der Compiler <code>remove(Object)</code>. Das Ergebnis ist schon das gesuchte <code>boolean</code>.', en: 'With an <code>Integer</code> object the compiler picks <code>remove(Object)</code>. The result already is the <code>boolean</code> we want.' },
    { de: 'Bedingung und Arbeit in einem. Die Schleife endet, wenn nichts mehr gefunden wird.', en: 'Condition and work in one. The loop ends when nothing is found any more.' },
    { de: 'Eine neue Liste, damit a und b unberührt bleiben.', en: 'A new list, so a and b stay untouched.' },
    { de: 'Bis zur längeren Liste, sonst fehlt der Rest.', en: 'Up to the longer list, otherwise the rest is missing.' },
    { de: 'Beide Listen einzeln prüfen, denn eine kann schon zu Ende sein.', en: 'Check both lists separately, because one may already have ended.' }],
  komplex: { de: '<code>nimm</code> und <code>mische</code>: ein Durchlauf. <code>jaete</code> sucht für jeden Treffer wieder von vorne.', en: '<code>nimm</code> and <code>mische</code>: one pass. <code>jaete</code> searches from the front again for each hit.' },
  fallen: [
    { de: 'Zwei <code>Integer</code> mit <code>==</code> zu vergleichen prüft, ob es dasselbe Objekt ist. Das klappt bei kleinen Zahlen zufällig und bei 1000 nicht mehr. Immer <code>equals</code> nehmen.', en: 'Comparing two <code>Integer</code> with <code>==</code> checks whether they are the same object. It happens to work for small numbers and no longer for 1000. Always use <code>equals</code>.' }]
};
