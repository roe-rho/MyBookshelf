export default {
  titel: { de: 'Fortlaufende Etiketten', en: 'Consecutive labels' }, thema: { de: 'static, final', en: 'static, final' }, schwer: 2,
  text: {
    de: `<p>Jedes Vorratsglas bekommt ein Etikett mit einer eigenen, fortlaufenden Nummer. Das erste Etikett hat die Nummer 1.</p>
<ul><li><code>Etikett(String text)</code> vergibt die nächste Nummer.</li><li><code>Etikett(Etikett vorlage)</code> übernimmt den Text der Vorlage, bekommt aber eine <b>neue</b> Nummer.</li><li><code>getNummer()</code> und <code>getText()</code>. Die Nummer darf sich nie mehr ändern, das Attribut soll <code>final</code> sein.</li><li><code>getCode()</code>: <code>E-</code> und mindestens drei Stellen, also <code>E-007</code>, <code>E-042</code>, <code>E-1234</code>.</li><li><code>static int getAnzahl()</code>: Wie viele Etiketten gibt es bisher?</li><li><code>static Etikett getNeuestes()</code>: das zuletzt erzeugte, vorher <code>null</code>.</li></ul>`,
    en: `<p>Each storage jar gets a label with its own consecutive number. The first label has number 1.</p>
<ul><li><code>Etikett(String text)</code> assigns the next number.</li><li><code>Etikett(Etikett vorlage)</code> takes over the text of the template but gets a <b>new</b> number.</li><li><code>getNummer()</code> and <code>getText()</code>. The number may never change again, the attribute should be <code>final</code>.</li><li><code>getCode()</code>: <code>E-</code> and at least three digits, so <code>E-007</code>, <code>E-042</code>, <code>E-1234</code>.</li><li><code>static int getAnzahl()</code>: how many labels are there so far?</li><li><code>static Etikett getNeuestes()</code>: the one created last, <code>null</code> before that.</li></ul>` },
  verbote: [{ muster: '\\bformat(ted)?\\b|\\bprintf\\b', de: 'Keine fertige Formatierung.', en: 'No ready-made formatting.' }],
  hinweise: [
    { de: 'Was gehört dem einzelnen Glas, was der ganzen Küche? Nur das Zweite ist <code>static</code>.', en: 'What belongs to the single jar, what to the whole kitchen? Only the latter is <code>static</code>.' },
    { de: 'Der Zähler ist <code>static</code>, die Nummer nicht. Im Konstruktor: erst zählen, dann die Zahl abschreiben.', en: 'The counter is <code>static</code>, the number is not. In the constructor: count first, then copy the number.' },
    { de: 'Der zweite Konstruktor braucht nur <code>this(vorlage.text)</code>. Zählt er zusätzlich selbst, fehlt danach eine Nummer.', en: 'The second constructor only needs <code>this(vorlage.text)</code>. If it also counts itself, a number is missing afterwards.' }],
  erkl: [
    { de: 'Gibt es genau einmal, für die ganze Klasse.', en: 'Exists exactly once, for the whole class.' },
    { de: 'Gibt es in jedem Objekt. <code>final</code>: Nach dem Konstruktor ist Schluss mit Ändern.', en: 'Exists in every object. <code>final</code>: after the constructor nothing changes any more.' },
    { de: 'Die Zahl wird kopiert. Spätere Etiketten ändern nur den Zähler.', en: 'The number is copied. Later labels only change the counter.' },
    { de: '<code>this</code> ist das Objekt, das gerade entsteht.', en: '<code>this</code> is the object being created right now.' },
    { de: 'Der andere Konstruktor zählt schon. Hier noch einmal zu zählen wäre falsch.', en: 'The other constructor already counts. Counting here again would be wrong.' },
    { de: 'Zwei führende Nullen, danach eine, danach keine.', en: 'Two leading zeros, then one, then none.' },
    { de: '<code>static</code>: Aufruf ohne Objekt, deshalb auch kein Zugriff auf <code>nummer</code>.', en: '<code>static</code>: called without an object, so there is no access to <code>nummer</code> either.' }],
  komplex: { de: 'Jeder Aufruf hat eine feste Zahl von Schritten.', en: 'Every call takes a fixed number of steps.' },
  fallen: [
    { de: 'Ist auch <code>nummer</code> <code>static</code>, haben plötzlich alle Etiketten dieselbe, neueste Nummer.', en: 'If <code>nummer</code> is <code>static</code> too, all labels suddenly have the same, newest number.' }]
};
