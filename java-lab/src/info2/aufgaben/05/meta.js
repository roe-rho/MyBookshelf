export default {
  titel: { de: 'Sirup mischen mit Objekten', en: 'Mixing syrup with objects' }, thema: { de: 'Objekte als Rückgabe', en: 'Returning objects' }, schwer: 2,
  text: {
    de: `<p>Eine <code>Mischung</code> besteht aus Wasser und Sirup in ganzen Millilitern (nie negativ). Wie bei <code>r1.plus(r2)</code> in der Vorlesung soll man mit Mischungen rechnen können. Die beteiligten Objekte bleiben dabei <b>unverändert</b>.</p>
<ul><li><code>plus(m)</code>: neue Mischung aus beiden.</li><li><code>mal(n)</code>: neue Mischung mit n-facher Menge (n ist mindestens 0).</li><li><code>schmecktWie(m)</code>: <code>true</code>, wenn das <b>Verhältnis</b> gleich ist, zum Beispiel 200 zu 50 und 400 zu 100. Eine ganz leere Mischung schmeckt nur wie eine andere leere. Bei <code>null</code> ist es <code>false</code>.</li><li><code>toString()</code>: zum Beispiel <code>200 ml Wasser + 50 ml Sirup</code>.</li></ul>`,
    en: `<p>A <code>Mischung</code> consists of water and syrup in whole millilitres (never negative). As with <code>r1.plus(r2)</code> in the lecture you should be able to calculate with mixtures. The objects involved stay <b>unchanged</b>.</p>
<ul><li><code>plus(m)</code>: a new mixture of both.</li><li><code>mal(n)</code>: a new mixture with n times the amount (n is at least 0).</li><li><code>schmecktWie(m)</code>: <code>true</code> if the <b>ratio</b> is equal, for example 200 to 50 and 400 to 100. A completely empty mixture only tastes like another empty one. For <code>null</code> it is <code>false</code>.</li><li><code>toString()</code>: for example <code>200 ml Wasser + 50 ml Sirup</code>.</li></ul>` },
  hinweise: [
    { de: '<code>plus</code> und <code>mal</code> enden mit <code>return new Mischung(…)</code> und weisen keinem Attribut etwas zu.', en: '<code>plus</code> and <code>mal</code> end with <code>return new Mischung(…)</code> and assign nothing to any attribute.' },
    { de: 'Verhältnisse nicht dividieren: <code>200 / 50</code> geht, <code>50 / 0</code> nicht. a : b = c : d heißt a · d = b · c.', en: 'Do not divide ratios: <code>200 / 50</code> works, <code>50 / 0</code> does not. a : b = c : d means a · d = b · c.' },
    { de: 'Bei der leeren Mischung sind beide Produkte 0, also immer gleich. Diesen Fall vorher behandeln. Die Produkte brauchen <code>long</code>.', en: 'For the empty mixture both products are 0, so always equal. Handle that case first. The products need <code>long</code>.' }],
  erkl: [
    { de: 'Zugriff auf <code>m.wasser</code> klappt trotz <code>private</code>: Es ist dieselbe Klasse.', en: 'Access to <code>m.wasser</code> works despite <code>private</code>: it is the same class.' },
    { de: 'Ein neues Objekt statt <code>wasser *= n</code>. So bleibt das alte erhalten.', en: 'A new object instead of <code>wasser *= n</code>. This way the old one survives.' },
    { de: 'Ist mindestens eine leer, zählt nur noch, ob beide leer sind.', en: 'If at least one is empty, all that counts is whether both are.' },
    { de: 'Über Kreuz multiplizieren statt dividieren. Der Cast steht vor dem Produkt.', en: 'Multiply crosswise instead of dividing. The cast comes before the product.' },
    { de: 'Überschreibt die Methode aus <code>Object</code>. <code>println</code> und <code>+</code> rufen sie automatisch auf. <code>public</code> ist Pflicht.', en: 'Overrides the method from <code>Object</code>. <code>println</code> and <code>+</code> call it automatically. <code>public</code> is required.' }],
  komplex: { de: 'Feste Zahl von Rechenschritten, ein neues Objekt pro <code>plus</code> oder <code>mal</code>.', en: 'A fixed number of calculations, one new object per <code>plus</code> or <code>mal</code>.' },
  fallen: [
    { de: '<code>a.plus(b);</code> allein bewirkt nichts Sichtbares: Das Ergebnis muss man einer Variablen zuweisen.', en: '<code>a.plus(b);</code> alone has no visible effect: the result has to be assigned to a variable.' }]
};
