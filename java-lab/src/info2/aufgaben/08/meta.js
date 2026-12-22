export default {
  titel: { de: 'Von der Backware zur Hochzeitstorte', en: 'From pastry to wedding cake' }, thema: { de: 'Vererbung, super', en: 'Inheritance, super' }, schwer: 2,
  text: {
    de: `<p>Die Klasse <code>Backware</code> ist fertig. Entwickeln Sie zwei weitere Stufen. Alle Preise sind ganze Cent.</p>
<ul><li><code>Torte(name, preis, stuecke)</code> erbt von <code>Backware</code>. Der Preis gilt pro Stück, <code>preis()</code> liefert also den Preis der ganzen Torte. <code>info()</code> ergänzt die Stückzahl: <code>Nuss, 12 Stk.</code></li><li><code>Hochzeitstorte(name, preis, stuecke, etagen)</code> erbt von <code>Torte</code>. Jede Etage kostet so viel wie eine ganze Torte, dazu kommen einmalig 5000 Cent für die Deko. <code>info()</code> ergänzt noch die Etagen: <code>Rose, 10 Stk., 3 Etagen</code></li><li><code>Kasse.summe(Backware[] korb)</code>: Gesamtpreis. <code>null</code>-Einträge werden übersprungen.</li></ul>
<p>Ändern Sie <code>Backware</code> nicht und wiederholen Sie keine Rechnung aus der Oberklasse. Attribute und Methoden, die in <code>Torte</code> und <code>Hochzeitstorte</code> fehlen, legen Sie selbst an. Kein <code>instanceof</code>.</p>`,
    en: `<p>The class <code>Backware</code> is finished. Develop two more levels. All prices are whole cents.</p>
<ul><li><code>Torte(name, preis, stuecke)</code> inherits from <code>Backware</code>. The price is per piece, so <code>preis()</code> returns the price of the whole cake. <code>info()</code> adds the number of pieces: <code>Nuss, 12 Stk.</code></li><li><code>Hochzeitstorte(name, preis, stuecke, etagen)</code> inherits from <code>Torte</code>. Each tier costs as much as a whole cake, plus 5000 cents once for decoration. <code>info()</code> also adds the tiers: <code>Rose, 10 Stk., 3 Etagen</code></li><li><code>Kasse.summe(Backware[] korb)</code>: total price. <code>null</code> entries are skipped.</li></ul>
<p>Do not change <code>Backware</code> and do not repeat any calculation of the superclass. Add the attributes and methods missing in <code>Torte</code> and <code>Hochzeitstorte</code> yourself. No <code>instanceof</code>.</p>` },
  verbote: [{ muster: '\\binstanceof\\b', de: 'Kein instanceof.', en: 'No instanceof.' }],
  hinweise: [
    { de: 'Die Attribute von <code>Backware</code> sind <code>private</code>. Unterklassen kommen nur über den Konstruktor und die Methoden heran.', en: 'The attributes of <code>Backware</code> are <code>private</code>. Subclasses only reach them through the constructor and the methods.' },
    { de: '<code>super.preis()</code> ruft die Version der direkten Oberklasse auf. In <code>Hochzeitstorte</code> ist das schon der Preis einer ganzen Torte.', en: '<code>super.preis()</code> calls the version of the direct superclass. In <code>Hochzeitstorte</code> that is already the price of a whole cake.' },
    { de: 'Ohne <code>super(…)</code> als erste Zeile sucht Java den Konstruktor <code>Backware()</code>. Den gibt es nicht, also Compilerfehler. Die Kasse ruft einfach <code>preis()</code> auf.', en: 'Without <code>super(…)</code> as the first line Java looks for the constructor <code>Backware()</code>. It does not exist, hence a compile error. The till simply calls <code>preis()</code>.' }],
  erkl: [
    { de: 'Name und Preis sind geerbt. Neu ist nur, was eine Torte zusätzlich hat.', en: 'Name and price are inherited. Only what a cake has in addition is new.' },
    { de: 'Muss die erste Zeile sein: Erst entsteht der Backware-Teil, dann der Torten-Teil.', en: 'Has to be the first line: the Backware part is created first, then the Torte part.' },
    { de: 'Ohne <code>super.</code> würde sich die Methode endlos selbst aufrufen.', en: 'Without <code>super.</code> the method would call itself endlessly.' },
    { de: 'Jede Stufe ergänzt nur ihren Teil.', en: 'Each level only adds its own part.' },
    { de: '<code>super.preis()</code> ist hier die Version aus <code>Torte</code>. Die Deko steht außerhalb der Multiplikation.', en: '<code>super.preis()</code> is the version from <code>Torte</code> here. The decoration is outside the multiplication.' },
    { de: 'Zur Laufzeit wird die Methode des echten Objekts ausgeführt. Neue Tortenarten brauchen hier keine Änderung.', en: 'At runtime the method of the real object is executed. New kinds of cake need no change here.' }],
  komplex: { de: 'Kasse: ein Durchlauf durch den Korb.', en: 'Till: one pass through the basket.' },
  fallen: [
    { de: 'Schreibt man in <code>Torte</code> ein neues Attribut <code>preis</code>, gibt es zwei davon, und <code>Backware</code> benutzt weiter das alte.', en: 'If you write a new attribute <code>preis</code> in <code>Torte</code>, there are two of them, and <code>Backware</code> keeps using the old one.' }]
};
