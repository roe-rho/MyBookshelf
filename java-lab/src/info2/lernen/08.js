const r = String.raw;
export default {
  titel: { de: 'Baum, Set, Map und Hash', en: 'Tree, set, map and hash' }, quelle: 'Vorlesung 08: Besondere Datenstrukturen',
  inhalt: [
    { bild: { de: 'Ein <b>Gewürzschrank mit Schubladennummern</b>: Aus dem Namen berechnet man die Nummer und öffnet direkt die richtige Schublade, statt alle Gläser anzusehen. Landen Zimt und Anis in derselben Schublade, ist das eine <b>Kollision</b>, und man schaut dort kurz nach.', en: 'A <b>spice cabinet with numbered drawers</b>: you calculate the number from the name and open the right drawer directly instead of looking at every jar. If cinnamon and anise land in the same drawer, that is a <b>collision</b>, and you take a quick look inside.' } },
    { h: { de: 'Welche Struktur wofür?', en: 'Which structure for what?' } },
    { t: { de: '<table><tr><th></th><th>Regel</th><th>Klassen</th></tr><tr><td><b>List</b></td><td>feste Reihenfolge, Duplikate erlaubt</td><td>ArrayList, LinkedList</td></tr><tr><td><b>Set</b></td><td>jedes Element nur einmal</td><td>HashSet, TreeSet (sortiert)</td></tr><tr><td><b>Map</b></td><td>Schlüssel → Wert, Schlüssel nur einmal</td><td>HashMap, TreeMap (sortiert)</td></tr><tr><td><b>Deque</b></td><td>an beiden Enden arbeiten</td><td>ArrayDeque, LinkedList</td></tr></table>', en: '<table><tr><th></th><th>Rule</th><th>Classes</th></tr><tr><td><b>List</b></td><td>fixed order, duplicates allowed</td><td>ArrayList, LinkedList</td></tr><tr><td><b>Set</b></td><td>each element only once</td><td>HashSet, TreeSet (sorted)</td></tr><tr><td><b>Map</b></td><td>key → value, each key only once</td><td>HashMap, TreeMap (sorted)</td></tr><tr><td><b>Deque</b></td><td>work at both ends</td><td>ArrayDeque, LinkedList</td></tr></table>' } },
    { h: { de: 'Hash: vom Namen zur Schublade', en: 'Hash: from name to drawer' } },
    { viz: 'hash' },
    { t: { de: '<b>Vertrag:</b> Sind zwei Objekte nach <code>equals</code> gleich, müssen sie denselben <code>hashCode</code> haben. Wer nur <code>equals</code> überschreibt, sucht in der falschen Schublade.', en: '<b>Contract:</b> if two objects are equal by <code>equals</code>, they must have the same <code>hashCode</code>. Overriding only <code>equals</code> means looking in the wrong drawer.' } },
    { h: { de: 'Binärer Suchbaum', en: 'Binary search tree' } },
    { t: { de: 'Links alles Kleinere, rechts alles Größere, in <b>jedem</b> Teilbaum. Bei ausgewogenem Baum halbiert jeder Schritt den Rest: O(log n). Werden sortierte Werte eingefügt, entartet er zur Liste: O(n).', en: 'Everything smaller on the left, everything greater on the right, in <b>every</b> subtree. In a balanced tree each step halves the rest: O(log n). If sorted values are inserted it degenerates into a list: O(n).' } },
    { viz: 'baum' },
    { h: { de: 'Verschiedene Objekte in einer Liste', en: 'Different objects in one list' } },
    { t: { de: 'Ohne gemeinsamen Typ braucht man <code>instanceof</code> und einen Cast. Besser ist ein Interface als Elementtyp: <code>ArrayList&lt;Volumen&gt;</code> nimmt Kugel und Würfel, und <code>berechneVolumen()</code> ist garantiert vorhanden.', en: 'Without a common type you need <code>instanceof</code> and a cast. Better: an interface as the element type. <code>ArrayList&lt;Volumen&gt;</code> takes spheres and cubes, and <code>berechneVolumen()</code> is guaranteed to exist.' } },
    { code: { quelle: r`import java.util.*;

class Sorte {
    final String name;
    Sorte(String name) { this.name = name; }
    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Sorte)) return false;
        return name.equals(((Sorte) o).name);
    }
    @Override public int hashCode() { return name.hashCode(); }
}
class Main {
    public static void main(String[] args) {
        Set<Sorte> set = new HashSet<>();
        set.add(new Sorte("Vanda"));
        set.add(new Sorte("Vanda"));
        System.out.println(set.size());

        Map<String, Integer> zaehler = new TreeMap<>();
        for (String s : "Zimt Anis Zimt Mohn Zimt".split(" ")) {
            zaehler.put(s, zaehler.getOrDefault(s, 0) + 1);
        }
        System.out.println(zaehler);
        System.out.println(zaehler.get("Salz"));
    }
}`, ausgabe: '1\n{Anis=1, Mohn=1, Zimt=3}\nnull' } },
    { falle: { de: '<code>int n = map.get("Salz");</code> wirft eine <code>NullPointerException</code>, wenn der Schlüssel fehlt: <code>null</code> lässt sich nicht in <code>int</code> umwandeln. Und auf die Reihenfolge einer <code>HashMap</code> darf man sich nie verlassen.', en: '<code>int n = map.get("Salz");</code> throws a <code>NullPointerException</code> if the key is missing: <code>null</code> cannot be converted to <code>int</code>. And never rely on the order of a <code>HashMap</code>.' } },
    { quiz: { quelle: r`import java.util.*;
class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new TreeMap<>();
        m.put("b", 1); m.put("a", 2);
        Integer alt = m.put("b", 3);
        Set<Integer> s = new TreeSet<>(List.of(5, 1, 3));
        s.add(3);
        System.out.println(m + " " + alt + " " + s);
    }
}`, antwort: '{a=2, b=3} 1 [1, 3, 5]', de: '<code>put</code> auf einen vorhandenen Schlüssel ersetzt den Wert und liefert den alten. Die Tree-Varianten sind sortiert, die zweite 3 wird ignoriert.', en: '<code>put</code> on an existing key replaces the value and returns the old one. The tree variants are sorted, the second 3 is ignored.' } }],
  start: r`import java.util.*;

interface Volumen {
    double berechneVolumen();
}

class Wuerfel implements Volumen {
    private final double kante;
    Wuerfel(double kante) { this.kante = kante; }
    @Override public double berechneVolumen() { return kante * kante * kante; }
}

class Quader implements Volumen {
    private final double a, b, c;
    Quader(double a, double b, double c) { this.a = a; this.b = b; this.c = c; }
    @Override public double berechneVolumen() { return a * b * c; }
}

class Main {
    public static void main(String[] args) {
        List<Volumen> kisten = new ArrayList<>();
        kisten.add(new Wuerfel(2));
        kisten.add(new Quader(1, 2, 3));
        double summe = 0;
        for (Volumen v : kisten) {
            summe += v.berechneVolumen();   // kein instanceof, kein Cast
        }
        System.out.println(summe);

        Set<String> namen = new TreeSet<>(List.of("Vanda", "Brassia", "Cattleya"));
        System.out.println(namen);
    }
}
`
};
