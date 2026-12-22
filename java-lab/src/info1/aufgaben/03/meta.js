export default {
  titel: { de: 'Küchenwaage ohne Überlauf', en: 'Kitchen scale without overflow' }, thema: { de: 'Datentypen, Überlauf', en: 'Data types, overflow' }, schwer: 3,
  text: {
    de: `<p>Eine Küchenwaage liefert ihren Messwert als Text. Eine echte Waage bleibt bei zu viel Gewicht auf der höchsten Anzeige stehen, statt plötzlich negative Werte zu zeigen. Genau so soll sich Ihre Methode verhalten.</p>
<p>Schreiben Sie <code>static int inGramm(String text)</code>:</p>
<ul><li>Optionales Vorzeichen <code>+</code> oder <code>-</code>, danach mindestens eine Ziffer <code>'0'</code> bis <code>'9'</code>, sonst nichts. Führende Nullen sind erlaubt.</li><li>Werte über <code>Integer.MAX_VALUE</code> ergeben <code>MAX_VALUE</code>, Werte unter <code>Integer.MIN_VALUE</code> ergeben <code>MIN_VALUE</code>.</li><li>Ungültiger Text und <code>null</code> ergeben <code>0</code>, auch wenn der Text vor der ungültigen Stelle schon zu groß war.</li></ul>
<p><b>Einschränkung:</b> Rechnen Sie nur mit <code>int</code>. Kein <code>long</code>, kein <code>double</code>.</p>`,
    en: `<p>A kitchen scale delivers its reading as text. A real scale stays at its highest display when overloaded instead of suddenly showing negative values. Your method should behave the same way.</p>
<p>Write <code>static int inGramm(String text)</code>:</p>
<ul><li>Optional sign <code>+</code> or <code>-</code>, then at least one digit <code>'0'</code> to <code>'9'</code>, nothing else. Leading zeros are fine.</li><li>Values above <code>Integer.MAX_VALUE</code> give <code>MAX_VALUE</code>, values below <code>Integer.MIN_VALUE</code> give <code>MIN_VALUE</code>.</li><li>Invalid text and <code>null</code> give <code>0</code>, even if the text was already too large before the invalid character.</li></ul>
<p><b>Restriction:</b> calculate with <code>int</code> only. No <code>long</code>, no <code>double</code>.</p>` },
  verbote: [{ muster: '\\b(long|Long|double|Double|float|Float|BigInteger|BigDecimal)\\b', de: 'Nur int: kein long, double, float oder BigInteger.', en: 'int only: no long, double, float or BigInteger.' }, { muster: '\\b(parseInt|valueOf|Scanner|\\w+Exact)\\b', de: 'Keine fertige Umwandlung (parseInt, valueOf, Scanner, addExact).', en: 'No ready-made conversion (parseInt, valueOf, Scanner, addExact).' }],
  hinweise: [
    { de: 'Ist der Überlauf passiert, ist es zu spät: Man sieht es dem Ergebnis nicht sicher an. Prüfen Sie <b>vor</b> dem Rechnen, ob die nächste Ziffer noch in den Becher passt.', en: 'Once the overflow has happened it is too late: the result does not reliably show it. Check <b>before</b> calculating whether the next digit still fits in the cup.' },
    { de: 'Stellen Sie <code>wert * 10 - ziffer &gt;= MIN_VALUE</code> nach <code>wert</code> um. Der negative Bereich ist um eins größer, also ist negativ sammeln einfacher.', en: 'Rearrange <code>wert * 10 - ziffer &gt;= MIN_VALUE</code> for <code>wert</code>. The negative range is one larger, so collecting negatively is easier.' },
    { de: 'Bei Überlauf nicht sofort zurückkehren, sondern nur einen <code>boolean</code> setzen und weiter prüfen (<code>"99999999999x"</code>). Am Ende: <code>-Integer.MIN_VALUE</code> ist wieder <code>MIN_VALUE</code>!', en: 'On overflow do not return at once: set a <code>boolean</code> and keep validating (<code>"99999999999x"</code>). At the end: <code>-Integer.MIN_VALUE</code> is <code>MIN_VALUE</code> again!' }],
  erkl: [
    { de: 'Erst <code>null</code>, dann leer. Umgekehrt gäbe es eine <code>NullPointerException</code>.', en: 'First <code>null</code>, then empty. The other way round would throw a <code>NullPointerException</code>.' },
    { de: 'Mit Vorzeichen beginnt die Zahl an Position 1. <code>||</code> bindet stärker als <code>? :</code>.', en: 'With a sign the digits start at position 1. <code>||</code> binds tighter than <code>? :</code>.' },
    { de: 'Nur ein Vorzeichen ohne Ziffer ist ungültig.', en: 'A sign without any digit is invalid.' },
    { de: 'Wir sammeln im <b>negativen</b> Bereich: Er reicht bis -2147483648, der positive nur bis 2147483647.', en: 'We collect in the <b>negative</b> range: it reaches -2147483648, the positive one only 2147483647.' },
    { de: 'Diese Prüfung läuft auch nach einem Überlauf weiter.', en: 'This check keeps running even after an overflow.' },
    { de: 'Umgestellte Bedingung. Java rundet bei der Division zur Null hin, für negative Zahlen also auf. Genau diese Grenze brauchen wir.', en: 'The rearranged condition. Java division rounds towards zero, so upwards for negative numbers. That is exactly the limit we need.' },
    { de: 'Nur merken, nicht zurückkehren.', en: 'Only remember it, do not return.' },
    { de: 'Kann nach der Prüfung nicht mehr überlaufen.', en: 'Cannot overflow after the check.' },
    { de: 'Sonderfall <code>"2147483648"</code>: passt negativ gerade noch, positiv nicht mehr.', en: 'Special case <code>"2147483648"</code>: still fits as a negative number but not as a positive one.' }],
  komplex: { de: 'Zeit O(n), Speicher O(1).', en: 'Time O(n), memory O(1).' },
  fallen: [{ de: 'Der Test <code>neu &lt; alt</code> erkennt nicht jeden Überlauf: 6000000000 wird zu 1705032704, und das ist größer als 600000000.', en: 'The check <code>new &lt; old</code> misses overflows: 6000000000 becomes 1705032704, which is larger than 600000000.' }, { de: 'Auch <code>Math.abs(Integer.MIN_VALUE)</code> ist negativ.', en: '<code>Math.abs(Integer.MIN_VALUE)</code> is negative as well.' }]
};
