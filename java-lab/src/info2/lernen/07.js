const r = String.raw;
export default {
  titel: { de: 'Generics, Stack, Queue, Sortieren', en: 'Generics, stack, queue, sorting' }, quelle: 'Vorlesung 07: weitere Datenstrukturen, Sortieren',
  inhalt: [
    { bild: { de: 'Ein <b>Generic</b> ist eine Keksdose mit Etikett: <code>Dose&lt;Keks&gt;</code> nimmt nur Kekse an, und beim Herausnehmen weiß man sicher, dass es einer ist. Der <b>Stack</b> ist ein Stapel Teller (der letzte zuerst), die <b>Queue</b> die Schlange an der Theke (der erste zuerst).', en: 'A <b>generic</b> is a labelled cookie jar: <code>Dose&lt;Keks&gt;</code> only accepts cookies, and when you take one out you know for sure what it is. The <b>stack</b> is a pile of plates (last one first), the <b>queue</b> is the line at the counter (first one first).' } },
    { h: { de: 'Generische Klassen', en: 'Generic classes' } },
    { t: { de: '<code>class Liste&lt;T&gt; { void add(T v) … }</code>: <code>T</code> ist ein Platzhalter und wird bei der Benutzung festgelegt. Mit <code>&lt;T extends Comparable&lt;T&gt;&gt;</code> verlangen Sie, dass sich die Elemente vergleichen lassen.', en: '<code>class Liste&lt;T&gt; { void add(T v) … }</code>: <code>T</code> is a placeholder fixed at the point of use. With <code>&lt;T extends Comparable&lt;T&gt;&gt;</code> you demand that the elements can be compared.' } },
    { h: { de: 'LIFO und FIFO', en: 'LIFO and FIFO' } },
    { viz: 'stapel' },
    { t: { de: 'In Java erledigt <code>ArrayDeque</code> beides: <code>offerFirst</code>, <code>offerLast</code>, <code>pollFirst</code>, <code>pollLast</code>, <code>peekFirst</code>, <code>peekLast</code>. Die doppelt verkettete Liste macht es möglich: Jeder Knoten kennt <b>Nachfolger und Vorgänger</b>.', en: 'In Java <code>ArrayDeque</code> does both: <code>offerFirst</code>, <code>offerLast</code>, <code>pollFirst</code>, <code>pollLast</code>, <code>peekFirst</code>, <code>peekLast</code>. The doubly linked list makes it possible: every node knows its <b>successor and predecessor</b>.' } },
    { h: { de: 'Natürliche und eigene Sortierung', en: 'Natural and custom order' } },
    { t: { de: '<ul><li><code>Comparable&lt;T&gt;</code>: die Klasse selbst legt mit <code>compareTo</code> <b>eine</b> natürliche Ordnung fest. Ergebnis negativ, 0 oder positiv.</li><li><code>Comparator&lt;T&gt;</code>: ein eigenes Objekt, beliebig viele Ordnungen. Bausteine: <code>comparing</code>, <code>reversed</code>, <code>thenComparing</code>.</li></ul>', en: '<ul><li><code>Comparable&lt;T&gt;</code>: the class itself defines <b>one</b> natural order with <code>compareTo</code>. The result is negative, 0 or positive.</li><li><code>Comparator&lt;T&gt;</code>: a separate object, any number of orders. Building blocks: <code>comparing</code>, <code>reversed</code>, <code>thenComparing</code>.</li></ul>' } },
    { code: { quelle: r`import java.util.*;

class Orchidee implements Comparable<Orchidee> {
    private final String name; private final int hoehe;
    Orchidee(String name, int hoehe) { this.name = name; this.hoehe = hoehe; }
    String getName() { return name; }
    int getHoehe() { return hoehe; }
    @Override public int compareTo(Orchidee o) { return Integer.compare(hoehe, o.hoehe); }
    @Override public String toString() { return name + hoehe; }
}
class Main {
    public static void main(String[] args) {
        ArrayList<Orchidee> l = new ArrayList<>(List.of(
            new Orchidee("Vanda", 40), new Orchidee("Brassia", 25),
            new Orchidee("Cattleya", 40)));
        Collections.sort(l);
        System.out.println(l);
        Comparator<Orchidee> c = Comparator.comparing(Orchidee::getHoehe)
            .reversed().thenComparing(Orchidee::getName);
        l.sort(c);
        System.out.println(l);
    }
}`, ausgabe: '[Brassia25, Vanda40, Cattleya40]\n[Cattleya40, Vanda40, Brassia25]' } },
    { t: { de: 'Beim ersten Sortieren bleibt Vanda vor Cattleya: gleiche Höhe, und <code>sort</code> ist <b>stabil</b>.', en: 'In the first sort Vanda stays before Cattleya: same height, and <code>sort</code> is <b>stable</b>.' } },
    { falle: { de: '<code>return this.x - o.x;</code> läuft bei großen Zahlen über und sortiert dann falsch. <code>return (int) (this.preis - o.preis);</code> macht aus 0,5 eine 0. Immer <code>Integer.compare</code> oder <code>Double.compare</code>. Und <code>reversed()</code> dreht die <b>ganze</b> bisherige Kette um.', en: '<code>return this.x - o.x;</code> overflows for large numbers and then sorts wrongly. <code>return (int) (this.preis - o.preis);</code> turns 0.5 into 0. Always use <code>Integer.compare</code> or <code>Double.compare</code>. And <code>reversed()</code> flips the <b>whole</b> chain so far.' } },
    { quiz: { quelle: r`import java.util.ArrayDeque;
class Main {
    public static void main(String[] args) {
        ArrayDeque<Integer> d = new ArrayDeque<>();
        d.offerLast(1); d.offerLast(2); d.offerFirst(3); d.offerLast(4);
        int a = d.pollFirst(), b = d.pollLast(), c = d.peekFirst();
        System.out.println(a + " " + b + " " + c + " " + d.size());
    }
}`, antwort: '3 4 1 2', de: 'Die Schlange ist 3, 1, 2, 4. Vorne kommt 3 heraus, hinten 4. <code>peek</code> schaut nur, also bleiben zwei.', en: 'The deque is 3, 1, 2, 4. 3 leaves at the front, 4 at the back. <code>peek</code> only looks, so two remain.' } }],
  start: r`class Stapel<T> {
    private static class Knoten<T> {
        T wert;
        Knoten<T> darunter;
        Knoten(T wert, Knoten<T> darunter) { this.wert = wert; this.darunter = darunter; }
    }
    private Knoten<T> oben;
    private int anzahl;

    void push(T wert) {
        oben = new Knoten<>(wert, oben);
        anzahl++;
    }

    T pop() {
        if (oben == null) return null;
        T wert = oben.wert;
        oben = oben.darunter;
        anzahl--;
        return wert;
    }

    int size() { return anzahl; }
}

class Main {
    static <T extends Comparable<T>> T groesstes(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }

    public static void main(String[] args) {
        Stapel<String> torte = new Stapel<>();
        torte.push("Boden");
        torte.push("Creme");
        torte.push("Kirsche");
        System.out.println(torte.pop() + " " + torte.pop() + " " + torte.size());
        System.out.println(groesstes(3, 7) + " " + groesstes("Mehl", "Ei"));
    }
}
`
};
