export default {
  titel: { de: 'Schachteln in Schachteln', en: 'Boxes inside boxes' }, thema: { de: 'Stapel (LIFO)', en: 'Stack (LIFO)' }, schwer: 2,
  text: {
    de: `<p>Eine Konditorei verpackt Pralinen in Schachteln, die in anderen Schachteln stecken. Ein Protokoll listet auf, was passiert: <code>"auf rot"</code> öffnet die rote Schachtel, <code>"zu rot"</code> schließt sie. Geschlossen werden darf immer nur die Schachtel, die <b>zuletzt</b> geöffnet wurde und noch offen ist.</p>
<ul><li><code>pruefe(String[] protokoll)</code> liefert <code>-1</code>, wenn alles stimmt und am Ende alles zu ist. Sonst den Index des ersten falschen Eintrags. Sind am Ende nur noch Schachteln offen, ist es die <b>Länge</b> des Protokolls.</li><li><code>tiefe(String[] protokoll)</code> liefert für ein fehlerfreies Protokoll, wie viele Schachteln höchstens gleichzeitig offen waren.</li></ul>
<p>Es darf mehrere Schachteln gleicher Farbe geben. Benutzen Sie <code>ArrayDeque</code> als Stapel.</p>`,
    en: `<p>A confectioner packs chocolates into boxes that sit inside other boxes. A log lists what happens: <code>"auf rot"</code> opens the red box, <code>"zu rot"</code> closes it. Only the box that was opened <b>last</b> and is still open may be closed.</p>
<ul><li><code>pruefe(String[] protokoll)</code> returns <code>-1</code> if everything is right and everything is closed at the end. Otherwise the index of the first wrong entry. If merely some boxes are still open at the end, it is the <b>length</b> of the log.</li><li><code>tiefe(String[] protokoll)</code> returns for an error-free log how many boxes were open at the same time at most.</li></ul>
<p>There may be several boxes of the same colour. Use <code>ArrayDeque</code> as a stack.</p>` },
  hinweise: [
    { de: 'Zuletzt auf, zuerst zu: Das ist genau Last In First Out.', en: 'Last opened, first closed: that is exactly Last In First Out.' },
    { de: 'Bei „auf“ die Farbe mit <code>offerLast</code> ablegen. Bei „zu“ mit <code>pollLast</code> die oberste holen und vergleichen.', en: 'For “auf” put the colour down with <code>offerLast</code>. For “zu” take the top one with <code>pollLast</code> and compare.' },
    { de: 'Ist der Stapel leer, liefert <code>pollLast</code> den Wert <code>null</code>. Vergleichen Sie so herum: <code>farbe.equals(stapel.pollLast())</code>, dann gibt es keinen Absturz.', en: 'If the stack is empty <code>pollLast</code> returns <code>null</code>. Compare this way round: <code>farbe.equals(stapel.pollLast())</code>, then nothing crashes.' }],
  erkl: [
    { de: 'Der Stapel enthält immer genau die offenen Schachteln, die innerste oben.', en: 'The stack always holds exactly the open boxes, the innermost on top.' },
    { de: 'Hinten ablegen …', en: 'Put down at the back …' },
    { de: '… und hinten wieder wegnehmen, das ist LIFO. Bei leerem Stapel kommt <code>null</code>, und <code>equals(null)</code> ist <code>false</code>.', en: '… and take away at the back again, that is LIFO. An empty stack gives <code>null</code>, and <code>equals(null)</code> is <code>false</code>.' },
    { de: 'Liegt noch etwas auf dem Stapel, wurde eine Schachtel vergessen.', en: 'If something is still on the stack, a box was forgotten.' },
    { de: 'Für die Tiefe genügt ein Zähler, die Farben sind egal.', en: 'A counter is enough for the depth, the colours do not matter.' }],
  komplex: { de: 'Ein Durchlauf durch das Protokoll. Jede Farbe wird einmal abgelegt und höchstens einmal geholt.', en: 'One pass through the log. Every colour is put down once and taken at most once.' },
  fallen: [
    { de: '<code>offerLast</code> zusammen mit <code>pollFirst</code> ist eine Warteschlange, kein Stapel.', en: '<code>offerLast</code> together with <code>pollFirst</code> is a queue, not a stack.' }]
};
