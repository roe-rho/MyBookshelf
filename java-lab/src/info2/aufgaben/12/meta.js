export default {
  titel: { de: 'Was darf noch in die Theke?', en: 'What may stay on the counter?' }, thema: { de: 'Interfaces, instanceof', en: 'Interfaces, instanceof' }, schwer: 3,
  text: {
    de: `<p>In einer Bäckerei liegen sehr verschiedene Dinge. Zwei Interfaces beschreiben, was sie <b>können</b>:</p>
<ul><li><code>Verkaeuflich</code> mit <code>int preis()</code> in Cent</li><li><code>Verderblich</code> mit <code>boolean istFrisch(int tag)</code></li></ul>
<p>Schreiben Sie die Klassen <code>Brot(preis, gebackenAm)</code> (beides; frisch vom Backtag bis einschließlich 2 Tage danach), <code>Kerze(preis)</code> (nur verkäuflich) und <code>Teigprobe(haltbarBis)</code> (nur verderblich, bis einschließlich <code>haltbarBis</code>). Die nötigen Attribute legen Sie selbst an.</p>
<ul><li><code>Theke.wert(ware, tag)</code>: Summe der Preise. Verderbliche Ware zählt nur, wenn sie frisch ist.</li><li><code>Theke.entsorge(alles, tag)</code>: entfernt alles Verderbliche, das nicht mehr frisch ist, und liefert die Anzahl. In der Liste können beliebige Objekte liegen.</li></ul>
<p><code>Theke</code> darf nur die Interfaces kennen, nicht <code>Brot</code>, <code>Kerze</code> oder <code>Teigprobe</code>.</p>`,
    en: `<p>Very different things lie in a bakery. Two interfaces describe what they <b>can do</b>:</p>
<ul><li><code>Verkaeuflich</code> (sellable) with <code>int preis()</code> in cents</li><li><code>Verderblich</code> (perishable) with <code>boolean istFrisch(int tag)</code></li></ul>
<p>Write the classes <code>Brot(preis, gebackenAm)</code> (both; fresh from the baking day up to and including 2 days later), <code>Kerze(preis)</code> (only sellable) and <code>Teigprobe(haltbarBis)</code> (only perishable, up to and including <code>haltbarBis</code>). Add the attributes you need yourself.</p>
<ul><li><code>Theke.wert(ware, tag)</code>: sum of the prices. Perishable goods only count if they are fresh.</li><li><code>Theke.entsorge(alles, tag)</code>: removes everything perishable that is no longer fresh and returns the count. The list can hold any objects.</li></ul>
<p><code>Theke</code> may only know the interfaces, not <code>Brot</code>, <code>Kerze</code> or <code>Teigprobe</code>.</p>` },
  verbote: [{ muster: '\\b(Brot|Kerze|Teigprobe)\\b', in: ['wert', 'entsorge'], de: 'Theke kennt nur die Interfaces.', en: 'Theke only knows the interfaces.' }],
  hinweise: [
    { de: 'Eine Klasse kann mehrere Interfaces haben: <code>class Brot implements Verkaeuflich, Verderblich</code>. Die Methoden müssen <code>public</code> sein.', en: 'A class can have several interfaces: <code>class Brot implements Verkaeuflich, Verderblich</code>. The methods have to be <code>public</code>.' },
    { de: '<code>instanceof</code> funktioniert auch mit Interfaces. Danach casten: <code>((Verderblich) o).istFrisch(tag)</code>.', en: '<code>instanceof</code> works with interfaces too. Then cast: <code>((Verderblich) o).istFrisch(tag)</code>.' },
    { de: 'Beim Entfernen mit Index rücken alle dahinter nach vorne. Laufen Sie deshalb von hinten nach vorne.', en: 'When removing by index everything behind it moves forward. So walk from back to front.' }],
  erkl: [
    { de: 'Zwei Interfaces sind erlaubt, zwei Oberklassen nicht.', en: 'Two interfaces are allowed, two superclasses are not.' },
    { de: 'Auch vor dem Backtag ist das Brot nicht frisch, es existiert noch gar nicht.', en: 'Before the baking day the bread is not fresh either, it does not even exist yet.' },
    { de: 'Das Interface als Typ der Liste: Beim Hinzufügen prüft schon der Compiler, dass jedes Objekt einen Preis hat.', en: 'The interface as the type of the list: when adding, the compiler already checks that every object has a price.' },
    { de: 'Kein Cast nötig, <code>preis()</code> ist garantiert.', en: 'No cast needed, <code>preis()</code> is guaranteed.' },
    { de: 'Von hinten: Was nachrückt, ist schon geprüft.', en: 'From the back: whatever moves up has already been checked.' },
    { de: 'Erst fragen, dann casten. Bei allem Unverderblichen hört <code>&amp;&amp;</code> sofort auf.', en: 'Ask first, then cast. For everything non-perishable <code>&amp;&amp;</code> stops at once.' }],
  komplex: { de: 'Je ein Durchlauf durch die Liste. Beim Entfernen rücken die Elemente dahinter nach.', en: 'One pass through the list each. When removing, the elements behind move up.' },
  fallen: [
    { de: 'Vorwärts mit <code>i++</code> entfernt: Nach <code>remove(i)</code> steht das nächste Element auf Platz i und wird übersprungen.', en: 'Removing forwards with <code>i++</code>: after <code>remove(i)</code> the next element is at place i and gets skipped.' }]
};
