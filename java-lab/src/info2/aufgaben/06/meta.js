export default {
  titel: { de: 'Stammbaum der Orchideen', en: 'Orchid family tree' }, thema: { de: 'Objekte kennen Objekte', en: 'Objects knowing objects' }, schwer: 3,
  text: {
    de: `<p>Orchideen werden aus Ablegern gezogen. Jede <code>Orchidee</code> kennt ihre Mutterpflanze. Bei gekauften Pflanzen ist die Mutter <code>null</code>.</p>
<ul><li><code>generation()</code>: gekaufte Pflanze 0, ihr Ableger 1, dessen Ableger 2 …</li><li><code>urahnin()</code>: die gekaufte Pflanze ganz am Anfang. Bei einer gekauften Pflanze ist es sie selbst.</li><li><code>stammtVon(o)</code>: <code>true</code>, wenn o Mutter, Großmutter, … ist. Niemand stammt von sich selbst ab. <code>null</code> ergibt <code>false</code>.</li><li><code>naechsteGemeinsame(o)</code>: die jüngste Pflanze, die auf beiden Linien liegt. Die beiden Pflanzen selbst zählen mit. Gibt es keine, ist es <code>null</code>. o ist nie <code>null</code>.</li></ul>
<p>Es kommt auf das <b>Objekt</b> an, nicht auf den Namen: Zwei verschiedene Pflanzen dürfen gleich heißen.</p>`,
    en: `<p>Orchids are grown from cuttings. Each <code>Orchidee</code> knows its mother plant. For bought plants the mother is <code>null</code>.</p>
<ul><li><code>generation()</code>: bought plant 0, its cutting 1, the cutting of that 2 …</li><li><code>urahnin()</code>: the bought plant at the very start. For a bought plant it is the plant itself.</li><li><code>stammtVon(o)</code>: <code>true</code> if o is the mother, grandmother, … Nobody descends from themselves. <code>null</code> gives <code>false</code>.</li><li><code>naechsteGemeinsame(o)</code>: the youngest plant that lies on both lines. The two plants themselves count. If there is none, it is <code>null</code>. o is never <code>null</code>.</li></ul>
<p>What matters is the <b>object</b>, not the name: two different plants may have the same name.</p>` },
  hinweise: [
    { de: 'Alle vier Methoden laufen dieselbe Kette entlang: <code>p = p.mutter</code>, bis <code>null</code> kommt.', en: 'All four methods walk along the same chain: <code>p = p.mutter</code> until <code>null</code> comes.' },
    { de: 'Bei <code>stammtVon</code> beginnt die Suche bei der Mutter, nicht bei <code>this</code>. Verglichen wird mit <code>==</code>.', en: 'For <code>stammtVon</code> the search starts at the mother, not at <code>this</code>. Compare with <code>==</code>.' },
    { de: '<code>naechsteGemeinsame</code>: Gehen Sie von <code>this</code> aus nach oben. Die erste Pflanze, die o selbst ist oder von der o abstammt, ist die Lösung.', en: '<code>naechsteGemeinsame</code>: walk up from <code>this</code>. The first plant that is o itself or that o descends from is the solution.' }],
  erkl: [
    { de: 'Eine Klasse darf ein Attribut vom eigenen Typ haben. Es verweist auf die Mutter.', en: 'A class may have an attribute of its own type. It refers to the mother.' },
    { de: 'Dieselbe Methode, aber auf einem <b>anderen Objekt</b>. Basisfall ist die gekaufte Pflanze.', en: 'The same method, but on a <b>different object</b>. The base case is the bought plant.' },
    { de: 'Start bei der Pflanze selbst, falls sie schon die Urahnin ist.', en: 'Start at the plant itself in case it is already the first one.' },
    { de: 'Start bei der Mutter: Niemand stammt von sich selbst ab.', en: 'Start at the mother: nobody descends from themselves.' },
    { de: '<code>==</code> prüft, ob es <b>dasselbe Objekt</b> ist. Genau das ist hier gefragt.', en: '<code>==</code> checks whether it is <b>the same object</b>. That is exactly the question here.' },
    { de: 'Von unten nach oben gesucht, ist der erste Treffer der jüngste. Die Methode von oben wird wiederverwendet.', en: 'Searching from the bottom up, the first hit is the youngest. The method above is reused.' },
    { de: 'Beide Linien sind zu Ende, ohne sich zu treffen.', en: 'Both lines ended without meeting.' }],
  komplex: { de: 'Die ersten drei gehen einmal die Linie entlang. Die letzte läuft für jede eigene Ahnin die andere Linie ab.', en: 'The first three walk along the line once. The last walks the other line for each of its own ancestors.' },
  fallen: [
    { de: '<code>while (p != null) p = p.mutter; return p;</code> geht einen Schritt zu weit und liefert immer <code>null</code>.', en: '<code>while (p != null) p = p.mutter; return p;</code> goes one step too far and always returns <code>null</code>.' }]
};
