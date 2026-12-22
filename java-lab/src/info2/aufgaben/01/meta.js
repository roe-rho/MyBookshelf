export default {
  titel: { de: 'Gießkanne mit drei Konstruktoren', en: 'Watering can with three constructors' }, thema: { de: 'Konstruktoren, this(…)', en: 'Constructors, this(…)' }, schwer: 2,
  text: {
    de: `<p>Entwickeln Sie die Klasse <code>Giesskanne</code>. Alle Mengen sind ganze Milliliter.</p>
<ul><li>Drei Konstruktoren: <code>()</code> ist eine leere Kanne mit 5000 ml Größe, <code>(groesse)</code> ist leer, <code>(groesse, inhalt)</code> ist schon gefüllt. Nur <b>einer</b> davon setzt Attribute, die anderen rufen ihn mit <code>this(…)</code> auf.</li><li>Eine Größe unter 1 wird zu 1. Mehr als die Größe passt nie hinein.</li><li><code>fuelle(ml)</code> gibt zurück, wie viel <b>danebenläuft</b>. <code>giesse(ml)</code> gibt zurück, wie viel <b>wirklich</b> herauskam.</li><li>Negative Mengen bewirken nichts, Ergebnis 0.</li></ul>`,
    en: `<p>Develop the class <code>Giesskanne</code>. All amounts are whole millilitres.</p>
<ul><li>Three constructors: <code>()</code> is an empty can of size 5000 ml, <code>(groesse)</code> is empty, <code>(groesse, inhalt)</code> is already filled. Only <b>one</b> of them sets attributes, the others call it with <code>this(…)</code>.</li><li>A size below 1 becomes 1. Never more than the size fits in.</li><li><code>fuelle(ml)</code> returns how much is <b>spilled</b>. <code>giesse(ml)</code> returns how much <b>really</b> came out.</li><li>Negative amounts have no effect, result 0.</li></ul>` },
  hinweise: [
    { de: 'Beginnen Sie mit dem Konstruktor, der beide Werte bekommt. Die anderen beiden sind dann Einzeiler.', en: 'Start with the constructor that takes both values. The other two are one-liners then.' },
    { de: 'Rechnen Sie zuerst aus, wie viel Platz noch ist: <code>groesse - inhalt</code>.', en: 'First work out how much room is left: <code>groesse - inhalt</code>.' },
    { de: 'Der große Konstruktor darf <code>fuelle(inhalt)</code> aufrufen, dann gelten alle Regeln nur an einer Stelle. <code>this(…)</code> muss der erste Befehl sein.', en: 'The big constructor may call <code>fuelle(inhalt)</code>, so all rules live in one place. <code>this(…)</code> has to be the first statement.' }],
  erkl: [
    { de: '<code>this(…)</code> ruft einen anderen Konstruktor derselben Klasse auf und muss ganz oben stehen.', en: '<code>this(…)</code> calls another constructor of the same class and has to come first.' },
    { de: 'Hier ist <code>this.</code> nötig: Der Parameter heißt genauso wie das Attribut.', en: '<code>this.</code> is needed here: the parameter has the same name as the attribute.' },
    { de: 'Attribute starten bei 0, also ist die Kanne vorher leer. Die Regeln aus <code>fuelle</code> gelten automatisch mit.', en: 'Attributes start at 0, so the can is empty before this. The rules in <code>fuelle</code> apply automatically.' },
    { de: 'Der freie Platz ist nie negativ.', en: 'The free room is never negative.' },
    { de: 'Erst vergleichen, dann addieren. So entsteht keine Zahl, die nicht in <code>int</code> passt.', en: 'Compare first, then add. So no number arises that does not fit into <code>int</code>.' },
    { de: 'Mehr als der Inhalt kann nicht herauskommen.', en: 'No more than the content can come out.' }],
  komplex: { de: 'Jede Methode rechnet nur, ohne Schleife.', en: 'Each method only calculates, without a loop.' },
  fallen: [
    { de: '<code>groesse = groesse;</code> ohne <code>this.</code> weist den Parameter sich selbst zu. Das Attribut bleibt 0.', en: '<code>groesse = groesse;</code> without <code>this.</code> assigns the parameter to itself. The attribute stays 0.' }]
};
