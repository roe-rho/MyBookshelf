export default {
  titel: { de: 'Kekskette: längste gleiche Folge', en: 'Cookie chain: longest equal run' }, thema: { de: 'Strings, Schleifen', en: 'Strings, loops' }, schwer: 3,
  text: {
    de: `<p>Auf dem Band liegen Kekse, jeder Buchstabe steht für eine Sorte. Gesucht ist die <b>längste Folge gleicher Kekse</b> direkt hintereinander.</p>
<p>Schreiben Sie <code>static String laengsteFolge(String band)</code>. Das Ergebnis ist diese Folge als Text: <code>"aabbbca"</code> ergibt <code>"bbb"</code>.</p>
<ul><li>Bei gleicher Länge zählt die Folge, die zuerst kommt.</li><li>Groß und klein sind verschiedene Sorten.</li><li><code>null</code> und leerer Text ergeben <code>""</code>.</li><li>Nur <b>eine</b> Schleife, die über das Band läuft.</li></ul>`,
    en: `<p>Cookies lie on a belt, each letter stands for one kind. We want the <b>longest run of equal cookies</b> directly after each other.</p>
<p>Write <code>static String laengsteFolge(String band)</code>. The result is that run as text: <code>"aabbbca"</code> gives <code>"bbb"</code>.</p>
<ul><li>With equal length, the run that comes first counts.</li><li>Upper and lower case are different kinds.</li><li><code>null</code> and an empty text give <code>""</code>.</li><li>Only <b>one</b> loop running over the belt.</li></ul>` },
  hinweise: [
    { de: 'Merken Sie sich, wo die aktuelle Folge angefangen hat. Mehr brauchen Sie unterwegs nicht.', en: 'Remember where the current run started. You need nothing more on the way.' },
    { de: 'Vergleichen Sie <code>charAt(i)</code> mit <code>charAt(i - 1)</code>. Sind sie verschieden, beginnt bei <code>i</code> eine neue Folge.', en: 'Compare <code>charAt(i)</code> with <code>charAt(i - 1)</code>. If they differ, a new run starts at <code>i</code>.' },
    { de: 'Aktualisieren Sie das Maximum in <b>jedem</b> Durchlauf, nicht erst beim Sortenwechsel. Sonst fehlt eine Folge ganz am Ende.', en: 'Update the maximum in <b>every</b> pass, not only when the kind changes. Otherwise a run at the very end is missed.' }],
  erkl: [
    { de: 'Anfang der Folge, die gerade läuft.', en: 'Start of the run in progress.' },
    { de: 'Short-Circuit: Bei i = 0 wird <code>charAt(-1)</code> gar nicht erst versucht.', en: 'Short circuit: at i = 0 <code>charAt(-1)</code> is never tried.' },
    { de: 'Neue Sorte, neue Folge.', en: 'New kind, new run.' },
    { de: 'Beide Enden zählen mit, daher <code>+ 1</code>.', en: 'Both ends count, hence <code>+ 1</code>.' },
    { de: 'Echt größer: Bei Gleichstand bleibt die erste Folge.', en: 'Strictly greater: on a tie the first run stays.' },
    { de: 'Die Endposition bei <code>substring</code> gehört nicht mehr dazu. Beim leeren Band ergibt <code>substring(0, 0)</code> den leeren Text.', en: 'The end position of <code>substring</code> is not included. For an empty belt <code>substring(0, 0)</code> gives the empty text.' }],
  komplex: { de: 'Ein Durchlauf, drei Hilfsvariablen.', en: 'One pass, three helper variables.' },
  fallen: [
    { de: 'Nur beim Wechsel der Sorte prüfen: <code>"abccc"</code> liefert dann <code>"a"</code>.', en: 'Only checking when the kind changes: <code>"abccc"</code> then gives <code>"a"</code>.' }]
};
