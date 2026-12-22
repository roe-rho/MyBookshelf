export default {
  titel: { de: 'Ofensensor: bereinigter Mittelwert', en: 'Oven sensor: cleaned average' }, thema: { de: 'Arrays, double', en: 'Arrays, double' }, schwer: 2,
  text: {
    de: `<p>Der Sensor im Ofen liefert manchmal Ausreißer. Deshalb werden <b>ein</b> höchster und <b>ein</b> niedrigster Wert gestrichen, aus dem Rest entsteht der Mittelwert.</p>
<p>Schreiben Sie <code>static double bereinigt(double[] werte)</code>:</p>
<ul><li>Kommt der höchste Wert mehrfach vor, wird er nur <b>einmal</b> gestrichen. Beim niedrigsten ebenso.</li><li>Bei weniger als 3 Werten und bei <code>null</code> ist das Ergebnis 0.0.</li><li>Nur <b>eine</b> Schleife, kein Sortieren, das Array bleibt unverändert.</li></ul>`,
    en: `<p>The oven sensor sometimes delivers outliers. So <b>one</b> highest and <b>one</b> lowest value are dropped, and the rest is averaged.</p>
<p>Write <code>static double bereinigt(double[] werte)</code>:</p>
<ul><li>If the highest value occurs several times, drop it only <b>once</b>. The same goes for the lowest.</li><li>With fewer than 3 values and for <code>null</code> the result is 0.0.</li><li>Only <b>one</b> loop, no sorting, the array stays unchanged.</li></ul>` },
  verbote: [{ muster: '\\bArrays\\b', de: 'Kein java.util.Arrays.', en: 'No java.util.Arrays.' }],
  hinweise: [
    { de: 'Sie müssen die beiden Werte nicht aus dem Array entfernen. Rechnen Sie sie am Ende aus der Summe heraus.', en: 'You do not have to remove the two values from the array. Take them out of the sum at the end.' },
    { de: 'In einem Durchlauf entstehen Summe, Minimum und Maximum. Geteilt wird durch <code>length - 2</code>.', en: 'One pass gives sum, minimum and maximum. Divide by <code>length - 2</code>.' },
    { de: 'Starten Sie <code>min</code> und <code>max</code> mit <code>werte[0]</code>, nicht mit 0. Sonst stimmt es bei lauter positiven oder lauter negativen Werten nicht.', en: 'Start <code>min</code> and <code>max</code> with <code>werte[0]</code>, not with 0. Otherwise it is wrong for all-positive or all-negative values.' }],
  erkl: [
    { de: 'Mit weniger als 3 Werten bliebe nichts übrig, und es würde durch 0 geteilt.', en: 'With fewer than 3 values nothing would be left and it would divide by 0.' },
    { de: 'Startwert aus dem Array selbst.', en: 'Start value from the array itself.' },
    { de: 'Zwei getrennte <code>if</code>: Der erste Wert ist anfangs Minimum und Maximum zugleich.', en: 'Two separate <code>if</code>s: at first the first value is minimum and maximum at once.' },
    { de: 'Jeder Ausreißer wird genau einmal abgezogen, auch wenn er doppelt vorkommt.', en: 'Each outlier is subtracted exactly once, even if it occurs twice.' },
    { de: 'Die Klammer ist nötig, denn Punkt vor Strich gilt auch in Java.', en: 'The parentheses are needed, division binds tighter than minus in Java too.' }],
  komplex: { de: 'Ein Durchlauf, drei Hilfsvariablen.', en: 'One pass, three helper variables.' },
  fallen: [
    { de: '<code>summe / werte.length - 2</code> teilt zuerst und zieht dann 2 ab.', en: '<code>summe / werte.length - 2</code> divides first and then subtracts 2.' }]
};
