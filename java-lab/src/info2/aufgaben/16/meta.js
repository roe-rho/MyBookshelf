export default {
  titel: { de: 'Blättern im Kochbuch', en: 'Browsing the cookbook' }, thema: { de: 'Generics, doppelt verkettet', en: 'Generics, doubly linked' }, schwer: 3,
  text: {
    de: `<p>Eine Koch-App merkt sich, welche Rezepte man geöffnet hat, und kann zurück- und vorblättern. Die Klasse <code>Verlauf&lt;T&gt;</code> soll mit <b>jedem</b> Datentyp funktionieren. Jeder Knoten kennt Vorgänger und Nachfolger.</p>
<ul><li><code>oeffne(T wert)</code>: hängt den Wert hinter den aktuellen an und macht ihn aktuell. Alles, was vorher <b>weiter vorne</b> lag, wird dabei verworfen.</li><li><code>zurueck()</code> und <code>vor()</code>: einen Schritt gehen und den neuen aktuellen Wert liefern. Geht es nicht weiter, bleibt man stehen und bekommt <code>null</code>.</li><li><code>aktuell()</code>: aktueller Wert, bei leerem Verlauf <code>null</code>.</li><li><code>anzahl()</code>: Zahl aller noch erreichbaren Einträge.</li></ul>`,
    en: `<p>A cooking app remembers which recipes were opened and can go back and forward. The class <code>Verlauf&lt;T&gt;</code> should work with <b>any</b> data type. Every node knows its predecessor and successor.</p>
<ul><li><code>oeffne(T wert)</code>: appends the value behind the current one and makes it current. Everything that lay <b>further forward</b> before is dropped.</li><li><code>zurueck()</code> (back) and <code>vor()</code> (forward): go one step and return the new current value. If there is no further step you stay and get <code>null</code>.</li><li><code>aktuell()</code>: current value, <code>null</code> for an empty history.</li><li><code>anzahl()</code>: number of all entries that can still be reached.</li></ul>` },
  verbote: [{ muster: '\\b(ArrayList|LinkedList|ArrayDeque|HashSet|HashMap)\\b|\\[\\s*\\]\\s*\\w+\\s*=', de: 'Nur eigene Knoten, keine fertigen Listen oder Arrays.', en: 'Only your own nodes, no ready-made lists or arrays.' }],
  hinweise: [
    { de: 'Merken Sie sich nur einen Knoten: den aktuellen. Von dort kommen Sie in beide Richtungen.', en: 'Remember just one node: the current one. From there you can go in both directions.' },
    { de: 'Beim Öffnen sind zwei Verweise zu setzen: Der neue zeigt zurück auf den aktuellen, der aktuelle zeigt vor auf den neuen.', en: 'When opening, two references have to be set: the new one points back to the current one, the current one points forward to the new one.' },
    { de: 'Das Verwerfen geht von allein: Wird <code>jetzt.naechster</code> überschrieben, führt kein Weg mehr zu den alten Seiten. Für <code>anzahl</code> einmal nach links und einmal nach rechts laufen.', en: 'Dropping happens by itself: once <code>jetzt.naechster</code> is overwritten, no path leads to the old pages. For <code>anzahl</code> walk once to the left and once to the right.' }],
  erkl: [
    { de: '<code>T</code> ist ein Platzhalter. Erst bei <code>new Verlauf&lt;String&gt;()</code> steht fest, was es ist.', en: '<code>T</code> is a placeholder. Only with <code>new Verlauf&lt;String&gt;()</code> is it fixed what it is.' },
    { de: 'Beim allerersten Eintrag ist <code>jetzt</code> noch <code>null</code>, und das ist als Vorgänger genau richtig.', en: 'For the very first entry <code>jetzt</code> is still <code>null</code>, which is exactly right as a predecessor.' },
    { de: 'Überschreibt den alten Nachfolger. Zu den verworfenen Seiten führt danach kein Weg mehr.', en: 'Overwrites the old successor. After that no path leads to the dropped pages.' },
    { de: 'Zwei Fälle: gar kein Eintrag oder schon der erste.', en: 'Two cases: no entry at all or already the first.' },
    { de: 'Nur die Variable wandert. Die Kette selbst bleibt, deshalb kann man wieder vorblättern.', en: 'Only the variable moves. The chain itself stays, so you can go forward again.' },
    { de: 'Der aktuelle Eintrag selbst, danach beide Richtungen.', en: 'The current entry itself, then both directions.' }],
  komplex: { de: 'Öffnen und Blättern: feste Zahl von Schritten. <code>anzahl</code> läuft einmal über alle Einträge.', en: 'Opening and browsing: a fixed number of steps. <code>anzahl</code> passes over all entries once.' },
  fallen: [
    { de: '<code>Verlauf&lt;int&gt;</code> geht nicht. Für primitive Typen braucht man die Wrapper-Klasse <code>Integer</code>.', en: '<code>Verlauf&lt;int&gt;</code> does not work. Primitive types need the wrapper class <code>Integer</code>.' }]
};
