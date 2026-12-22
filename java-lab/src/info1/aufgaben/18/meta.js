export default {
  titel: { de: 'Orchideenregal: sortiert einräumen', en: 'Orchid shelf: inserting in order' }, thema: { de: 'Arrays, sortierte Daten', en: 'Arrays, sorted data' }, schwer: 2,
  text: {
    de: `<p>Im Regal stehen Orchideen nach Höhe aufsteigend sortiert. Eine neue kommt dazu, und das Regal soll sortiert bleiben. Ein Array kann nicht wachsen, also braucht es ein neues.</p>
<p>Schreiben Sie <code>static int[] raeumeEin(int[] regal, int hoehe)</code>. Das Ergebnis ist ein neues Array mit einem Platz mehr.</p>
<ul><li>Bei gleicher Höhe kommt die neue Pflanze <b>hinter</b> die vorhandenen.</li><li>Das alte Array bleibt unverändert. <code>null</code> zählt wie ein leeres Regal.</li><li>Nicht anhängen und dann sortieren: Jede Pflanze wird höchstens einmal bewegt.</li></ul>`,
    en: `<p>Orchids stand on the shelf sorted by height in ascending order. A new one arrives and the shelf must stay sorted. An array cannot grow, so you need a new one.</p>
<p>Write <code>static int[] raeumeEin(int[] regal, int hoehe)</code>. The result is a new array with one more place.</p>
<ul><li>With equal height the new plant goes <b>behind</b> the existing ones.</li><li>The old array stays unchanged. <code>null</code> counts like an empty shelf.</li><li>Do not append and then sort: each plant is moved at most once.</li></ul>` },
  verbote: [{ muster: '\\bArrays\\b|arraycopy', de: 'Kein java.util.Arrays und kein arraycopy.', en: 'No java.util.Arrays and no arraycopy.' }],
  hinweise: [
    { de: 'Drei Teile: alles davor, die neue Pflanze, alles dahinter.', en: 'Three parts: everything before, the new plant, everything after.' },
    { de: 'Kopieren Sie, solange die Pflanzen höchstens so hoch sind wie die neue. Danach steht alles einen Platz weiter rechts.', en: 'Copy while the plants are at most as tall as the new one. After that everything sits one place further right.' },
    { de: 'Erst die Grenze prüfen, dann zugreifen: <code>i &lt; regal.length &amp;&amp; regal[i] &lt;= hoehe</code>. Umgekehrt bricht es ab, wenn die neue Pflanze die höchste ist.', en: 'Check the limit first, then access: <code>i &lt; regal.length &amp;&amp; regal[i] &lt;= hoehe</code>. The other way round it aborts if the new plant is the tallest.' }],
  erkl: [
    { de: 'Ein leeres Regal mit einer Pflanze.', en: 'An empty shelf with one plant.' },
    { de: 'Die Anzahl der Elemente ist fix, deshalb ein neues Array.', en: 'The number of elements is fixed, hence a new array.' },
    { de: 'Short-Circuit schützt vor dem Zugriff hinter das Ende. <code>&lt;=</code> lässt gleich hohe Pflanzen vorgehen.', en: 'Short circuit protects against access past the end. <code>&lt;=</code> lets equally tall plants go first.' },
    { de: 'Hier steht i genau auf dem freien Platz, auch ganz vorne oder ganz hinten.', en: 'Here i is exactly at the free place, even at the very front or end.' },
    { de: 'Alles Weitere rückt um eins nach rechts.', en: 'Everything else moves one to the right.' }],
  komplex: { de: 'Jede Pflanze wird einmal kopiert. Ein neues Array.', en: 'Each plant is copied once. One new array.' },
  fallen: [
    { de: 'Nur innerhalb der Schleife einfügen: Ist die neue Pflanze die höchste, fehlt sie im Ergebnis.', en: 'Inserting only inside the loop: if the new plant is the tallest, it is missing from the result.' }]
};
