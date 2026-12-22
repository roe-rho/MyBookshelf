const r = String.raw;
export default {
  titel: { de: 'Statische Methoden', en: 'Static methods' }, quelle: 'Vorlesung 05: Statische Methoden',
  inhalt: [
    { bild: { de: 'Eine <b>Methode</b> ist ein Unterrezept: „Vanillecreme (siehe Seite 12)“. Sie bekommt Zutaten (<b>Parameter</b>) und gibt genau eine Sache zurück (<b>Rückgabewert</b>).', en: 'A <b>method</b> is a sub-recipe: “vanilla cream (see page 12)”. It receives ingredients (<b>parameters</b>) and hands back exactly one thing (<b>return value</b>).' } },
    { h: { de: 'Der Methodenkopf', en: 'The method header' } },
    { t: { de: '<code>static TYP name(TYP parameter, …) { … }</code><ul><li><code>return</code> beendet die Methode sofort.</li><li><code>void</code> heißt: kein Rückgabewert.</li><li>Jeder mögliche Weg durch eine Nicht-<code>void</code>-Methode braucht ein <code>return</code>, sonst meldet der Compiler <i>missing return statement</i>.</li></ul>', en: '<code>static TYPE name(TYPE parameter, …) { … }</code><ul><li><code>return</code> ends the method at once.</li><li><code>void</code> means: no return value.</li><li>Every possible path through a non-<code>void</code> method needs a <code>return</code>, otherwise the compiler reports <i>missing return statement</i>.</li></ul>' } },
    { h: { de: 'Java übergibt immer eine Kopie', en: 'Java always passes a copy' } },
    { t: { de: 'Beim <code>int</code> ist es eine Kopie des Wertes. Beim Array ist es eine Kopie der <b>Adresse</b>: ein zweites Schild am selben Topf. Den Inhalt kann die Methode ändern, das Schild des Aufrufers umhängen kann sie nicht.', en: 'For an <code>int</code> it is a copy of the value. For an array it is a copy of the <b>address</b>: a second tag on the same pot. The method can change the content, but it cannot re-tie the caller’s tag.' } },
    { viz: 'uebergabe' },
    { code: { quelle: r`class Main {
    static void kaputt(int[] b) { b[0] = 42; }
    static void egal(int x)     { x = 42; }
    static void umhaengen(int[] b) { b = new int[]{0, 0}; }

    public static void main(String[] args) {
        int[] a = {1, 2};
        int n = 1;
        egal(n);
        umhaengen(a);
        System.out.println(n + " " + a[0]);
        kaputt(a);
        System.out.println(n + " " + a[0]);
    }
}`, ausgabe: '1 1\n1 42' } },
    { h: { de: 'null und der eigene equals-Vergleich', en: 'null and your own equals comparison' } },
    { t: { de: '<code>String s = null;</code> ist kein leerer Text, sondern <b>gar kein Objekt</b>: ein Schild ohne Topf. <code>s.length()</code> wirft dann eine <code>NullPointerException</code>. Reihenfolge beim Vergleichen: erst <code>null</code>, dann Länge, dann Zeichen für Zeichen.', en: '<code>String s = null;</code> is not an empty text but <b>no object at all</b>: a tag without a pot. <code>s.length()</code> then throws a <code>NullPointerException</code>. Order when comparing: first <code>null</code>, then the length, then character by character.' } },
    { falle: { de: 'Ein Methodenergebnis, das niemand auffängt, ist verloren. <code>verdopple(x);</code> ändert <code>x</code> nicht, <code>x = verdopple(x);</code> schon.', en: 'A result nobody catches is lost. <code>verdopple(x);</code> does not change <code>x</code>, <code>x = verdopple(x);</code> does.' } },
    { quiz: { quelle: r`class Main {
    static int f(int x) {
        x = x * 2;
        if (x > 5) return x;
        x++;
        return x;
    }
    public static void main(String[] args) {
        int x = 2;
        f(x);
        x = f(x) + f(3);
        System.out.println(x);
    }
}`, antwort: '11', de: 'Der erste Aufruf verpufft. f(2): 4, dann 5. f(3): 6. Summe 11.', en: 'The first call has no effect. f(2): 4, then 5. f(3): 6. Sum 11.' } }],
  start: r`class Main {
    /** Eigene Version von equals: true, wenn beide Texte gleich sind. */
    static boolean gleich(String a, String b) {
        boolean istGleich = a != null && b != null && a.length() == b.length();
        for (int i = 0; istGleich && i < a.length(); i++) {
            istGleich = a.charAt(i) == b.charAt(i);
        }
        return istGleich;
    }

    public static void main(String[] args) {
        System.out.println(gleich("geheim", "geheim"));
        System.out.println(gleich("geheim", "geHeim"));
        System.out.println(gleich(null, "geheim"));
    }
}
`
};
