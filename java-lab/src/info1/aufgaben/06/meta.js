export default {
  titel: { de: 'Lieferschein: Zahlendreher finden', en: 'Delivery note: spotting swapped digits' }, thema: { de: 'Schleifen, Arrays', en: 'Loops, arrays' }, schwer: 3,
  text: {
    de: `<p>Die Quersumme merkt nicht, wenn Ziffern vertauscht sind. Die Orchideengärtnerei will es genauer wissen.</p>
<p>Schreiben Sie <code>static String vergleiche(int bestellt, int geliefert)</code>:</p>
<ul><li><code>"gleich"</code>: Die Nummern stimmen überein und sind nicht negativ.</li><li><code>"Zahlendreher"</code>: Beide bestehen aus genau <b>denselben Ziffern</b>, gleich oft, in anderer Reihenfolge.</li><li><code>"falsch"</code>: alles andere, auch wenn eine oder beide Nummern negativ sind.</li></ul><p>Rechnen Sie mit <code>%</code> und <code>/</code>. Strings zum Zerlegen der Zahl sind nicht erlaubt.</p>`,
    en: `<p>A digit sum does not notice swapped digits. The orchid nursery wants to know more.</p>
<p>Write <code>static String vergleiche(int bestellt, int geliefert)</code>:</p>
<ul><li><code>"gleich"</code>: the numbers are identical and not negative.</li><li><code>"Zahlendreher"</code>: both consist of exactly <b>the same digits</b>, equally often, in a different order.</li><li><code>"falsch"</code>: everything else, also if one or both numbers are negative.</li></ul><p>Calculate with <code>%</code> and <code>/</code>. Strings for taking the number apart are not allowed.</p>` },
  verbote: [{ muster: '\\b(valueOf|toString|charAt|toCharArray|split)\\b', de: 'Die Zahl nicht als String zerlegen.', en: 'Do not take the number apart as a string.' }],
  hinweise: [
    { de: 'Gleiche Quersumme genügt nicht: 13 und 22. Sie müssen wissen, <b>wie oft</b> jede Ziffer vorkommt.', en: 'An equal digit sum is not enough: 13 and 22. You need to know <b>how often</b> each digit occurs.' },
    { de: 'Ein Array mit 10 Feldern, eines pro Ziffer. Die Ziffer selbst ist der Index.', en: 'An array with 10 fields, one per digit. The digit itself is the index.' },
    { de: 'Eine Hilfsmethode zählt die Ziffern einer Zahl. Die 0 hat auch eine Ziffer: Dafür passt <code>do … while</code>.', en: 'A helper counts the digits of a number. 0 has a digit too: that is what <code>do … while</code> is for.' }],
  erkl: [
    { de: 'Negative zuerst: <code>-7 % 10</code> wäre als Index ungültig.', en: 'Negatives first: <code>-7 % 10</code> would be an invalid index.' },
    { de: 'Eine einzige Abweichung genügt.', en: 'A single difference is enough.' },
    { de: 'Hierher kommt nur, wer in allen zehn Zählern übereinstimmt.', en: 'Only numbers that agree in all ten counters get here.' },
    { de: 'Für jede Ziffer von 0 bis 9 ein Zähler.', en: 'One counter for each digit from 0 to 9.' },
    { de: 'Mindestens ein Durchlauf, damit auch die Zahl 0 eine Ziffer hat.', en: 'At least one pass, so that the number 0 has a digit too.' },
    { de: 'Die letzte Ziffer ist gleichzeitig der Index ihres Zählers.', en: 'The last digit is also the index of its counter.' }],
  komplex: { de: 'Ein Schritt pro Ziffer und zehn Vergleiche. Zwei Arrays mit je 10 Feldern.', en: 'One step per digit and ten comparisons. Two arrays with 10 fields each.' },
  fallen: [
    { de: 'Zwei Arrays mit <code>a == b</code> vergleichen: Das vergleicht nur die Adressen und ist hier immer <code>false</code>.', en: 'Comparing two arrays with <code>a == b</code>: that only compares the addresses and is always <code>false</code> here.' }]
};
