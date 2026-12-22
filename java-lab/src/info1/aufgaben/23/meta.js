export default {
  titel: { de: 'Preisregal: rekursiv halbieren', en: 'Price shelf: halving recursively' }, thema: { de: 'Rekursion, binäre Suche', en: 'Recursion, binary search' }, schwer: 3,
  text: {
    de: `<p>Im Blumenladen stehen Orchideen nach Preis <b>absteigend</b>: die teuerste ganz links. Gesucht ist ein bestimmter Preis.</p>
<p>Schreiben Sie <code>static int suche(int[] preise, int preis)</code>. Das Ergebnis ist der Index, sonst -1. Die Arbeit erledigt eine <b>rekursive</b> Hilfsmethode, die den Suchraum in jedem Aufruf halbiert.</p>
<ul><li>Keine Schleifen und keine neuen Arrays.</li><li>Jeder Preis kommt höchstens einmal vor.</li><li><code>null</code> und leeres Array ergeben -1.</li></ul>`,
    en: `<p>In the flower shop orchids stand in <b>descending</b> order of price: the most expensive on the far left. We are looking for a certain price.</p>
<p>Write <code>static int suche(int[] preise, int preis)</code>. The result is the index, otherwise -1. The work is done by a <b>recursive</b> helper that halves the search space in every call.</p>
<ul><li>No loops and no new arrays.</li><li>Each price occurs at most once.</li><li><code>null</code> and an empty array give -1.</li></ul>` },
  verbote: [{ muster: '\\b(for|while|do)\\b|\\bArrays\\b|\\bnew\\s+int\\b', in: ['suche', 'halbiere'], de: 'Keine Schleifen, keine neuen Arrays, kein java.util.Arrays.', en: 'No loops, no new arrays, no java.util.Arrays.' }],
  hinweise: [
    { de: 'Was sich in der Schleife ändert, wird in der Rekursion zum Parameter.', en: 'Whatever changes in the loop becomes a parameter in the recursion.' },
    { de: '<code>halbiere(preise, preis, links, rechts)</code>: Basisfälle sind „Grenzen überkreuzt“ und „gefunden“.', en: '<code>halbiere(preise, preis, links, rechts)</code>: the base cases are “limits crossed” and “found”.' },
    { de: 'Absteigend sortiert: Ist der gesuchte Preis <b>größer</b> als der in der Mitte, geht es <b>links</b> weiter. Und das <code>return</code> vor dem rekursiven Aufruf nicht vergessen.', en: 'Sorted in descending order: if the wanted price is <b>greater</b> than the middle one, continue on the <b>left</b>. And do not forget the <code>return</code> before the recursive call.' }],
  erkl: [
    { de: 'Start mit dem ganzen Regal. Beim leeren Array ist rechts = -1, der Basisfall greift sofort.', en: 'Start with the whole shelf. For an empty array right is -1, so the base case applies at once.' },
    { de: 'Basisfall 1: Der Suchraum ist leer. Mit <code>&gt;=</code> würde ein letztes einzelnes Element übersehen.', en: 'Base case 1: the search space is empty. With <code>&gt;=</code> a last single element would be missed.' },
    { de: 'Basisfall 2: gefunden.', en: 'Base case 2: found.' },
    { de: 'Teurer als die Mitte heißt bei absteigender Reihenfolge: weiter links.', en: 'More expensive than the middle means, in descending order: further left.' },
    { de: 'Die Mitte ist erledigt, daher <code>mitte - 1</code>. So wird der Suchraum in jedem Aufruf kleiner.', en: 'The middle is done, hence <code>mitte - 1</code>. This way the search space shrinks in every call.' },
    { de: 'Das Ergebnis des inneren Aufrufs wird unverändert nach außen gereicht.', en: 'The result of the inner call is passed on unchanged.' }],
  komplex: { de: 'Höchstens ⌊log₂ n⌋ + 1 Aufrufe mit Vergleich, dazu einer für „nicht gefunden“.', en: 'At most ⌊log₂ n⌋ + 1 calls with a comparison, plus one for “not found”.' },
  fallen: [
    { de: 'Rekursiv aufrufen, aber das Ergebnis nicht zurückgeben: Der gefundene Index geht verloren.', en: 'Calling recursively but not returning the result: the index found is lost.' }]
};
