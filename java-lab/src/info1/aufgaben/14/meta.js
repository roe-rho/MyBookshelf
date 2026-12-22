export default {
  titel: { de: 'Etagentorte zeichnen', en: 'Drawing a tiered cake' }, thema: { de: 'Verschachtelte Schleifen', en: 'Nested loops' }, schwer: 2,
  text: {
    de: `<p>Eine Etagentorte wird als Text gezeichnet. Jede Etage ist <b>zwei Zeilen hoch</b> und auf jeder Seite ein Zeichen breiter als die darüber. Ganz unten steht die Platte aus <code>=</code>, noch einmal ein Zeichen breiter auf jeder Seite. Für 2 Etagen:</p>
<pre>  *
  *
 ***
 ***
=====</pre>
<p>Schreiben Sie <code>static String torte(int etagen)</code>. Zeilen werden mit <code>"\\n"</code> getrennt, nach der letzten Zeile kommt keins. <b>Keine</b> Leerzeichen am Zeilenende. Für <code>etagen &lt; 1</code> ist das Ergebnis <code>""</code>.</p>`,
    en: `<p>A tiered cake is drawn as text. Each tier is <b>two lines high</b> and one character wider on each side than the one above. At the bottom is the plate made of <code>=</code>, again one character wider on each side. For 2 tiers:</p>
<pre>  *
  *
 ***
 ***
=====</pre>
<p>Write <code>static String torte(int etagen)</code>. Lines are separated by <code>"\\n"</code>, with none after the last line. <b>No</b> spaces at the end of a line. For <code>etagen &lt; 1</code> the result is <code>""</code>.</p>` },
  verbote: [{ muster: '\\brepeat\\b', de: 'Kein repeat, zeichnen Sie mit Schleifen.', en: 'No repeat, draw with loops.' }],
  hinweise: [
    { de: 'Schreiben Sie sich für Etage 0, 1, 2 auf: Wie viele Leerzeichen, wie viele Sterne? Daraus werden zwei Formeln.', en: 'For tier 0, 1, 2 write down: how many spaces, how many stars? That gives you two formulas.' },
    { de: 'Eine Hilfsmethode <code>reihe(char zeichen, int anzahl)</code> spart viele Schleifen.', en: 'A helper <code>reihe(char zeichen, int anzahl)</code> saves many loops.' },
    { de: 'Etage e (ab 0): <code>etagen - e</code> Leerzeichen, <code>2 * e + 1</code> Sterne. Die Platte hat <code>2 * etagen + 1</code> Zeichen.', en: 'Tier e (from 0): <code>etagen - e</code> spaces, <code>2 * e + 1</code> stars. The plate has <code>2 * etagen + 1</code> characters.' }],
  erkl: [
    { de: 'Keine Etage, also auch keine Platte.', en: 'No tier, so no plate either.' },
    { de: 'Äußere Schleife: die Etagen von oben nach unten.', en: 'Outer loop: the tiers from top to bottom.' },
    { de: 'Beide Formeln stammen aus einer kleinen Tabelle: Leerzeichen nehmen um 1 ab, Sterne um 2 zu.', en: 'Both formulas come from a small table: spaces go down by 1, stars go up by 2.' },
    { de: 'Jede Etage ist zwei gleiche Zeilen hoch.', en: 'Each tier is two equal lines high.' },
    { de: 'Die Platte kommt zuletzt und ohne Zeilenumbruch.', en: 'The plate comes last and without a line break.' },
    { de: '<code>char</code> als Parameter: Dieselbe Methode zeichnet Leerzeichen, Sterne und Platte.', en: '<code>char</code> as a parameter: the same method draws spaces, stars and plate.' }],
  komplex: { de: 'Zwei verschachtelte Schleifen. Für n Etagen entstehen rund 3 · n² Zeichen.', en: 'Two nested loops. For n tiers about 3 · n² characters are drawn.' },
  fallen: [
    { de: `<code>' ' + '*'</code> addiert zwei <code>char</code> und ergibt die Zahl 74. Mit <code>""</code> davor wird verkettet.`, en: `<code>' ' + '*'</code> adds two <code>char</code>s and gives the number 74. With <code>""</code> in front it concatenates.` }]
};
