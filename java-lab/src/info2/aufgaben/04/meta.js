export default {
  titel: { de: 'Messreihe, die niemand heimlich ändert', en: 'Readings nobody can change secretly' }, thema: { de: 'Kapselung, Referenzen', en: 'Encapsulation, references' }, schwer: 3,
  text: {
    de: `<p>Ein Ofenfühler liefert Temperaturen als Array. Die Klasse <code>Messreihe</code> soll sie so aufbewahren, dass <b>nur</b> ihre eigenen Methoden etwas ändern können.</p>
<ul><li><code>Messreihe(int[] werte)</code> übernimmt die Werte. <code>null</code> ergibt eine leere Messreihe. Ändert jemand später das übergebene Array, bleibt die Messreihe gleich.</li><li><code>getWerte()</code> liefert die Werte. Wer daran herumschreibt, ändert die Messreihe ebenfalls nicht.</li><li><code>korrigiere(index, wert)</code> ändert einen Wert, aber nur bei gültigem Index und einem Wert von 0 bis 300. Zurück kommt, ob es geklappt hat.</li><li><code>getMax()</code> liefert den größten Wert, bei leerer Messreihe -1.</li></ul>`,
    en: `<p>An oven sensor delivers temperatures as an array. The class <code>Messreihe</code> should keep them so that <b>only</b> its own methods can change anything.</p>
<ul><li><code>Messreihe(int[] werte)</code> takes over the values. <code>null</code> gives an empty series. If someone changes the passed array later, the series stays the same.</li><li><code>getWerte()</code> returns the values. Whoever writes into them does not change the series either.</li><li><code>korrigiere(index, wert)</code> changes a value, but only for a valid index and a value from 0 to 300. It returns whether it worked.</li><li><code>getMax()</code> returns the largest value, -1 for an empty series.</li></ul>` },
  hinweise: [
    { de: '<code>private</code> schützt nur die Variable. Bei einem Array steht darin aber nur ein Verweis. Wer denselben Verweis hat, kommt an die Werte.', en: '<code>private</code> only protects the variable. But for an array it only holds a reference. Whoever has the same reference can reach the values.' },
    { de: 'Also darf dieser Verweis weder hereinkommen noch hinausgehen. An beiden Stellen brauchen Sie ein neues Array.', en: 'So this reference may neither come in nor go out. In both places you need a new array.' },
    { de: 'Schreiben Sie eine private Methode <code>kopiere(int[] a)</code> und rufen Sie sie im Konstruktor und in <code>getWerte()</code> auf.', en: 'Write a private method <code>kopiere(int[] a)</code> and call it in the constructor and in <code>getWerte()</code>.' }],
  erkl: [
    { de: 'Kopie beim Hereinkommen. Die Prüfung auf <code>null</code> muss vor dem Kopieren stehen.', en: 'Copy on the way in. The <code>null</code> check has to come before copying.' },
    { de: 'Kopie beim Hinausgehen. Der Aufrufer bekommt sein eigenes Array.', en: 'Copy on the way out. The caller gets an array of their own.' },
    { de: 'Nur <code>new</code> erzeugt ein zweites Array. <code>int[] neu = a;</code> wäre nur ein zweites Schild am selben Topf.', en: 'Only <code>new</code> creates a second array. <code>int[] neu = a;</code> would just be a second tag on the same pot.' },
    { de: 'Gültig sind 0 bis length - 1, deshalb <code>&gt;=</code>.', en: 'Valid are 0 to length - 1, hence <code>&gt;=</code>.' },
    { de: 'Die einzige Stelle, an der sich ein Wert ändern kann.', en: 'The only place where a value can change.' },
    { de: 'Mit dem ersten Wert starten. Bei 0 wären lauter negative Werte falsch.', en: 'Start with the first value. With 0, all negative values would go wrong.' }],
  komplex: { de: 'Kopieren und Maximum: je ein Durchlauf.', en: 'Copying and maximum: one pass each.' },
  fallen: [
    { de: 'Ein Getter auf ein privates Array hebt die Kapselung auf, wenn er das Original herausgibt.', en: 'A getter for a private array breaks the encapsulation if it hands out the original.' }]
};
