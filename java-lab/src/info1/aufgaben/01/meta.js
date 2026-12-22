export default {
  titel: { de: 'Artikelnummer mit Prüfzahl', en: 'Article number with check number' }, thema: { de: 'Schleifen, Zeichen', en: 'Loops, characters' }, schwer: 2,
  text: {
    de: `<p>Auf jedem Mehlsack steht eine Artikelnummer mit angehängter Prüfzahl, zum Beispiel <code>4711-13</code>. Die Prüfzahl ist die <b>Quersumme</b> der Nummer: 4 + 7 + 1 + 1 = 13.</p>
<p>Schreiben Sie <code>static boolean istGueltig(String artikel)</code>. Das Ergebnis ist <code>true</code>, wenn alles davon stimmt:</p>
<ul><li>Form <code>Nummer-Prüfzahl</code> mit genau einem Strich, auf beiden Seiten mindestens eine Ziffer.</li><li>Nur die Zeichen <code>'0'</code> bis <code>'9'</code>.</li><li>Die Prüfzahl ist gleich der Quersumme und hat keine führende Null (die einzelne <code>0</code> ist erlaubt).</li></ul>
<p><code>null</code> ist ungültig. Die Nummer darf <b>beliebig lang</b> sein, auch länger als ein <code>long</code>.</p>`,
    en: `<p>Every flour sack carries an article number with a check number attached, for example <code>4711-13</code>. The check number is the <b>digit sum</b>: 4 + 7 + 1 + 1 = 13.</p>
<p>Write <code>static boolean istGueltig(String artikel)</code>. It returns <code>true</code> if all of this holds:</p>
<ul><li>Shape <code>number-check</code> with exactly one dash and at least one digit on each side.</li><li>Only the characters <code>'0'</code> to <code>'9'</code>.</li><li>The check number equals the digit sum and has no leading zero (a single <code>0</code> is fine).</li></ul>
<p><code>null</code> is invalid. The number may be <b>arbitrarily long</b>, even longer than a <code>long</code>.</p>` },
  verbote: [{ muster: '\\b(parseInt|parseLong|valueOf|BigInteger)\\b', de: 'Keine fertige Umwandlung (parseInt, parseLong, valueOf, BigInteger).', en: 'No ready-made conversion (parseInt, parseLong, valueOf, BigInteger).' }, { muster: '\\b(split|matches|replaceAll)\\b', de: 'Kein split, matches oder replaceAll.', en: 'No split, matches or replaceAll.' }],
  hinweise: [
    { de: 'Sie brauchen die Nummer nie als Zahl. Für die Quersumme reicht es, jede Ziffer einzeln anzusehen, so wie man Zutaten einzeln abwiegt.', en: 'You never need the number as a number. For the digit sum it is enough to look at one digit at a time, like weighing ingredients one by one.' },
    { de: '<code>indexOf(\'-\')</code> liefert die Trennstelle. <code>c - \'0\'</code> macht aus dem Zeichen <code>\'7\'</code> die Zahl 7.', en: '<code>indexOf(\'-\')</code> gives the split position. <code>c - \'0\'</code> turns the character <code>\'7\'</code> into the number 7.' },
    { de: 'Die Prüfzahl bauen Sie mit <code>p = p * 10 + ziffer</code> auf. Eine sehr lange Prüfzahl passt nicht in <code>int</code>. Brechen Sie deshalb ab, sobald <code>p &gt; quersumme</code> ist.', en: 'Build the check number with <code>p = p * 10 + digit</code>. A very long check number does not fit into <code>int</code>. So stop as soon as <code>p &gt; quersumme</code>.' }],
  erkl: [
    { de: 'Zuerst <code>null</code> prüfen, sonst wirft schon <code>indexOf</code> eine <code>NullPointerException</code>.', en: 'Check <code>null</code> first, otherwise <code>indexOf</code> already throws a <code>NullPointerException</code>.' },
    { de: 'Position des ersten Strichs, oder -1, wenn es keinen gibt.', en: 'Position of the first dash, or -1 if there is none.' },
    { de: '<code>strich &lt; 1</code> deckt zwei Fälle ab: kein Strich (-1) und Strich ganz vorne (0). Der zweite Teil fängt den Strich am Ende ab.', en: '<code>strich &lt; 1</code> covers two cases: no dash (-1) and dash at the front (0). The second part catches a dash at the end.' },
    { de: 'Zeichen lassen sich wie Zahlen vergleichen: Die Ziffern liegen im Unicode direkt hintereinander.', en: 'Characters can be compared like numbers: the digits follow each other directly in Unicode.' },
    { de: 'Zeichen minus <code>\'0\'</code> ergibt den Ziffernwert als <code>int</code>.', en: 'Character minus <code>\'0\'</code> gives the digit value as an <code>int</code>.' },
    { de: 'Führende Null nur dann ablehnen, wenn noch etwas folgt. <code>0-0</code> bleibt gültig.', en: 'Reject a leading zero only if more digits follow. <code>0-0</code> stays valid.' },
    { de: 'Ein zweiter Strich ist keine Ziffer und fällt hier automatisch heraus.', en: 'A second dash is not a digit, so it is rejected here automatically.' },
    { de: 'Früher Abbruch. Dadurch wird <code>pruefzahl</code> höchstens 10 · Quersumme + 9 und passt sicher in <code>int</code>.', en: 'Early exit. This keeps <code>pruefzahl</code> at most 10 · digit sum + 9, which surely fits into <code>int</code>.' }],
  komplex: { de: 'Ein Durchlauf durch den Text, kein zusätzliches Array.', en: 'One pass through the text, no extra array.' },
  fallen: [{ de: 'Die Nummer mit <code>parseInt</code> umwandeln: ab 11 Ziffern gibt es eine Exception.', en: 'Converting the number with <code>parseInt</code>: beyond 10 digits it throws.' }, { de: 'Die Quersumme erkennt vertauschte Ziffern nicht (Kommutativgesetz). <code>7411-13</code> ist deshalb gültig.', en: 'A digit sum does not detect swapped digits (addition is commutative). So <code>7411-13</code> is valid.' }]
};
