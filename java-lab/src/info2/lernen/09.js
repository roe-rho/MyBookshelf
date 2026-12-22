const r = String.raw;
export default {
  titel: { de: 'Exceptions', en: 'Exceptions' }, quelle: 'Vorlesung 09: Fehler abfangen und erzeugen',
  inhalt: [
    { bild: { de: 'Beim Backen brennt etwas an, der <b>Rauchmelder</b> geht los (<code>throw</code>). Der Backvorgang stoppt sofort, jemand Zuständiges reagiert (<code>catch</code>), und den <b>Ofen ausschalten</b> muss man in jedem Fall, ob es brannte oder nicht (<code>finally</code>).', en: 'Something burns while baking and the <b>smoke alarm</b> goes off (<code>throw</code>). Baking stops at once, someone responsible reacts (<code>catch</code>), and the <b>oven must be switched off</b> in any case, fire or not (<code>finally</code>).' } },
    { h: { de: 'Fehlerarten', en: 'Kinds of errors' } },
    { t: { de: '<table><tr><th>Art</th><th>Zeitpunkt</th><th>Beispiel</th></tr><tr><td>Syntaxfehler</td><td>Übersetzen</td><td>Semikolon fehlt</td></tr><tr><td>Laufzeitfehler</td><td>Laufzeit</td><td>Division durch 0</td></tr><tr><td>Logikfehler</td><td>Laufzeit, keine Meldung</td><td>falsche Formel</td></tr></table>', en: '<table><tr><th>Kind</th><th>When</th><th>Example</th></tr><tr><td>syntax error</td><td>compile time</td><td>missing semicolon</td></tr><tr><td>runtime error</td><td>runtime</td><td>division by 0</td></tr><tr><td>logic error</td><td>runtime, no message</td><td>wrong formula</td></tr></table>' } },
    { h: { de: 'Checked und unchecked', en: 'Checked and unchecked' } },
    { t: { de: '<table><tr><th></th><th>checked</th><th>unchecked</th></tr><tr><td>erbt von</td><td><code>Exception</code></td><td><code>RuntimeException</code></td></tr><tr><td>Ursache</td><td>äußere Umstände (Datei fehlt)</td><td>Programmierfehler (null, Index)</td></tr><tr><td>Compiler</td><td>verlangt <code>catch</code> oder <code>throws</code></td><td>verlangt nichts</td></tr></table><p><code>Error</code> (zum Beispiel <code>StackOverflowError</code>) meldet schwere Probleme der JVM. Laut Vorlesung fängt man sie nicht ab. Technisch ginge es, sinnvoll ist es fast nie.</p>', en: '<table><tr><th></th><th>checked</th><th>unchecked</th></tr><tr><td>inherits from</td><td><code>Exception</code></td><td><code>RuntimeException</code></td></tr><tr><td>cause</td><td>external circumstances (file missing)</td><td>programming mistake (null, index)</td></tr><tr><td>compiler</td><td>demands <code>catch</code> or <code>throws</code></td><td>demands nothing</td></tr></table><p><code>Error</code> (for example <code>StackOverflowError</code>) reports serious JVM problems. According to the lecture they are not caught. Technically it is possible, but it almost never makes sense.</p>' } },
    { h: { de: 'Der Weg durch try, catch, finally', en: 'The path through try, catch, finally' } },
    { viz: 'ausnahme' },
    { code: { quelle: r`class ZuHeissException extends Exception {
    ZuHeissException(int grad) { super(grad + " Grad sind zu viel"); }
}
class Ofen {
    static void heize(int grad) throws ZuHeissException {
        if (grad < 0) throw new IllegalArgumentException("negativ");
        if (grad > 250) throw new ZuHeissException(grad);
        System.out.println("heizt auf " + grad);
    }
}
class Main {
    public static void main(String[] args) {
        int[] tests = {180, 300, -5};
        for (int g : tests) {
            try {
                Ofen.heize(g);
                System.out.println("ok");
            } catch (ZuHeissException e) {
                System.out.println("Warnung: " + e.getMessage());
            } catch (RuntimeException e) {
                System.out.println(e);
            } finally {
                System.out.println("Ofen aus");
            }
        }
    }
}`, ausgabe: 'heizt auf 180\nok\nOfen aus\nWarnung: 300 Grad sind zu viel\nOfen aus\njava.lang.IllegalArgumentException: negativ\nOfen aus' } },
    { falle: { de: '<code>catch (Exception e)</code> <b>vor</b> <code>catch (ZuHeissException e)</code> ist ein Compilerfehler: Der zweite Block wäre nie erreichbar. Immer vom Speziellen zum Allgemeinen. Und <code>return</code> im <code>finally</code> verschluckt jede Exception.', en: '<code>catch (Exception e)</code> <b>before</b> <code>catch (ZuHeissException e)</code> is a compile error: the second block could never be reached. Always go from specific to general. And <code>return</code> inside <code>finally</code> swallows every exception.' } },
    { quiz: { quelle: r`class Main {
    static int f(String s) {
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return -1;
        } finally {
            System.out.print("F ");
        }
    }
    public static void main(String[] args) {
        System.out.println(f("12") + f("x"));
    }
}`, antwort: 'F F 11', de: '<code>finally</code> läuft auch bei <code>return</code>, beide Male vor der Rückkehr. Danach 12 + (-1) = 11.', en: '<code>finally</code> runs even with <code>return</code>, both times before returning. Then 12 + (-1) = 11.' } }],
  start: r`class Main {
    static void pruefeAlter(int alter) {
        if (alter < 0) {
            throw new IllegalArgumentException("Alter darf nicht negativ sein.");
        }
        System.out.println("Alter ist gueltig: " + alter);
    }

    public static void main(String[] args) {
        String[] eingaben = {"23", "-1", "abc"};
        for (String e : eingaben) {
            try {
                pruefeAlter(Integer.parseInt(e));
            } catch (NumberFormatException ex) {
                System.out.println("Keine Zahl: " + e);
            } catch (IllegalArgumentException ex) {
                System.out.println("Fehler: " + ex.getMessage());
            }
        }
        // NumberFormatException erbt von IllegalArgumentException.
        // Vertauschen Sie die beiden catch-Bloecke: Was sagt der Compiler?
    }
}
`
};
