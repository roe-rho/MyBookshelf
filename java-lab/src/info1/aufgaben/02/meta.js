export default {
  titel: { de: 'Muffinblech rotieren (in-place)', en: 'Rotate the muffin tray (in place)' }, thema: { de: 'Arrays, Indizes', en: 'Arrays, indexes' }, schwer: 2,
  text: {
    de: `<p>Ein Blech Muffins dreht sich im Ofen: Jeder Muffin rückt um <code>k</code> Plätze nach rechts, wer hinten herausfällt, kommt vorne wieder herein.</p>
<p>Schreiben Sie <code>static void rotiere(int[] a, int k)</code>. Beispiel: <code>{1,2,3,4,5}</code> mit <code>k = 2</code> wird zu <code>{4,5,1,2,3}</code>.</p>
<ul><li>Negatives <code>k</code> dreht nach links. <code>k</code> darf jeder <code>int</code>-Wert sein.</li><li><b>In-place:</b> kein zweites Array.</li><li>Jeder Muffin wird höchstens zweimal bewegt, egal wie groß <code>k</code> ist.</li><li><code>null</code> und leere Arrays bleiben ohne Exception unverändert.</li></ul>`,
    en: `<p>A tray of muffins turns in the oven: every muffin moves <code>k</code> places to the right, and whatever falls off the end re-enters at the front.</p>
<p>Write <code>static void rotiere(int[] a, int k)</code>. Example: <code>{1,2,3,4,5}</code> with <code>k = 2</code> becomes <code>{4,5,1,2,3}</code>.</p>
<ul><li>Negative <code>k</code> rotates left. <code>k</code> may be any <code>int</code> value.</li><li><b>In place:</b> no second array.</li><li>Each muffin is moved at most twice, however large <code>k</code> is.</li><li><code>null</code> and empty arrays stay unchanged and must not throw.</li></ul>` },
  verbote: [{ muster: '\\bnew\\s+int\\b|\\.clone\\s*\\(|arraycopy|copyOf', in: ['rotiere'], de: 'Kein zweites Array (new int[], clone, copyOf, arraycopy).', en: 'No second array (new int[], clone, copyOf, arraycopy).' }],
  hinweise: [
    { de: 'Was passiert, wenn Sie das ganze Blech einmal umdrehen? Die richtigen Muffins liegen dann schon in der richtigen Hälfte, nur in falscher Reihenfolge.', en: 'What happens if you reverse the whole tray once? The right muffins are already in the right part, just in the wrong order.' },
    { de: 'Eine Hilfsmethode <code>kehreUm(a, links, rechts)</code> mit zwei Indizes, die aufeinander zulaufen, reicht. Rufen Sie sie dreimal auf.', en: 'One helper <code>kehreUm(a, links, rechts)</code> with two indexes moving towards each other is enough. Call it three times.' },
    { de: 'In Java ist <code>-1 % 5</code> gleich -1. Normieren Sie mit <code>(k % n + n) % n</code>. Bei <code>n = 0</code> wäre das eine Division durch 0, also vorher abfangen.', en: 'In Java <code>-1 % 5</code> is -1. Normalise with <code>(k % n + n) % n</code>. With <code>n = 0</code> that divides by zero, so handle it first.' }],
  erkl: [
    { de: '<code>null</code>, leer oder ein Element: nichts zu tun. Die Reihenfolge der Prüfungen ist wichtig (Short-Circuit).', en: '<code>null</code>, empty or one element: nothing to do. The order of the checks matters (short circuit).' },
    { de: 'Bringt jedes k in den Bereich 0 bis n-1. <code>Math.abs(k)</code> wäre falsch: Es verliert die Richtung.', en: 'Maps any k into 0 to n-1. <code>Math.abs(k)</code> would be wrong: it loses the direction.' },
    { de: 'Alles umkehren: <code>5 4 3 2 1</code>.', en: 'Reverse everything: <code>5 4 3 2 1</code>.' },
    { de: 'Die ersten k umkehren: <code>4 5 | 3 2 1</code>. Bei k = 0 ist rechts = -1, die Schleife läuft nicht.', en: 'Reverse the first k: <code>4 5 | 3 2 1</code>. For k = 0 the right index is -1, so the loop does not run.' },
    { de: 'Den Rest umkehren: <code>4 5 1 2 3</code>.', en: 'Reverse the rest: <code>4 5 1 2 3</code>.' },
    { de: 'Bei ungerader Anzahl bleibt das mittlere Element einfach stehen.', en: 'With an odd count the middle element simply stays put.' },
    { de: 'Ringtausch mit einer Hilfsvariablen, der einzige zusätzliche Speicher.', en: 'Three-way swap with one helper variable, the only extra memory.' }],
  komplex: { de: 'Jedes Element wird höchstens zweimal bewegt, kein zusätzliches Array.', en: 'Each element moves at most twice, no extra array.' },
  fallen: [{ de: '<code>a = neuesArray;</code> in der Methode ändert nur die lokale Kopie der Referenz. Der Aufrufer merkt davon nichts.', en: '<code>a = newArray;</code> inside the method only changes the local copy of the reference. The caller never sees it.' }, { de: 'k-mal um eins schieben braucht n · k Schritte und wird bei großen Blechen viel zu langsam.', en: 'Shifting by one k times takes n · k steps, far too slow for big trays.' }]
};
