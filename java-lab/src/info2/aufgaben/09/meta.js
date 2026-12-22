export default {
  titel: { de: 'Dampfofen: die Konstruktorfalle', en: 'Steam oven: the constructor trap' }, thema: { de: 'Überschriebene Setter', en: 'Overridden setters' }, schwer: 3,
  text: {
    de: `<p><code>Ofen</code> ist fertig und darf nicht geändert werden. Sein Konstruktor ruft <code>setTemperatur</code> auf. Entwickeln Sie <code>Dampfofen extends Ofen</code> mit einem Wassertank in ml.</p>
<ul><li>Ein Dampfofen wird höchstens 230 Grad heiß. Ohne Wasser (0 ml) schafft er höchstens 100 Grad. Höhere Wünsche werden auf den größten erlaubten Wert gesetzt. Nach unten gelten die Regeln von <code>Ofen</code>. Überschreiben Sie dafür <code>setTemperatur</code>.</li><li><code>setWasser(ml)</code>: negative Werte werden zu 0. Ist der Tank danach leer, sinkt eine zu hohe Temperatur sofort auf 100. Neues Wasser heizt nicht von selbst hoch.</li><li><code>Dampfofen(temperatur, wasser)</code>: Direkt nach <code>new Dampfofen(180, 500)</code> muss die Temperatur 180 sein. Probieren Sie es aus, das ist die eigentliche Falle.</li></ul>`,
    en: `<p><code>Ofen</code> is finished and must not be changed. Its constructor calls <code>setTemperatur</code>. Develop <code>Dampfofen extends Ofen</code> with a water tank in ml.</p>
<ul><li>A steam oven gets no hotter than 230 degrees. Without water (0 ml) it manages at most 100 degrees. Higher wishes are set to the largest allowed value. At the lower end the rules of <code>Ofen</code> apply. Override <code>setTemperatur</code> for this.</li><li><code>setWasser(ml)</code>: negative values become 0. If the tank is empty afterwards, a temperature that is too high drops to 100 at once. New water does not heat up by itself.</li><li><code>Dampfofen(temperatur, wasser)</code>: right after <code>new Dampfofen(180, 500)</code> the temperature must be 180. Try it, this is the real trap.</li></ul>` },
  hinweise: [
    { de: 'Überschreiben Sie <code>setTemperatur</code>: erst die Obergrenze bestimmen, dann <code>super.setTemperatur(…)</code> aufrufen.', en: 'Override <code>setTemperatur</code>: work out the upper limit first, then call <code>super.setTemperatur(…)</code>.' },
    { de: 'Der Konstruktor von <code>Ofen</code> läuft <b>vor</b> Ihrem. Er ruft bereits <b>Ihre</b> überschriebene Methode auf. Welchen Wert hat <code>wasser</code> in diesem Moment?', en: 'The constructor of <code>Ofen</code> runs <b>before</b> yours. It already calls <b>your</b> overridden method. What value does <code>wasser</code> have at that moment?' },
    { de: 'Noch 0! Setzen Sie deshalb nach <code>super(…)</code> zuerst das Wasser und danach die Temperatur ein zweites Mal.', en: 'Still 0! So after <code>super(…)</code> set the water first and then the temperature a second time.' }],
  erkl: [
    { de: 'Hier läuft schon die überschriebene Methode, aber <code>wasser</code> ist noch 0. Aus 180 werden erst einmal 100.', en: 'The overridden method already runs here, but <code>wasser</code> is still 0. So 180 becomes 100 for now.' },
    { de: 'Zweiter Versuch, jetzt mit Wasser im Tank.', en: 'Second attempt, now with water in the tank.' },
    { de: 'Die alte Temperatur noch einmal setzen: Die Regeln werden mit dem neuen Wasserstand neu geprüft.', en: 'Set the old temperature again: the rules are checked anew with the new water level.' },
    { de: 'Die Obergrenze hängt vom Objekt ab.', en: 'The upper limit depends on the object.' },
    { de: 'Das Attribut ist <code>private</code>. Die Untergrenze 0 erledigt die Oberklasse.', en: 'The attribute is <code>private</code>. The superclass takes care of the lower limit 0.' }],
  komplex: { de: 'Feste Zahl von Schritten.', en: 'A fixed number of steps.' },
  fallen: [
    { de: 'Reihenfolge bei <code>new</code>: erst der Konstruktor der Oberklasse, dann der eigene. Ruft die Oberklasse eine überschriebene Methode auf, sind die eigenen Attribute noch 0 oder <code>null</code>.', en: 'Order for <code>new</code>: first the constructor of the superclass, then your own. If the superclass calls an overridden method, your own attributes are still 0 or <code>null</code>.' }]
};
