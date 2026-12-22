const r = String.raw;
export default {
  titel: { de: 'Algorithmen und Schleifen', en: 'Algorithms and loops' }, quelle: 'Vorlesung 02: Schleifen',
  inhalt: [
    { bild: { de: 'Ein <b>Algorithmus</b> ist ein Rezept: eindeutige Schritte, endlich viele, und bei gleichen Zutaten kommt derselbe Kuchen heraus. Eine <b>Schleife</b> ist die Zeile „rühren, bis der Teig glatt ist“.', en: 'An <b>algorithm</b> is a recipe: unambiguous steps, finitely many, and the same ingredients give the same cake. A <b>loop</b> is the line “stir until the batter is smooth”.' } },
    { h: { de: 'Eigenschaften eines Algorithmus', en: 'Properties of an algorithm' } },
    { t: { de: `<table><tr><th>Begriff</th><th>Bedeutung</th></tr><tr><td>Finitheit</td><td>in endlichem Text beschreibbar</td></tr><tr><td>Ausführbarkeit</td><td>jeder Schritt ist machbar</td></tr><tr><td>Dynamische Finitheit</td><td>braucht jederzeit nur endlich viel Speicher</td></tr><tr><td>Terminierung</td><td>endet nach endlich vielen Schritten</td></tr><tr><td>Determiniertheit</td><td>gleiche Eingabe, gleiches <b>Ergebnis</b></td></tr><tr><td>Determinismus</td><td>der nächste <b>Schritt</b> steht immer eindeutig fest</td></tr></table>`,
      en: `<table><tr><th>Term</th><th>Meaning</th></tr><tr><td>Finitheit (finiteness)</td><td>describable in finite text</td></tr><tr><td>Ausführbarkeit (executability)</td><td>every step can be carried out</td></tr><tr><td>Dynamische Finitheit</td><td>needs only finite memory at any time</td></tr><tr><td>Terminierung (termination)</td><td>ends after finitely many steps</td></tr><tr><td>Determiniertheit</td><td>same input, same <b>result</b></td></tr><tr><td>Determinismus</td><td>the next <b>step</b> is always uniquely defined</td></tr></table>` } },
    { h: { de: 'Die drei Schleifen', en: 'The three loops' } },
    { t: { de: '<ul><li><code>while (B) { … }</code> prüft <b>vorher</b>. Null Durchläufe sind möglich.</li><li><code>do { … } while (B);</code> prüft <b>nachher</b>, also mindestens ein Durchlauf. Wie einmal probieren und dann entscheiden, ob Zucker fehlt.</li><li><code>for (Start; B; Schritt) { … }</code> passt, wenn die Anzahl feststeht oder der Zähler gebraucht wird.</li></ul>', en: '<ul><li><code>while (B) { … }</code> checks <b>before</b>. Zero passes are possible.</li><li><code>do { … } while (B);</code> checks <b>afterwards</b>, so at least one pass. Like tasting once and then deciding whether sugar is missing.</li><li><code>for (start; B; step) { … }</code> fits when the count is known or the counter is needed.</li></ul>' } },
    { h: { de: 'Quersumme Schritt für Schritt', en: 'Digit sum step by step' } },
    { t: { de: '<code>n % 10</code> liefert die letzte Ziffer, <code>n / 10</code> schneidet sie ab. Geben Sie unten eine eigene Zahl ein.', en: '<code>n % 10</code> gives the last digit, <code>n / 10</code> cuts it off. Enter your own number below.' } },
    { viz: 'quersumme' },
    { code: { quelle: r`class Main {
    public static void main(String[] args) {
        int n = 4711, q = 0;
        do {
            q += n % 10;   // letzte Ziffer dazu
            n /= 10;       // letzte Ziffer weg
        } while (n > 0);
        System.out.println(q);
    }
}`, ausgabe: '13' } },
    { falle: { de: 'Ein Semikolon direkt hinter dem Kopf, <code>while (n &gt; 0);</code>, ist eine leere Anweisung. Bei <code>n &gt; 0</code> läuft die Schleife endlos, ohne etwas zu tun. Und: <code>i &lt; n</code> ergibt n Durchläufe, <code>i &lt;= n</code> einen mehr.', en: 'A semicolon right after the header, <code>while (n &gt; 0);</code>, is an empty statement. With <code>n &gt; 0</code> the loop runs forever doing nothing. And: <code>i &lt; n</code> gives n passes, <code>i &lt;= n</code> one more.' } },
    { quiz: { quelle: r`class Main {
    public static void main(String[] args) {
        int s = 0;
        for (int i = 10; i > 0; i -= 3) {
            s += i;
        }
        System.out.println(s);
    }
}`, antwort: '22', de: 'i nimmt die Werte 10, 7, 4, 1 an. Bei -2 endet die Schleife. 10 + 7 + 4 + 1 = 22.', en: 'i takes the values 10, 7, 4, 1. At -2 the loop ends. 10 + 7 + 4 + 1 = 22.' } }],
  start: r`class Main {
    static int quersumme(int n) {
        int q = 0;
        while (n > 0) {
            q += n % 10;
            n /= 10;
        }
        return q;
    }

    public static void main(String[] args) {
        System.out.println(quersumme(4711));
        // Probieren Sie: 0, 9999, -12. Was passiert bei negativen Zahlen?
    }
}
`
};
