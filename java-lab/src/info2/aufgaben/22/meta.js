export default {
  titel: { de: 'Wer verträgt was?', en: 'Who can eat what?' }, thema: { de: 'HashMap mit HashSet', en: 'HashMap with HashSet' }, schwer: 3,
  text: {
    de: `<p>Für ein Gartenfest wird gesammelt, wer welche Zutat nicht verträgt. Zu jedem Gast gehört eine <b>Menge</b> von Zutaten.</p>
<ul><li><code>einladen(gast)</code>: Gast ohne Unverträglichkeit. Wer schon eingeladen ist, behält seine Angaben.</li><li><code>melde(gast, zutat)</code>: trägt eine Unverträglichkeit ein. Unbekannte Gäste sind damit auch eingeladen. Doppelte Meldungen zählen einmal.</li><li><code>darfEssen(gast, zutaten)</code>: <code>true</code>, wenn der Gast eingeladen ist und keine der Zutaten auf seiner Liste steht.</li><li><code>fuerAlle(zutaten)</code>: <code>true</code>, wenn <b>jeder</b> eingeladene Gast es essen darf.</li><li><code>haeufig()</code>: Menge aller Zutaten, die <b>mindestens zwei</b> Gäste nicht vertragen.</li></ul>`,
    en: `<p>For a garden party we collect who cannot tolerate which ingredient. Each guest has a <b>set</b> of ingredients.</p>
<ul><li><code>einladen(gast)</code>: a guest without intolerances. Whoever is already invited keeps their entries.</li><li><code>melde(gast, zutat)</code>: enters an intolerance. Unknown guests are invited by this too. Duplicate reports count once.</li><li><code>darfEssen(gast, zutaten)</code>: <code>true</code> if the guest is invited and none of the ingredients is on their list.</li><li><code>fuerAlle(zutaten)</code>: <code>true</code> if <b>every</b> invited guest may eat it.</li><li><code>haeufig()</code>: the set of all ingredients that <b>at least two</b> guests cannot tolerate.</li></ul>` },
  hinweise: [
    { de: 'Der passende Typ: <code>HashMap&lt;String, HashSet&lt;String&gt;&gt;</code>. Für jeden Gast braucht es ein eigenes <code>new HashSet&lt;&gt;()</code>.', en: 'The right type: <code>HashMap&lt;String, HashSet&lt;String&gt;&gt;</code>. Every guest needs their own <code>new HashSet&lt;&gt;()</code>.' },
    { de: '<code>melde</code> ruft zuerst <code>einladen</code> auf. Danach ist sicher eine Menge da: <code>get(gast).add(zutat)</code>.', en: '<code>melde</code> calls <code>einladen</code> first. After that there is certainly a set: <code>get(gast).add(zutat)</code>.' },
    { de: '<code>haeufig</code> mit zwei Mengen: „einmal gesehen“ und „mehrfach“. <code>add</code> liefert <code>false</code>, wenn etwas schon drin war.', en: '<code>haeufig</code> with two sets: “seen once” and “several times”. <code>add</code> returns <code>false</code> if something was already in it.' }],
  erkl: [
    { de: 'Ohne diese Frage würde <code>put</code> die alten Angaben durch eine leere Menge ersetzen.', en: 'Without this question <code>put</code> would replace the old entries with an empty set.' },
    { de: '<code>get</code> liefert die Menge selbst, keine Kopie. Deshalb wirkt <code>add</code> direkt.', en: '<code>get</code> returns the set itself, not a copy. So <code>add</code> takes effect directly.' },
    { de: 'Ein Treffer genügt für Nein. Für Ja müssen alle Zutaten geprüft sein, deshalb steht <code>return true</code> hinter der Schleife.', en: 'One hit is enough for no. For yes all ingredients must be checked, so <code>return true</code> comes after the loop.' },
    { de: 'Gleiches Muster, eine Ebene höher. Ohne Gäste bleibt es bei <code>true</code>.', en: 'The same pattern, one level up. Without guests it stays <code>true</code>.' },
    { de: 'Innere Schleife: alle Zutaten dieses einen Gastes.', en: 'Inner loop: all ingredients of this one guest.' },
    { de: '<code>add</code> meldet <code>false</code>, wenn die Zutat schon von einem anderen Gast kam. Innerhalb eines Gastes ist sie eindeutig.', en: '<code>add</code> reports <code>false</code> if the ingredient already came from another guest. Within one guest it is unique.' }],
  komplex: { de: '<code>darfEssen</code>: eine schnelle Suche je Zutat. <code>haeufig</code>: jede Meldung wird einmal angefasst.', en: '<code>darfEssen</code>: one quick lookup per ingredient. <code>haeufig</code>: every report is touched once.' },
  fallen: [
    { de: 'Verlassen Sie sich nie auf eine Reihenfolge: <code>HashSet</code> und <code>HashMap</code> haben keine bestimmte.', en: 'Never rely on an order: <code>HashSet</code> and <code>HashMap</code> do not have a particular one.' }]
};
