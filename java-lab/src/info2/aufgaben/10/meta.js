export default {
  titel: { de: 'Wann sind zwei Kekse gleich?', en: 'When are two cookies equal?' }, thema: { de: 'Object, equals, Cast', en: 'Object, equals, casts' }, schwer: 3,
  text: {
    de: `<p>Eine <code>ArrayList</code> findet Objekte mit <code>equals</code>. Diese Methode erbt jede Klasse von <code>Object</code>, dort prüft sie aber nur, ob es dasselbe Objekt ist. Die Dose im Editor findet deshalb keinen Keks wieder.</p>
<ul><li>Überschreiben Sie <code>equals</code> in <code>Keks</code>: Zwei Kekse sind gleich, wenn Sorte und Gewicht übereinstimmen. Mit <code>null</code> oder einem Objekt, das kein Keks ist, ist das Ergebnis <code>false</code>. Die Sorte ist nie <code>null</code>.</li><li><code>Dose.nimm(Keks muster)</code> nimmt <b>einen</b> gleichen Keks heraus und liefert, ob es einen gab.</li><li><code>Dose.zaehle(Keks muster)</code> zählt alle gleichen.</li></ul>`,
    en: `<p>An <code>ArrayList</code> finds objects with <code>equals</code>. Every class inherits this method from <code>Object</code>, but there it only checks whether it is the very same object. So the jar in the editor never finds a cookie again.</p>
<ul><li>Override <code>equals</code> in <code>Keks</code>: two cookies are equal if kind and weight match. For <code>null</code> or an object that is not a cookie the result is <code>false</code>. The kind is never <code>null</code>.</li><li><code>Dose.nimm(Keks muster)</code> takes out <b>one</b> equal cookie and returns whether there was one.</li><li><code>Dose.zaehle(Keks muster)</code> counts all equal ones.</li></ul>` },
  hinweise: [
    { de: 'Der Kopf muss genau <code>public boolean equals(Object o)</code> heißen. <code>equals(Keks k)</code> wäre nur eine Überladung, und die Liste ruft sie nie auf.', en: 'The header has to be exactly <code>public boolean equals(Object o)</code>. <code>equals(Keks k)</code> would only be an overload, and the list never calls it.' },
    { de: 'Eine Variable vom Typ <code>Object</code> kennt keine Sorte. Erst mit <code>instanceof</code> prüfen, dann casten.', en: 'A variable of type <code>Object</code> knows no kind. Check with <code>instanceof</code> first, then cast.' },
    { de: '<code>null instanceof Keks</code> ist <code>false</code>, der Fall ist damit erledigt. <code>ArrayList.remove(objekt)</code> entfernt das erste gleiche Objekt und liefert <code>boolean</code>.', en: '<code>null instanceof Keks</code> is <code>false</code>, which settles that case. <code>ArrayList.remove(object)</code> removes the first equal object and returns a <code>boolean</code>.' }],
  erkl: [
    { de: 'Lohnt sich hier besonders: Bei <code>equals(Keks k)</code> würde der Compiler jetzt einen Fehler melden.', en: 'Especially useful here: with <code>equals(Keks k)</code> the compiler would now report an error.' },
    { de: 'Parameter vom Typ <code>Object</code>, genau wie in der Oberklasse. Dazu <code>public</code>.', en: 'Parameter of type <code>Object</code>, exactly as in the superclass. Plus <code>public</code>.' },
    { de: 'Fängt fremde Klassen und <code>null</code> auf einmal ab.', en: 'Catches foreign classes and <code>null</code> in one go.' },
    { de: 'Der Cast ist jetzt sicher und macht die Attribute sichtbar.', en: 'The cast is safe now and makes the attributes visible.' },
    { de: 'Zahl mit <code>==</code>, Text mit <code>equals</code>.', en: 'Number with <code>==</code>, text with <code>equals</code>.' },
    { de: 'Die Liste benutzt Ihr <code>equals</code> und entfernt nur den ersten Treffer.', en: 'The list uses your <code>equals</code> and removes only the first match.' },
    { de: 'So herum ist <code>muster == null</code> ungefährlich.', en: 'This way round <code>muster == null</code> is harmless.' }],
  komplex: { de: 'Suchen, entfernen und zählen: je höchstens ein Durchlauf durch die Dose.', en: 'Searching, removing and counting: at most one pass through the jar each.' },
  fallen: [
    { de: 'Überschreiben heißt: gleicher Name <b>und</b> gleiche Parametertypen. Sonst haben Sie überladen, und die alte Methode bleibt aktiv.', en: 'Overriding means: same name <b>and</b> same parameter types. Otherwise you have overloaded, and the old method stays active.' }]
};
