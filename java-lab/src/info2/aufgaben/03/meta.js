export default {
  titel: { de: 'Ernteroboter am Feldrand', en: 'Harvest robot at the edge of the field' }, thema: { de: 'Attribute, Methoden, Modulo', en: 'Attributes, methods, modulo' }, schwer: 3,
  text: {
    de: `<p>Ein Ernteroboter fährt auf einem Feld aus <code>breite</code> mal <code>hoehe</code> Quadraten. Fährt er über den Rand, erscheint er auf der gegenüberliegenden Seite wieder. Er startet bei (0, 0) mit Blickrichtung 0.</p>
<table><tr><th>Richtung</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>Bewegung</td><td>x + 1</td><td>y + 1</td><td>x - 1</td><td>y - 1</td></tr></table>
<ul><li><code>drehe(viertel)</code>: positive Zahl dreht nach rechts (0 → 1 → 2 …), negative nach links. Jede ganze Zahl ist erlaubt.</li><li><code>fahre(schritte)</code>: negative Schritte sind rückwärts. Auch sehr große Zahlen müssen sofort fertig sein, also keine Schleife.</li><li><code>getOrt()</code> liefert <code>{x, y, richtung}</code>. x, y und richtung sind immer im gültigen Bereich.</li></ul>`,
    en: `<p>A harvest robot drives on a field of <code>breite</code> by <code>hoehe</code> squares. If it drives over the edge it reappears on the opposite side. It starts at (0, 0) facing direction 0.</p>
<table><tr><th>Direction</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>Movement</td><td>x + 1</td><td>y + 1</td><td>x - 1</td><td>y - 1</td></tr></table>
<ul><li><code>drehe(viertel)</code>: a positive number turns right (0 → 1 → 2 …), a negative one left. Any whole number is allowed.</li><li><code>fahre(schritte)</code>: negative steps go backwards. Very large numbers must finish at once too, so no loop.</li><li><code>getOrt()</code> returns <code>{x, y, richtung}</code>. x, y and richtung are always within the valid range.</li></ul>` },
  verbote: [{ muster: '\\b(for|while|do)\\b', in: ['fahre', 'drehe'], de: 'Keine Schleifen in fahre und drehe.', en: 'No loops in fahre and drehe.' }],
  hinweise: [
    { de: '„Hinter dem Rand geht es vorne weiter“ ist genau der Rest bei der Division durch die Breite.', en: '“After the edge it continues at the front” is exactly the remainder of dividing by the width.' },
    { de: 'Achtung: In Java ist <code>-1 % 5</code> gleich -1, nicht 4. Eine kleine private Hilfsmethode lohnt sich.', en: 'Careful: in Java <code>-1 % 5</code> is -1, not 4. A small private helper method pays off.' },
    { de: 'Der Rest liegt zwischen -(n-1) und n-1. Ist er negativ, addieren Sie n einmal. Kürzen Sie die Schritte mit <code>%</code>, <b>bevor</b> Sie x dazuzählen.', en: 'The remainder lies between -(n-1) and n-1. If it is negative, add n once. Shorten the steps with <code>%</code> <b>before</b> adding x.' }],
  erkl: [
    { de: 'Vier Vierteldrehungen sind keine. Gleiche Idee wie beim Feldrand, nur mit 4.', en: 'Four quarter turns are none. The same idea as for the edge, only with 4.' },
    { de: 'Ganze Runden fallen durch <code>%</code> weg. Danach ist die Zahl klein genug zum Addieren.', en: 'Whole laps drop out through <code>%</code>. After that the number is small enough to add.' },
    { de: 'Für y zählt die Höhe, nicht die Breite.', en: 'For y the height counts, not the width.' },
    { de: 'Gegenrichtung: abziehen statt addieren.', en: 'Opposite direction: subtract instead of adding.' },
    { de: '<code>private</code>: Von außen braucht die Methode niemand.', en: '<code>private</code>: nobody needs this method from outside.' },
    { de: 'Java behält beim Rest das Vorzeichen von a. Einmal n addieren reicht.', en: 'In Java the remainder keeps the sign of a. Adding n once is enough.' }],
  komplex: { de: 'Wenige Rechenschritte, egal wie weit der Roboter fährt.', en: 'A few calculations, however far the robot drives.' },
  fallen: [
    { de: '<code>(x - 1) % breite</code> ergibt bei x = 0 den Wert -1. Der Roboter steht dann neben dem Feld.', en: '<code>(x - 1) % breite</code> gives -1 for x = 0. The robot is then beside the field.' }]
};
