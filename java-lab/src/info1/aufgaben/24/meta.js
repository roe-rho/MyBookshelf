export default {
  titel: { de: 'Lichterkette im Gewächshaus', en: 'String of lights in the greenhouse' }, thema: { de: 'Rekursion, Binärsystem', en: 'Recursion, binary system' }, schwer: 3,
  text: {
    de: `<p>Eine Lichterkette zeigt eine Zahl im Binärsystem: 1 ist an, 0 ist aus. Die 13 leuchtet als <code>1101</code>.</p>
<p>Schreiben Sie zwei <b>rekursive</b> Methoden, Schleifen sind verboten:</p>
<ul><li><code>static String binaer(int n)</code>: die Binärdarstellung ohne führende Nullen. 0 ergibt <code>"0"</code>, negative Zahlen ergeben <code>""</code>.</li><li><code>static int wert(String lichter)</code>: der umgekehrte Weg, von <code>"1101"</code> zu 13. <code>null</code> und <code>""</code> ergeben 0. Der Text besteht nur aus 0 und 1 und hat höchstens 31 Zeichen.</li></ul>`,
    en: `<p>A string of lights shows a number in the binary system: 1 is on, 0 is off. 13 lights up as <code>1101</code>.</p>
<p>Write two <b>recursive</b> methods, loops are forbidden:</p>
<ul><li><code>static String binaer(int n)</code>: the binary form without leading zeros. 0 gives <code>"0"</code>, negative numbers give <code>""</code>.</li><li><code>static int wert(String lichter)</code>: the way back, from <code>"1101"</code> to 13. <code>null</code> and <code>""</code> give 0. The text consists only of 0 and 1 and has at most 31 characters.</li></ul>` },
  verbote: [{ muster: '\\b(for|while|do)\\b', de: 'Keine Schleifen, nur Rekursion.', en: 'No loops, recursion only.' }, { muster: '\\b(toBinaryString|parseInt|valueOf|toString)\\b', de: 'Keine fertige Umwandlung (toBinaryString, parseInt).', en: 'No ready-made conversion (toBinaryString, parseInt).' }],
  hinweise: [
    { de: 'Das ist die Idee der Quersumme, nur mit 2 statt 10: Rest abschneiden, mit dem Rest der Zahl weitermachen.', en: 'This is the idea of the digit sum with 2 instead of 10: cut off the remainder, continue with the rest of the number.' },
    { de: '<code>n % 2</code> ist das <b>letzte</b> Licht, also gehört es hinter das Ergebnis von <code>binaer(n / 2)</code>.', en: '<code>n % 2</code> is the <b>last</b> light, so it belongs behind the result of <code>binaer(n / 2)</code>.' },
    { de: 'Basisfall ist <code>n &lt; 2</code>, sonst entsteht eine führende 0. Für <code>wert</code>: alles ohne das letzte Zeichen mal 2, plus das letzte Zeichen als Zahl.', en: 'The base case is <code>n &lt; 2</code>, otherwise a leading 0 appears. For <code>wert</code>: everything without the last character times 2, plus the last character as a number.' }],
  erkl: [
    { de: 'Eigener Fall, bevor gerechnet wird: <code>-5 % 2</code> wäre -1.', en: 'A case of its own before calculating: <code>-5 % 2</code> would be -1.' },
    { de: 'Basisfall für 0 und 1. <code>"" + n</code> macht aus der Zahl einen Text.', en: 'Base case for 0 and 1. <code>"" + n</code> turns the number into text.' },
    { de: 'Punkt vor Strich: Erst <code>n % 2</code>, dann wird an den Text gehängt.', en: '<code>%</code> binds tighter than <code>+</code>: first <code>n % 2</code>, then it is appended to the text.' },
    { de: 'Basisfall: kein Licht mehr übrig. <code>null</code> zuerst prüfen.', en: 'Base case: no light left. Check <code>null</code> first.' },
    { de: `Aus dem Zeichen <code>'1'</code> wird die Zahl 1.`, en: `The character <code>'1'</code> becomes the number 1.` },
    { de: 'Ein Licht mehr rechts verdoppelt den Wert davor. Der Text wird in jedem Aufruf ein Zeichen kürzer.', en: 'One more light on the right doubles the value before it. The text gets one character shorter in every call.' }],
  komplex: { de: 'Ein Aufruf pro Licht. Für int sind das höchstens 31.', en: 'One call per light. For an int that is at most 31.' },
  fallen: [
    { de: '<code>n % 2 + binaer(n / 2)</code> dreht die Reihenfolge um: 13 wird zu <code>1011</code>.', en: '<code>n % 2 + binaer(n / 2)</code> reverses the order: 13 becomes <code>1011</code>.' }]
};
