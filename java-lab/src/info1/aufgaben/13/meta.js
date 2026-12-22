export default {
  titel: { de: 'Pralinenschachtel drehen', en: 'Turning the box of chocolates' }, thema: { de: '2D-Arrays, Indizes', en: '2D arrays, indexes' }, schwer: 3,
  text: {
    de: `<p>Eine rechteckige Schachtel wird um 90 Grad <b>im Uhrzeigersinn</b> gedreht. Aus 2 Zeilen und 3 Spalten werden 3 Zeilen und 2 Spalten:</p>
<pre>A B C        D A
D E F   →    E B
             F C</pre>
<p>Schreiben Sie <code>static char[][] drehe(char[][] schachtel)</code>. Das Ergebnis ist ein <b>neues</b> Array, das Original bleibt unverändert. Alle Zeilen sind gleich lang. <code>null</code> ergibt <code>null</code>, eine Schachtel ohne Zeilen ergibt eine ohne Zeilen.</p>`,
    en: `<p>A rectangular box is turned by 90 degrees <b>clockwise</b>. 2 rows and 3 columns become 3 rows and 2 columns:</p>
<pre>A B C        D A
D E F   →    E B
             F C</pre>
<p>Write <code>static char[][] drehe(char[][] schachtel)</code>. The result is a <b>new</b> array, the original stays unchanged. All rows have the same length. <code>null</code> gives <code>null</code>, a box without rows gives one without rows.</p>` },
  hinweise: [
    { de: 'Verfolgen Sie eine einzelne Praline: A liegt vorher bei <code>[0][0]</code>, nachher bei <code>[0][1]</code>. Und D?', en: 'Follow a single chocolate: A is at <code>[0][0]</code> before and at <code>[0][1]</code> after. And D?' },
    { de: 'Die alte Spalte wird zur neuen Zeile. Das neue Array ist <code>new char[spalten][zeilen]</code>.', en: 'The old column becomes the new row. The new array is <code>new char[spalten][zeilen]</code>.' },
    { de: 'Die oberste Zeile landet in der letzten Spalte: <code>neu[s][zeilen - 1 - z] = alt[z][s]</code>. Bei 0 Zeilen gibt es kein <code>alt[0]</code>.', en: 'The top row ends up in the last column: <code>neu[s][zeilen - 1 - z] = alt[z][s]</code>. With 0 rows there is no <code>alt[0]</code>.' }],
  erkl: [
    { de: 'Sonst greift die nächste Zeile auf <code>schachtel[0]</code> zu, das es nicht gibt.', en: 'Otherwise the next line accesses <code>schachtel[0]</code>, which does not exist.' },
    { de: 'Alle Zeilen sind gleich lang, also genügt die erste.', en: 'All rows have the same length, so the first is enough.' },
    { de: 'Zeilen und Spalten tauschen die Rollen.', en: 'Rows and columns swap roles.' },
    { de: 'Alte Spalte s wird neue Zeile s. Die oberste alte Zeile wird die letzte neue Spalte.', en: 'Old column s becomes new row s. The top old row becomes the last new column.' },
    { de: 'Neues Array, der Aufrufer behält sein Original.', en: 'A new array, the caller keeps the original.' }],
  komplex: { de: 'Jede Praline wird einmal bewegt. Ein neues Array gleicher Größe.', en: 'Each chocolate is moved once. One new array of the same size.' },
  fallen: [
    { de: '<code>neu[s][z] = alt[z][s]</code> spiegelt die Schachtel nur, sie ist dann nicht gedreht.', en: '<code>neu[s][z] = alt[z][s]</code> only mirrors the box, it is not turned.' }]
};
