const r = String.raw;
export default {
  titel: { de: 'Verzweigungen und Logik', en: 'Branches and logic' }, quelle: 'Vorlesung 03: Verzweigungen und logische Operatoren',
  inhalt: [
    { bild: { de: 'Vor dem Gießen fragt man: „Ist die Orchidee da <b>und</b> ist die Erde trocken?“ Ist gar keine Orchidee da, prüft niemand mehr die Erde. Genau das ist <b>Short-Circuit</b>.', en: 'Before watering you ask: “Is the orchid there <b>and</b> is the soil dry?” If there is no orchid, nobody checks the soil. That is <b>short-circuit</b> evaluation.' } },
    { h: { de: 'if, else if, else', en: 'if, else if, else' } },
    { t: { de: 'Die Zweige werden von oben nach unten geprüft, der <b>erste</b> passende gewinnt. Darum gehört bei Notengrenzen <code>&gt;= 58</code> vor <code>&gt;= 50</code>. Hinter <code>if</code> steht genau eine Anweisung oder ein Block, also immer <code>{ }</code> setzen. Eine „if-Schleife“ gibt es nicht.', en: 'Branches are checked from top to bottom and the <b>first</b> match wins. So for grade limits <code>&gt;= 58</code> must come before <code>&gt;= 50</code>. After <code>if</code> comes exactly one statement or a block, so always write <code>{ }</code>. There is no such thing as an “if loop”.' } },
    { h: { de: 'Logische Operatoren', en: 'Logical operators' } },
    { t: { de: '<table><tr><th>Operator</th><th>Bedeutung</th><th>rechte Seite</th></tr><tr><td><code>&amp;&amp;</code></td><td>und</td><td>nur wenn links <code>true</code></td></tr><tr><td><code>||</code></td><td>oder (auch beide)</td><td>nur wenn links <code>false</code></td></tr><tr><td><code>&amp;</code> <code>|</code></td><td>und, oder</td><td>immer</td></tr><tr><td><code>^</code></td><td>entweder oder</td><td>immer</td></tr><tr><td><code>!</code></td><td>nicht</td><td></td></tr></table><p>Das Gegenteil von <code>a &lt; b</code> ist <code>a &gt;= b</code>. De Morgan: <code>!(a &amp;&amp; b)</code> ist <code>!a || !b</code>.</p>', en: '<table><tr><th>Operator</th><th>Meaning</th><th>right side</th></tr><tr><td><code>&amp;&amp;</code></td><td>and</td><td>only if left is <code>true</code></td></tr><tr><td><code>||</code></td><td>or (also both)</td><td>only if left is <code>false</code></td></tr><tr><td><code>&amp;</code> <code>|</code></td><td>and, or</td><td>always</td></tr><tr><td><code>^</code></td><td>exclusive or</td><td>always</td></tr><tr><td><code>!</code></td><td>not</td><td></td></tr></table><p>The opposite of <code>a &lt; b</code> is <code>a &gt;= b</code>. De Morgan: <code>!(a &amp;&amp; b)</code> is <code>!a || !b</code>.</p>' } },
    { viz: 'shortcircuit' },
    { code: { quelle: r`class Main {
    public static void main(String[] args) {
        int a = 3;
        // Ohne den ersten Teil: Division durch 0
        boolean ok = (a != 3) && (50 / (a - 3) + 5 < 0);
        System.out.println(ok);

        int taste = 1;
        switch (taste) {
            case 1: System.out.println("Service");
            case 2: System.out.println("Bestellung"); break;
            default: System.out.println("ungueltig");
        }
    }
}`, ausgabe: 'false\nService\nBestellung' } },
    { t: { de: 'Beim <code>switch</code> fehlt nach <code>case 1</code> das <code>break</code>. Deshalb läuft <code>case 2</code> mit (Fall-through).', en: 'In the <code>switch</code> the <code>break</code> after <code>case 1</code> is missing, so <code>case 2</code> runs too (fall-through).' } },
    { falle: { de: 'Variablen gelten nur in ihrem Block <code>{ }</code>. Was im <code>if</code> deklariert wurde, kennt der Code danach nicht: Compilerfehler. Und <code>if (b = true)</code> weist zu, statt zu vergleichen.', en: 'Variables only live in their block <code>{ }</code>. Code after an <code>if</code> does not know what was declared inside it: compile error. And <code>if (b = true)</code> assigns instead of comparing.' } },
    { quiz: { quelle: r`class Main {
    public static void main(String[] args) {
        int x = 5;
        if (x > 3 || x++ > 0) x += 10;
        if (x > 3 | x++ > 0) x += 100;
        System.out.println(x);
    }
}`, antwort: '116', de: 'Erste Zeile: links ist true, <code>x++</code> wird übersprungen, x = 15. Zweite Zeile: <code>|</code> wertet beide Seiten aus, x = 16, dann + 100.', en: 'First line: left is true, <code>x++</code> is skipped, x = 15. Second line: <code>|</code> evaluates both sides, x = 16, then + 100.' } }],
  start: r`class Main {
    static String note(int punkte) {
        if (punkte >= 91) {
            return "sehr gut";
        } else if (punkte >= 75) {
            return "gut";
        } else if (punkte >= 58) {
            return "befriedigend";
        } else if (punkte >= 50) {
            return "ausreichend";
        }
        return "nicht ausreichend";
    }

    public static void main(String[] args) {
        int[] tests = {100, 91, 90, 58, 57, 50, 49};
        for (int p : tests) {
            System.out.println(p + " = " + note(p));
        }
        // Vertauschen Sie >= 58 und >= 50. Welche Note verschwindet?
    }
}
`
};
