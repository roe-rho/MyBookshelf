export default {
  titel: { de: 'Reicht der Vorrat?', en: 'Is there enough in stock?' }, thema: { de: 'HashMap', en: 'HashMap' }, schwer: 2,
  text: {
    de: `<p>Eine Speisekammer merkt sich zu jeder Zutat die Menge in Gramm. Rezepte sind ebenfalls eine <code>HashMap</code> von Zutat zu Menge (immer mindestens 1).</p>
<ul><li><code>einlagern(zutat, gramm)</code>: erhöht die Menge. Werte unter 1 werden ignoriert.</li><li><code>bestand(zutat)</code>: vorhandene Gramm, bei unbekannter Zutat 0.</li><li><code>koche(rezept)</code>: Ist <b>alles</b> ausreichend da, wird es abgezogen und das Ergebnis ist <code>true</code>. Fehlt etwas, ändert sich <b>gar nichts</b>. Zutaten mit 0 Gramm verschwinden aus der Kammer.</li><li><code>einkauf(rezept)</code>: neue <code>HashMap</code> mit genau den fehlenden Mengen.</li><li><code>sorten()</code>: Anzahl verschiedener Zutaten in der Kammer.</li></ul>`,
    en: `<p>A pantry remembers the amount in grams for each ingredient. Recipes are also a <code>HashMap</code> from ingredient to amount (always at least 1).</p>
<ul><li><code>einlagern(zutat, gramm)</code>: increases the amount. Values below 1 are ignored.</li><li><code>bestand(zutat)</code>: grams in stock, 0 for an unknown ingredient.</li><li><code>koche(rezept)</code>: if there is enough of <b>everything</b>, it is subtracted and the result is <code>true</code>. If something is missing, <b>nothing at all</b> changes. Ingredients with 0 grams disappear from the pantry.</li><li><code>einkauf(rezept)</code>: a new <code>HashMap</code> with exactly the missing amounts.</li><li><code>sorten()</code>: number of different ingredients in the pantry.</li></ul>` },
  hinweise: [
    { de: 'Beginnen Sie mit <code>bestand</code>. Danach braucht keine andere Methode mehr an fehlende Schlüssel zu denken.', en: 'Start with <code>bestand</code>. After that no other method has to think about missing keys.' },
    { de: '<code>get</code> liefert bei unbekanntem Schlüssel <code>null</code>. Vorher mit <code>containsKey</code> fragen. Alle Schlüssel gibt <code>keySet()</code>.', en: '<code>get</code> returns <code>null</code> for an unknown key. Ask with <code>containsKey</code> first. <code>keySet()</code> gives all keys.' },
    { de: '<code>koche</code> in zwei Schritten: erst prüfen, ob <code>einkauf(rezept)</code> leer ist, dann in einer zweiten Schleife abziehen.', en: '<code>koche</code> in two steps: first check whether <code>einkauf(rezept)</code> is empty, then subtract in a second loop.' }],
  erkl: [
    { de: '<code>put</code> ersetzt den alten Wert. Deshalb erst alten Bestand holen und addieren.', en: '<code>put</code> replaces the old value. So fetch the old stock first and add.' },
    { de: 'Ohne diese Zeile wäre <code>get</code> hier <code>null</code>, und <code>null</code> lässt sich nicht in <code>int</code> umwandeln: <code>NullPointerException</code>.', en: 'Without this line <code>get</code> would be <code>null</code> here, and <code>null</code> cannot be turned into an <code>int</code>: <code>NullPointerException</code>.' },
    { de: 'Erst vollständig prüfen. Bis hierhin wurde nichts verändert.', en: 'Check everything first. Nothing has been changed up to here.' },
    { de: 'Durchlaufen werden die Schlüssel des Rezepts, nicht die der Kammer.', en: 'We go through the keys of the recipe, not of the pantry.' },
    { de: 'Entfernt Schlüssel und Wert. Geändert wird <code>vorrat</code>, nicht das durchlaufene <code>rezept</code>.', en: 'Removes key and value. <code>vorrat</code> is changed, not the <code>rezept</code> we loop over.' },
    { de: 'Positiv heißt: Es fehlt etwas.', en: 'Positive means: something is missing.' }],
  komplex: { de: 'Je Zutat des Rezepts ein schneller Zugriff. Wie voll die Kammer ist, spielt kaum eine Rolle.', en: 'One quick access per ingredient of the recipe. How full the pantry is hardly matters.' },
  fallen: [
    { de: 'Prüfen und Abziehen in <b>einer</b> Schleife: Fehlt erst die letzte Zutat, sind die anderen schon weg.', en: 'Checking and subtracting in <b>one</b> loop: if only the last ingredient is missing, the others are already gone.' }]
};
