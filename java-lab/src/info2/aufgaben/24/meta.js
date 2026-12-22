export default {
  titel: { de: 'Das Ventil muss immer zu', en: 'The valve must always be closed' }, thema: { de: 'try, catch, finally', en: 'try, catch, finally' }, schwer: 3,
  text: {
    de: `<p>Eine Gießanlage bekommt Mengen in Millilitern als Texte. Die Klasse <code>Ventil</code> ist fertig. Schreiben Sie <code>Anlage.giesse(Ventil v, String[] mengen)</code>:</p>
<ul><li>Ventil öffnen, alle Mengen der Reihe nach mit <code>v.fliesse(ml)</code> durchlassen, Ventil schließen. Zurück kommt die Summe.</li><li>Lässt sich ein Text nicht in ein <code>int</code> umwandeln (keine ganze Zahl, zu groß, leer oder <code>null</code>), wird er übersprungen und gezählt: <code>v.meldeFehler()</code>.</li><li>Ist eine Menge negativ, bricht die Methode mit einer <code>IllegalArgumentException</code> ab. Der Text nennt die Menge, bei -5 also <code>Negative Menge: -5</code>.</li><li>Das Ventil ist danach <b>immer</b> zu, egal was passiert. Auch <code>fliesse</code> kann eine Exception werfen, die weitergegeben werden soll.</li></ul>
<p>Prüfen Sie die Texte nicht Zeichen für Zeichen, sondern fangen Sie die Exception ab.</p>`,
    en: `<p>A watering system gets amounts in millilitres as texts. The class <code>Ventil</code> (valve) is finished. Write <code>Anlage.giesse(Ventil v, String[] mengen)</code>:</p>
<ul><li>Open the valve, let all amounts through in order with <code>v.fliesse(ml)</code>, close the valve. The sum is returned.</li><li>If a text cannot be converted to an <code>int</code> (no whole number, too large, empty or <code>null</code>), it is skipped and counted: <code>v.meldeFehler()</code>.</li><li>If an amount is negative, the method stops with an <code>IllegalArgumentException</code> whose text names the amount, for -5 <code>Negative Menge: -5</code>.</li><li>Afterwards the valve is <b>always</b> closed, whatever happens. <code>fliesse</code> can throw an exception too, which should be passed on.</li></ul>
<p>Do not check the texts character by character, catch the exception.</p>` },
  verbote: [{ muster: '\\bcatch\\s*\\(\\s*(Exception|Throwable|RuntimeException|IllegalArgumentException)\\b', in: ['giesse'], de: 'Nur die passende Exception fangen, nicht alle.', en: 'Only catch the matching exception, not all of them.' }],
  hinweise: [
    { de: 'Es sind zwei verschiedene Aufgaben: ein kaputter Text (nur überspringen) und ein Abbruch (Ventil muss trotzdem zu). Dafür brauchen Sie zwei <code>try</code>.', en: 'These are two different jobs: a broken text (just skip) and a stop (the valve still has to close). You need two <code>try</code> for that.' },
    { de: 'Außen: <code>try { Schleife } finally { v.schliesse(); }</code>. Innen in der Schleife: nur <code>parseInt</code> mit <code>catch (NumberFormatException e)</code>.', en: 'Outside: <code>try { loop } finally { v.schliesse(); }</code>. Inside the loop: only <code>parseInt</code> with <code>catch (NumberFormatException e)</code>.' },
    { de: 'Werfen Sie die eigene Exception <b>nach</b> dem inneren <code>catch</code>. Nach einem kaputten Text geht es mit <code>continue</code> weiter.', en: 'Throw your own exception <b>after</b> the inner <code>catch</code>. After a broken text go on with <code>continue</code>.' }],
  erkl: [
    { de: 'Das äußere <code>try</code> hat gar kein <code>catch</code>. Es sorgt nur dafür, dass <code>finally</code> läuft.', en: 'The outer <code>try</code> has no <code>catch</code> at all. It only makes sure that <code>finally</code> runs.' },
    { de: 'Die einzige Zeile, bei der ein kaputter Text auffällt. Auch <code>null</code> führt hier zur selben Exception.', en: 'The only line where a broken text shows up. <code>null</code> leads to the same exception here too.' },
    { de: 'Das innere <code>catch</code> steht in der Schleife. So betrifft ein Fehler nur diesen einen Text.', en: 'The inner <code>catch</code> is inside the loop. So an error only affects this one text.' },
    { de: 'Selbst erzeugt und geworfen. Die Methode endet hier, <code>finally</code> läuft aber noch.', en: 'Created and thrown by ourselves. The method ends here, but <code>finally</code> still runs.' },
    { de: 'Läuft nach normalem Ende <b>und</b> nach jeder Exception.', en: 'Runs after a normal end <b>and</b> after every exception.' },
    { de: 'Wird nur erreicht, wenn nichts geworfen wurde.', en: 'Only reached if nothing was thrown.' }],
  komplex: { de: 'Ein Durchlauf durch die Texte.', en: 'One pass through the texts.' },
  fallen: [
    { de: '<code>NumberFormatException</code> ist eine Unterklasse von <code>IllegalArgumentException</code>. Wer die Oberklasse fängt, verschluckt auch die eigene Meldung.', en: '<code>NumberFormatException</code> is a subclass of <code>IllegalArgumentException</code>. Whoever catches the superclass also swallows their own message.' }]
};
