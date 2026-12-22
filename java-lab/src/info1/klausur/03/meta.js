export default {
  art: 'code', titel: { de: 'Rekursion und Sortieren in-place', en: 'Recursion and in-place sorting' }, thema: { de: 'Rekursion, Bubble Sort', en: 'Recursion, bubble sort' }, minuten: 25, punkte: 20,
  text: { de: `<p><b>a) (10 Punkte)</b> Schreiben Sie <code>istPalindrom(String s)</code>. Ein Palindrom ist vorwärts und rückwärts gelesen gleich. Groß- und Kleinschreibung sowie <b>Leerzeichen</b> werden ignoriert. Ein leerer Text ist ein Palindrom, <code>null</code> nicht. Die Arbeit erledigt die <b>rekursive</b> Hilfsmethode <code>pruefe(s, links, rechts)</code>. Schleifen, <code>substring</code> und <code>replace</code> sind verboten.</p>
<p><b>b) (10 Punkte)</b> Auf einem Tablett liegen Orchideenblüten in Weiß <code>'W'</code>, Rosa <code>'R'</code> und Violett <code>'V'</code>. Sortieren Sie das Array mit <code>ordne(char[] blueten)</code> <b>in-place</b> so, dass erst alle W, dann alle R, dann alle V liegen. Kein weiteres Array. Andere Zeichen kommen nicht vor. <code>null</code> wird ignoriert.</p>`,
    en: `<p><b>a) (10 points)</b> Write <code>istPalindrom(String s)</code>. A palindrome reads the same forwards and backwards. Ignore upper and lower case and <b>spaces</b>. An empty text is a palindrome, <code>null</code> is not. The work is done by the <b>recursive</b> helper <code>pruefe(s, links, rechts)</code>. Loops, <code>substring</code> and <code>replace</code> are forbidden.</p>
<p><b>b) (10 points)</b> A tray holds orchid blossoms in white <code>'W'</code>, pink <code>'R'</code> and violet <code>'V'</code>. Write <code>ordne(char[] blueten)</code>, which sorts the array <b>in place</b> so that all W come first, then all R, then all V. No further array. Other characters do not occur. Ignore <code>null</code>.</p>` },
  verbote: [{ muster: '\\b(for|while|do)\\b|\\bnew\\b|substring|replace', in: ['istPalindrom', 'pruefe'], de: 'a) Keine Schleifen, kein substring, kein replace.', en: 'a) No loops, no substring, no replace.' }, { muster: '\\bnew\\b|\\bArrays\\b', in: ['ordne'], de: 'b) Kein weiteres Array und kein fertiges Sortieren.', en: 'b) No further array and no ready-made sorting.' }],
  hinweise: [
    { de: 'a) Zwei Indizes laufen von außen aufeinander zu. b) Das ist Bubble Sort, nur mit Farben statt Zahlen.', en: 'a) Two indexes move towards each other from the outside. b) This is bubble sort with colours instead of numbers.' },
    { de: 'a) Ist links ein Leerzeichen, nur <code>links</code> verschieben und weiter. b) Eine kleine Hilfsmethode macht aus jeder Farbe eine Zahl: W = 0, R = 1, V = 2.', en: 'a) If there is a space on the left, move only <code>links</code>. b) A small helper turns each colour into a number: W = 0, R = 1, V = 2.' },
    { de: 'a) Basisfall <code>links &gt;= rechts</code>, nicht <code>==</code> (gerade Länge!). b) Innere Schleife nur bis <code>length - 1 - i</code>, sonst greift <code>[j + 1]</code> daneben.', en: 'a) Base case <code>links &gt;= rechts</code>, not <code>==</code> (even length!). b) Inner loop only up to <code>length - 1 - i</code>, otherwise <code>[j + 1]</code> reaches outside.' }],
  erkl: [
    { de: 'Einmal alles klein machen. Leerer Text: rechts = -1, der Basisfall greift sofort.', en: 'Make everything lower case once. Empty text: right = -1, so the base case applies at once.' },
    { de: 'Basisfall für ungerade (gleich) und gerade Länge (überkreuzt).', en: 'Base case for odd length (equal) and even length (crossed).' },
    { de: 'Leerzeichen links: überspringen, rechts bleibt.', en: 'Space on the left: skip it, right stays.' },
    { de: 'Dasselbe auf der rechten Seite.', en: 'The same on the right side.' },
    { de: 'Short-Circuit: Bei ungleichen Zeichen endet die Rekursion sofort.', en: 'Short circuit: with different characters the recursion ends at once.' },
    { de: 'Äußere Schleife: die Durchgänge.', en: 'Outer loop: the passes.' },
    { de: 'Hinten liegen nach jedem Durchgang schon i Blüten richtig.', en: 'After each pass i blossoms at the end are already right.' },
    { de: 'Verglichen wird der Rang der Farbe, nicht das Zeichen selbst.', en: 'The rank of the colour is compared, not the character itself.' },
    { de: 'Tausch mit Hilfsvariable vom Typ <code>char</code>.', en: 'Swap with a helper variable of type <code>char</code>.' },
    { de: 'Nach dem Alphabet wäre die Reihenfolge R, V, W. Deshalb die eigene Rangfolge.', en: 'Alphabetically the order would be R, V, W. Hence our own ranking.' }],
  komplex: { de: 'a) Höchstens ein Aufruf pro Zeichen. b) Höchstens n · (n - 1) / 2 Vergleiche, kein zusätzliches Array.', en: 'a) At most one call per character. b) At most n · (n - 1) / 2 comparisons, no extra array.' },
  fallen: [{ de: 'Basisfall <code>links == rechts</code>: Bei gerader Länge laufen die Indizes aneinander vorbei, und <code>charAt</code> greift daneben.', en: 'Base case <code>links == rechts</code>: with even length the indexes pass each other and <code>charAt</code> reaches outside.' }]
};
