export default {
  titel: { de: 'Kassenbon mit Mengenrabatt', en: 'Receipt with bulk discount' }, thema: { de: 'Rechnen, Arrays', en: 'Calculating, arrays' }, schwer: 2,
  text: {
    de: `<p>Die Bäckerei rechnet in <b>Cent</b>, damit keine Rundungsfehler entstehen. <code>mengen[i]</code> und <code>preise[i]</code> gehören zusammen.</p>
<p>Schreiben Sie <code>static int summe(int[] mengen, int[] preise)</code>:</p>
<ul><li>Ab <b>6</b> Stück einer Ware gibt es auf diese Position 10 % Rabatt. Der Rabatt wird auf ganze Cent <b>abgerundet</b>.</li><li>Danach: Liegt die Summe aller Positionen bei mindestens 5000 Cent, gehen noch 250 Cent ab.</li><li>Positionen mit Menge oder Preis unter 0 werden übersprungen.</li><li>Ist ein Array <code>null</code> oder sind die Längen verschieden, ist das Ergebnis -1.</li></ul><p>Rechnen Sie ohne Fließkommazahlen.</p>`,
    en: `<p>The bakery calculates in <b>cents</b> to avoid rounding errors. <code>mengen[i]</code> (quantity) and <code>preise[i]</code> (price) belong together.</p>
<p>Write <code>static int summe(int[] mengen, int[] preise)</code>:</p>
<ul><li>From <b>6</b> pieces of one item on, this position gets a 10 % discount. The discount is rounded <b>down</b> to whole cents.</li><li>Afterwards: if the sum of all positions is at least 5000 cents, another 250 cents are taken off.</li><li>Skip positions whose quantity or price is below 0.</li><li>If an array is <code>null</code> or the lengths differ, the result is -1.</li></ul><p>Calculate without floating-point numbers.</p>` },
  verbote: [{ muster: '\\b(double|float|Double|Float|Math)\\b', de: 'Nur ganze Zahlen: kein double, kein float.', en: 'Whole numbers only: no double, no float.' }],
  hinweise: [
    { de: 'Rechnen Sie jede Position fertig aus, bevor Sie sie addieren. Der große Rabatt kommt erst ganz am Schluss.', en: 'Finish each position before you add it. The big discount only comes at the very end.' },
    { de: 'Die Ganzzahldivision schneidet ab. Genau das ist das Abrunden: <code>rabatt = position / 10</code>.', en: 'Integer division cuts off. That is exactly rounding down: <code>rabatt = position / 10</code>.' },
    { de: '<code>position * 9 / 10</code> ist etwas anderes: Damit runden Sie den Preis ab statt den Rabatt. Bei 1005 Cent kommt 904 statt 905 heraus.', en: '<code>position * 9 / 10</code> is something else: it rounds the price down instead of the discount. For 1005 cents it gives 904 instead of 905.' }],
  erkl: [
    { de: 'Erst <code>null</code>, dann die Längen. Umgekehrt bricht das Programm bei <code>null</code> ab.', en: 'First <code>null</code>, then the lengths. The other way round the program aborts on <code>null</code>.' },
    { de: 'Die ganze Position fällt weg.', en: 'The whole position is dropped.' },
    { de: '„Ab 6“ heißt <code>&gt;= 6</code>.', en: '“From 6 on” means <code>&gt;= 6</code>.' },
    { de: 'Der Rabatt selbst wird abgeschnitten, wie verlangt.', en: 'The discount itself is truncated, as required.' },
    { de: 'Hinter der Schleife, damit der Abzug nur einmal passiert.', en: 'After the loop, so it is only taken off once.' }],
  komplex: { de: 'Ein Durchlauf durch die Positionen.', en: 'One pass through the positions.' },
  fallen: [
    { de: 'Der Abzug von 250 innerhalb der Schleife wird mehrfach ausgeführt.', en: 'Taking off the 250 inside the loop happens several times.' }]
};
