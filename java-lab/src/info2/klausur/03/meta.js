export default {
  art: 'code', titel: { de: 'Klassenhierarchie: Verleih für Backgeräte', en: 'Class hierarchy: baking equipment rental' }, thema: { de: 'abstract, interface, Comparable', en: 'abstract, interface, Comparable' }, minuten: 25, punkte: 20,
  text: {
    de: `<p>Ein Verleih vermietet Backgeräte. Alle Beträge sind ganze Cent. Das Interface <code>Verleihbar</code> ist fertig.</p>
<p><b>a) (12 Punkte)</b> Vervollständigen Sie die Klassen. Fehlende Attribute und Methoden legen Sie selbst an.</p>
<ul><li><code>Geraet</code> (abstrakt): <code>miete(tage)</code> kostet den Tagespreis je Tag, wobei <b>jeder siebte Tag</b> gratis ist. Weniger als 1 Tag: <code>IllegalArgumentException</code> mit der übergebenen Zahl im Text, zum Beispiel <code>Tage: 0</code>. Unterklassen müssen <code>kaution()</code> ausfüllen.</li><li><code>Ofen(name, tagespreis, kilowatt)</code>: einmalig 1500 Cent Lieferung zusätzlich zur Miete. Kaution 4000 Cent je Kilowatt.</li><li><code>Formenset(name, tagespreis, stueck)</code>: Der Tagespreis gilt <b>pro Stück</b>. Kaution 200 Cent je Stück.</li><li>Natürliche Ordnung (<code>compareTo</code>): kleinere Kaution zuerst, bei Gleichstand alphabetisch nach Name.</li></ul>
<p><b>b) (8 Punkte)</b> Schreiben Sie in <code>Verleih</code>:</p>
<ul><li><code>guenstigstes(liste, tage)</code>: Gerät mit der kleinsten Miete, bei Gleichstand das erste. Leere Liste: <code>null</code>.</li><li><code>aushang(liste, tage)</code>: Texte wie <code>Ofen XL: 4500</code> (Name und Miete) in natürlicher Ordnung. Die übergebene Liste bleibt unverändert.</li></ul>
<p><code>Verleih</code> darf die Unterklassen nicht kennen.</p>`,
    en: `<p>A shop rents out baking equipment. All amounts are whole cents. The interface <code>Verleihbar</code> is finished.</p>
<p><b>a) (12 points)</b> Complete the classes. Add missing attributes and methods yourself.</p>
<ul><li><code>Geraet</code> (abstract): <code>miete(tage)</code> costs the daily price per day, with <b>every seventh day</b> free. Fewer than 1 day: <code>IllegalArgumentException</code> with the passed number in the text, for example <code>Tage: 0</code>. Subclasses have to fill in <code>kaution()</code> (deposit).</li><li><code>Ofen(name, tagespreis, kilowatt)</code>: 1500 cents delivery once on top of the rent. Deposit 4000 cents per kilowatt.</li><li><code>Formenset(name, tagespreis, stueck)</code>: the daily price is <b>per piece</b>. Deposit 200 cents per piece.</li><li>Natural order (<code>compareTo</code>): smaller deposit first, for ties alphabetically by name.</li></ul>
<p><b>b) (8 points)</b> Write in <code>Verleih</code>:</p>
<ul><li><code>guenstigstes(liste, tage)</code>: the item with the lowest rent, the first one for ties. Empty list: <code>null</code>.</li><li><code>aushang(liste, tage)</code>: texts such as <code>Ofen XL: 4500</code> (name and rent) in natural order. The passed list stays unchanged.</li></ul>
<p><code>Verleih</code> must not know the subclasses.</p>` },
  hinweise: [
    { de: 'Schreiben Sie die gemeinsame Rechnung nur einmal in <code>Geraet</code>. Die Unterklassen rufen sie mit <code>super.miete(tage)</code> auf.', en: 'Write the common calculation only once in <code>Geraet</code>. The subclasses call it with <code>super.miete(tage)</code>.' },
    { de: 'Gratis sind <code>tage / 7</code> Tage. Die Prüfung mit der Exception gehört ebenfalls in <code>Geraet</code>, dann gilt sie für alle.', en: 'Free are <code>tage / 7</code> days. The check with the exception belongs in <code>Geraet</code> too, then it applies to all.' },
    { de: '<code>compareTo</code>: erst <code>kaution()</code> vergleichen, sonst <code>name.compareTo(o.name)</code>. In <code>aushang</code> eine Kopie mit <code>addAll</code> füllen und <code>Collections.sort</code> auf die Kopie anwenden.', en: '<code>compareTo</code>: compare <code>kaution()</code> first, otherwise <code>name.compareTo(o.name)</code>. In <code>aushang</code> fill a copy with <code>addAll</code> and apply <code>Collections.sort</code> to the copy.' }],
  verbote: [{ muster: '\\binstanceof\\b', de: 'Kein instanceof.', en: 'No instanceof.' }, { muster: '\\b(Ofen|Formenset)\\b', in: ['guenstigstes', 'aushang'], de: 'Verleih kennt nur Geraet.', en: 'Verleih only knows Geraet.' }],
  erkl: [
    { de: 'Die Prüfung steht nur hier. Alle Unterklassen kommen über <code>super.miete</code> daran vorbei.', en: 'The check is only here. All subclasses pass through it via <code>super.miete</code>.' },
    { de: 'Ganzzahldivision: 6 / 7 ist 0, 14 / 7 ist 2.', en: 'Integer division: 6 / 7 is 0, 14 / 7 is 2.' },
    { de: '<code>kaution()</code> ist hier noch abstrakt. Ausgeführt wird die Version des echten Objekts.', en: '<code>kaution()</code> is still abstract here. The version of the real object is executed.' },
    { de: '<code>String</code> ist selbst <code>Comparable</code>, also kann man die Arbeit weitergeben.', en: '<code>String</code> is itself <code>Comparable</code>, so the work can be passed on.' },
    { de: 'Aufschlag einmal pro Miete, außerhalb der Rechnung je Tag. <code>public</code> ist Pflicht, weil die Methode aus einem Interface stammt.', en: 'The surcharge comes once per rental, outside the daily calculation. <code>public</code> is required because the method comes from an interface.' },
    { de: 'Gleiche Rechnung, danach mal Stückzahl.', en: 'The same calculation, then times the number of pieces.' },
    { de: 'Echtes <code>&lt;</code>: Bei Gleichstand bleibt das erste.', en: 'Strict <code>&lt;</code>: for ties the first one stays.' },
    { de: 'Sortiert wird die Kopie, mit <code>compareTo</code> aus Teil a.', en: 'The copy is sorted, using <code>compareTo</code> from part a.' }],
  komplex: { de: '<code>guenstigstes</code>: ein Durchlauf. <code>aushang</code>: sortieren, dann ein Durchlauf.', en: '<code>guenstigstes</code>: one pass. <code>aushang</code>: sort, then one pass.' },
  fallen: [
    { de: 'Vergisst man <code>super.</code> in <code>super.miete(tage)</code>, ruft sich die Methode endlos selbst auf.', en: 'If you forget <code>super.</code> in <code>super.miete(tage)</code>, the method calls itself endlessly.' }]
};
