const r = String.raw;
export default {
  titel: { de: 'Vererbung und dynamische Bindung', en: 'Inheritance and dynamic binding' }, quelle: 'Vorlesung 04: Vererbung',
  inhalt: [
    { bild: { de: 'Eine <b>Vanda</b> ist eine Orchidee, eine <b>Phalaenopsis</b> auch. Auf dem Schild steht nur „Orchidee“, aber <b>wie sie blüht, entscheidet die Pflanze im Topf</b>, nicht das Schild. Genau das ist dynamische Bindung.', en: 'A <b>Vanda</b> is an orchid, so is a <b>Phalaenopsis</b>. The tag only says “orchid”, but <b>how it blooms is decided by the plant in the pot</b>, not by the tag. That is dynamic binding.' } },
    { h: { de: 'extends', en: 'extends' } },
    { t: { de: '<ul><li>Die Unterklasse erbt Attribute und Methoden und kann neue ergänzen oder geerbte <b>überschreiben</b> (<code>@Override</code>).</li><li><code>private</code> Attribute sind im Objekt vorhanden, aber nur über Getter und Setter erreichbar.</li><li>Jede Klasse erbt letztlich von <code>Object</code>. Nur <b>eine</b> Oberklasse ist erlaubt.</li><li>Konstruktoren laufen von oben nach unten: erst <code>super(…)</code>, dann der eigene Rumpf.</li></ul>', en: '<ul><li>The subclass inherits attributes and methods and can add new ones or <b>override</b> inherited ones (<code>@Override</code>).</li><li><code>private</code> attributes exist in the object but are only reachable via getters and setters.</li><li>Every class ultimately inherits from <code>Object</code>. Only <b>one</b> superclass is allowed.</li><li>Constructors run from top to bottom: first <code>super(…)</code>, then their own body.</li></ul>' } },
    { h: { de: 'Compiler und Laufzeit entscheiden getrennt', en: 'Compiler and runtime decide separately' } },
    { t: { de: '<ol><li><b>Compiler:</b> Kennt der <b>deklarierte</b> Typ eine passende Methode? Welche überladene Variante?</li><li><b>Laufzeit:</b> Welche Version dieser Methode hat das <b>tatsächliche</b> Objekt?</li></ol>', en: '<ol><li><b>Compiler:</b> does the <b>declared</b> type know a matching method? Which overloaded variant?</li><li><b>Runtime:</b> which version of that method does the <b>actual</b> object have?</li></ol>' } },
    { viz: 'dispatch' },
    { code: { quelle: r`class Orchidee {
    String name = "Orchidee";
    String bluete()        { return "weiss"; }
    static String familie() { return "Orchidaceae"; }
    String info()          { return name + " " + bluete(); }
}
class Vanda extends Orchidee {
    String name = "Vanda";
    @Override String bluete() { return "blau"; }
}
class Main {
    public static void main(String[] args) {
        Orchidee o = new Vanda();
        System.out.println(o.bluete());          // Methode: Objekt entscheidet
        System.out.println(o.name);              // Attribut: deklarierter Typ entscheidet
        System.out.println(((Vanda) o).name);
        System.out.println(o.info());
    }
}`, ausgabe: 'blau\nOrchidee\nVanda\nOrchidee blau' } },
    { t: { de: '<table><tr><th></th><th>gewählt nach</th></tr><tr><td>überschriebene Objektmethode</td><td>Objekt (Laufzeit)</td></tr><tr><td>überladene Variante</td><td>deklarierter Typ der Argumente (Compiler)</td></tr><tr><td>Attribut, statische Methode</td><td>deklarierter Typ (Compiler)</td></tr></table>', en: '<table><tr><th></th><th>chosen by</th></tr><tr><td>overridden instance method</td><td>object (runtime)</td></tr><tr><td>overloaded variant</td><td>declared type of the arguments (compiler)</td></tr><tr><td>attribute, static method</td><td>declared type (compiler)</td></tr></table>' } },
    { falle: { de: 'Hat die Oberklasse nur <code>Form(String farbe)</code>, muss die Unterklasse <code>super(farbe)</code> aufrufen. Das automatische <code>super()</code> findet sonst nichts: Compilerfehler. Und <code>super.setA(a)</code> ruft die geerbte Version auf, <code>this.setA(a)</code> die eigene. Verwechseln führt zur Endlosrekursion.', en: 'If the superclass only has <code>Form(String farbe)</code>, the subclass must call <code>super(farbe)</code>. The automatic <code>super()</code> finds nothing otherwise: compile error. And <code>super.setA(a)</code> calls the inherited version, <code>this.setA(a)</code> your own. Mixing them up causes endless recursion.' } },
    { quiz: { quelle: r`class A {
    A() { System.out.print("A "); zeige(); }
    void zeige() { System.out.print("a "); }
}
class B extends A {
    int x = 5;
    B() { System.out.print("B "); zeige(); }
    @Override void zeige() { System.out.print(x + " "); }
}
class Main {
    public static void main(String[] args) {
        new B();
        System.out.println();
    }
}`, antwort: 'A 0 B 5', de: 'Der Konstruktor von A läuft zuerst. <code>zeige()</code> ist schon die Version von B, aber x ist dort noch nicht initialisiert: 0. Erst danach wird x = 5.', en: 'A’s constructor runs first. <code>zeige()</code> is already B’s version, but x is not initialised yet: 0. Only afterwards x becomes 5.' } }],
  start: r`class Form {
    private String farbe;

    Form(String farbe) { this.farbe = farbe; }
    String getFarbe()  { return farbe; }
    double flaeche()   { return 0.0; }
}

class Rechteck extends Form {
    private double a, b;

    Rechteck(double a, double b, String farbe) {
        super(farbe);
        setA(a);
        setB(b);
    }
    double getA() { return a; }
    void setA(double a) { this.a = Math.abs(a); }
    void setB(double b) { this.b = Math.abs(b); }

    @Override
    double flaeche() { return a * b; }
}

class Quadrat extends Rechteck {
    Quadrat(double a, String farbe) { super(a, a, farbe); }

    @Override
    void setA(double a) { super.setA(a); super.setB(a); }

    @Override
    void setB(double b) { this.setA(b); }
}

class Main {
    public static void main(String[] args) {
        Form[] formen = { new Rechteck(2, 3, "rosa"), new Quadrat(4, "weiss") };
        for (Form f : formen) {
            System.out.println(f.getFarbe() + " " + f.flaeche());
        }
        Quadrat q = new Quadrat(1, "lila");
        q.setB(5);
        System.out.println(q.getA() + " " + q.flaeche());
    }
}
`
};
