const r = String.raw;
export default {
  titel: { de: 'abstract, interface, final, static', en: 'abstract, interface, final, static' }, quelle: 'Vorlesung 05: Abstract vs. Interface',
  inhalt: [
    { bild: { de: '„Bitte ein Gebäck“ kann niemand backen, nur ein Croissant oder eine Brezel: <b>Gebäck ist abstrakt</b>. Und die <b>Vanille</b> hat zwei Rollen. Sie <b>ist eine Orchidee</b> (Oberklasse) und <b>dient als Backzutat</b> (Interface). Eine Abstammung, beliebig viele Rollen.', en: 'Nobody can bake “one pastry, please”, only a croissant or a pretzel: <b>pastry is abstract</b>. And <b>vanilla</b> has two roles. It <b>is an orchid</b> (superclass) and <b>serves as a baking ingredient</b> (interface). One ancestry, any number of roles.' } },
    { h: { de: 'Vergleich', en: 'Comparison' } },
    { t: { de: '<table><tr><th></th><th>abstrakte Klasse</th><th>Interface</th></tr><tr><td>Objekt mit <code>new</code></td><td>nein</td><td>nein</td></tr><tr><td>Attribute</td><td>ja</td><td>nur Konstanten</td></tr><tr><td>Konstruktor</td><td>ja (für <code>super</code>)</td><td>nein</td></tr><tr><td>pro Klasse</td><td>höchstens eine (<code>extends</code>)</td><td>beliebig viele (<code>implements</code>)</td></tr><tr><td>Bedeutung</td><td>ist ein …</td><td>kann …</td></tr></table>', en: '<table><tr><th></th><th>abstract class</th><th>interface</th></tr><tr><td>object with <code>new</code></td><td>no</td><td>no</td></tr><tr><td>attributes</td><td>yes</td><td>constants only</td></tr><tr><td>constructor</td><td>yes (for <code>super</code>)</td><td>no</td></tr><tr><td>per class</td><td>at most one (<code>extends</code>)</td><td>any number (<code>implements</code>)</td></tr><tr><td>meaning</td><td>is a …</td><td>can …</td></tr></table>' } },
    { code: { quelle: r`abstract class Orchidee {
    private final String name;
    Orchidee(String name) { this.name = name; }
    abstract String farbe();                       // Unterklasse muss liefern
    String info() { return name + ": " + farbe(); } // fertig, nutzt farbe()
}
interface Backzutat {
    int centProGramm();
}
final class Vanille extends Orchidee implements Backzutat {
    Vanille() { super("Vanille"); }
    @Override String farbe() { return "gelb"; }
    @Override public int centProGramm() { return 450; }
}
class Mehl implements Backzutat {
    @Override public int centProGramm() { return 1; }
}
class Main {
    public static void main(String[] args) {
        Backzutat[] teig = { new Mehl(), new Vanille() };
        int summe = 0;
        for (Backzutat z : teig) summe += z.centProGramm();
        System.out.println(summe);
        System.out.println(new Vanille().info());
    }
}`, ausgabe: '451\nVanille: gelb' } },
    { h: { de: 'final und static', en: 'final and static' } },
    { t: { de: '<table><tr><th></th><th>final</th><th>static</th></tr><tr><td>Klasse</td><td>keine Unterklassen</td><td></td></tr><tr><td>Methode</td><td>nicht überschreibbar</td><td>gehört zur Klasse, kein <code>this</code></td></tr><tr><td>Attribut</td><td>nur einmal zuweisbar, spätestens im Konstruktor</td><td>einmal für <b>alle</b> Objekte</td></tr></table><p><code>static</code> ist die Kasse der Bäckerei: Alle Kuchen teilen sich einen Zähler. Jeder Kuchen hat trotzdem seine eigene Glasur.</p>', en: '<table><tr><th></th><th>final</th><th>static</th></tr><tr><td>class</td><td>no subclasses</td><td></td></tr><tr><td>method</td><td>cannot be overridden</td><td>belongs to the class, no <code>this</code></td></tr><tr><td>attribute</td><td>assigned only once, in the constructor at the latest</td><td>one for <b>all</b> objects</td></tr></table><p><code>static</code> is the bakery’s till: all cakes share one counter. Each cake still has its own icing.</p>' } },
    { viz: 'statisch' },
    { falle: { de: 'Eine <code>final</code>-Referenz sperrt nur das Schild, nicht den Topf: <code>final int[] a</code> lässt <code>a[0] = 5</code> zu. Interface-Methoden sind automatisch <code>public</code>. Ohne <code>public</code> in der Klasse gibt es einen Compilerfehler. <code>abstract</code> und <code>final</code> zusammen geht nie.', en: 'A <code>final</code> reference only locks the tag, not the pot: <code>final int[] a</code> still allows <code>a[0] = 5</code>. Interface methods are automatically <code>public</code>. Without <code>public</code> in the class you get a compile error. <code>abstract</code> and <code>final</code> together never work.' } },
    { quiz: { quelle: r`class Kuchen {
    static int anzahl = 0;
    int nummer;
    Kuchen() { anzahl++; nummer = anzahl; }
}
class Main {
    public static void main(String[] args) {
        Kuchen a = new Kuchen();
        Kuchen b = new Kuchen();
        Kuchen c = a;
        new Kuchen();
        System.out.println(c.nummer + " " + b.nummer + " " + Kuchen.anzahl);
    }
}`, antwort: '1 2 3', de: '<code>c = a</code> erzeugt kein Objekt. Drei <code>new</code>, drei Zählschritte.', en: '<code>c = a</code> creates no object. Three <code>new</code>, three counts.' } }],
  start: r`interface Geometrie {
    double umfang();
    double flaeche();
}

abstract class Form implements Geometrie {
    static int anzahl = 0;
    Form() { anzahl++; }

    @Override
    public String toString() {
        return getClass().getSimpleName() + " U=" + umfang() + " A=" + flaeche();
    }
}

final class Quadrat extends Form {
    private final double a;
    Quadrat(double a) { this.a = a; }
    @Override public double umfang()  { return 4 * a; }
    @Override public double flaeche() { return a * a; }
}

class Main {
    public static void main(String[] args) {
        Geometrie g = new Quadrat(3);
        System.out.println(g);
        System.out.println(Form.anzahl);
        // new Form();                      <- Was sagt der Compiler?
        // class Q2 extends Quadrat { }     <- Und hier?
    }
}
`
};
