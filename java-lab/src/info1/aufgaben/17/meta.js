export default {
  titel: { de: 'Ofenliste: Celsius und Fahrenheit', en: 'Oven list: Celsius and Fahrenheit' }, thema: { de: 'Wrapper, split', en: 'Wrappers, split' }, schwer: 3,
  text: {
    de: `<p>Rezepte aus aller Welt nennen Temperaturen in Celsius oder Fahrenheit, zum Beispiel <code>"180 C;392 F;175.5 C"</code>.</p>
<p>Schreiben Sie <code>static double heisseste(String liste)</code>. Das Ergebnis ist die höchste Temperatur <b>in Celsius</b>.</p>
<ul><li>Umrechnung: C = (F - 32) · 5 / 9.</li><li>Einträge sind mit <code>;</code> getrennt, Zahl und Einheit mit einem Leerzeichen.</li><li>Einträge ohne genau zwei Teile oder mit anderer Einheit werden übersprungen. Steht eine gültige Einheit da, ist auch die Zahl gültig.</li><li>Ohne gültigen Eintrag und bei <code>null</code> ist das Ergebnis -300.0 (kälter geht nicht).</li></ul>`,
    en: `<p>Recipes from around the world give temperatures in Celsius or Fahrenheit, for example <code>"180 C;392 F;175.5 C"</code>.</p>
<p>Write <code>static double heisseste(String liste)</code>. The result is the highest temperature <b>in Celsius</b>.</p>
<ul><li>Conversion: C = (F - 32) · 5 / 9.</li><li>Entries are separated by <code>;</code>, number and unit by one space.</li><li>Skip entries that do not have exactly two parts or have another unit. If the unit is valid, the number is valid too.</li><li>Without any valid entry and for <code>null</code> the result is -300.0 (it cannot get colder).</li></ul>` },
  hinweise: [
    { de: 'Zweimal zerlegen: erst die Liste in Einträge, dann jeden Eintrag in Zahl und Einheit.', en: 'Take it apart twice: first the list into entries, then each entry into number and unit.' },
    { de: '<code>split(";")</code> liefert ein <code>String[]</code>. <code>Double.parseDouble</code> macht aus dem Text eine Zahl.', en: '<code>split(";")</code> gives a <code>String[]</code>. <code>Double.parseDouble</code> turns the text into a number.' },
    { de: '<code>5 / 9</code> ist in Java 0! Erst die Differenz als <code>double</code> mal 5, dann durch 9. Die Einheit mit <code>equals</code> prüfen, bevor Sie umwandeln.', en: '<code>5 / 9</code> is 0 in Java! First the difference as <code>double</code> times 5, then divided by 9. Check the unit with <code>equals</code> before converting.' }],
  erkl: [
    { de: 'Kälter als alles Mögliche, also verliert der Startwert gegen jeden echten Eintrag.', en: 'Colder than anything possible, so the start value loses against any real entry.' },
    { de: '<code>split</code> liefert ein Array aus Strings.', en: '<code>split</code> gives an array of strings.' },
    { de: 'Erst die Länge prüfen, dann auf <code>teile[1]</code> zugreifen.', en: 'Check the length first, then access <code>teile[1]</code>.' },
    { de: 'Strings mit <code>equals</code> vergleichen.', en: 'Compare strings with <code>equals</code>.' },
    { de: 'Von links nach rechts gerechnet bleibt alles <code>double</code>.', en: 'Calculated from left to right everything stays <code>double</code>.' },
    { de: 'Unbekannte Einheit: nächster Eintrag. So ist <code>grad</code> danach sicher gesetzt.', en: 'Unknown unit: next entry. So <code>grad</code> is surely set afterwards.' }],
  komplex: { de: 'Ein Durchlauf durch die Einträge.', en: 'One pass through the entries.' },
  fallen: [
    { de: 'Mit <code>max = 0</code> starten: Beim Tiefkühler kommt dann 0 heraus.', en: 'Starting with <code>max = 0</code>: for the freezer the result is then 0.' }]
};
