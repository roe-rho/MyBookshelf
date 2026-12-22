const r = String.raw;
export default {
  titel: { de: 'Methoden und Konstruktoren', en: 'Methods and constructors' }, quelle: 'Vorlesung 02: Methoden und Konstruktoren',
  inhalt: [
    { bild: { de: 'Der <b>Konstruktor</b> ist das Vorbereiten vor dem Backen: Form fetten, Ofen vorheizen. Er läuft genau einmal, beim <code>new</code>, damit kein Kuchen mit halbem Zutatenstand auf die Theke kommt.', en: 'The <b>constructor</b> is the preparation before baking: grease the tin, preheat the oven. It runs exactly once, at <code>new</code>, so no cake reaches the counter with half its ingredients.' } },
    { h: { de: 'Regeln für Konstruktoren', en: 'Rules for constructors' } },
    { t: { de: '<ul><li>Name wie die Klasse, <b>kein</b> Rückgabetyp, auch nicht <code>void</code>.</li><li>Ohne eigenen Konstruktor gibt es automatisch einen leeren Standardkonstruktor.</li><li>Sobald Sie <b>einen</b> schreiben, entfällt der automatische. <code>new Orchidee()</code> ist dann ein Compilerfehler, wenn es nur <code>Orchidee(String)</code> gibt.</li><li>Konstruktoren lassen sich überladen und rufen sich mit <code>this(…)</code> gegenseitig auf, als <b>erste</b> Anweisung.</li></ul>', en: '<ul><li>Same name as the class, <b>no</b> return type, not even <code>void</code>.</li><li>Without your own constructor there is an automatic empty default constructor.</li><li>As soon as you write <b>one</b>, the automatic one disappears. <code>new Orchidee()</code> is then a compile error if only <code>Orchidee(String)</code> exists.</li><li>Constructors can be overloaded and call each other with <code>this(…)</code>, as the <b>first</b> statement.</li></ul>' } },
    { h: { de: 'this', en: 'this' } },
    { t: { de: '<code>this</code> ist das Objekt, auf dem die Methode gerade läuft. In <code>this.x = x;</code> ist links das Attribut und rechts der Parameter. Ohne <code>this</code> weist <code>x = x;</code> den Parameter sich selbst zu, und das Attribut bleibt 0.', en: '<code>this</code> is the object the method is currently running on. In <code>this.x = x;</code> the left side is the attribute, the right side the parameter. Without <code>this</code>, <code>x = x;</code> assigns the parameter to itself and the attribute stays 0.' } },
    { viz: 'konstruktor' },
    { code: { quelle: r`class Wischroboter {
    static final int GROESSE = 10;
    int x, y, richtung;             // 0 oben, 1 rechts, 2 unten, 3 links

    Wischroboter() { this(1, 1); }

    Wischroboter(int x, int y) {
        this.x = x;
        this.y = y;
    }
    void dreheRechts() { richtung = (richtung + 1) % 4; }

    void geheVor() {
        if (richtung == 0) y--;
        if (richtung == 1) x++;
        if (richtung == 2) y++;
        if (richtung == 3) x--;
        x = (x + GROESSE) % GROESSE;   // Rand: auf der anderen Seite weiter
        y = (y + GROESSE) % GROESSE;
    }
}

class Main {
    public static void main(String[] args) {
        Wischroboter w = new Wischroboter(9, 0);
        w.geheVor();
        System.out.println(w.x + "," + w.y);
        w.dreheRechts();
        w.geheVor();
        System.out.println(w.x + "," + w.y);
    }
}`, ausgabe: '9,9\n0,9' } },
    { falle: { de: '<code>void Wischroboter() { … }</code> ist kein Konstruktor, sondern eine gewöhnliche Methode mit unglücklichem Namen. Sie wird bei <code>new</code> nicht ausgeführt.', en: '<code>void Wischroboter() { … }</code> is not a constructor but an ordinary method with an unfortunate name. It is not executed by <code>new</code>.' } },
    { quiz: { quelle: r`class Teig {
    int mehl = 100;
    Teig()         { this(250); mehl += 1; }
    Teig(int mehl) { this.mehl += mehl; mehl = 0; }
}
class Main {
    public static void main(String[] args) {
        System.out.println(new Teig().mehl);
    }
}`, antwort: '351', de: 'Erst die Attribute: 100. Dann <code>this(250)</code>: 350. <code>mehl = 0</code> trifft nur den Parameter. Zurück im ersten Konstruktor + 1.', en: 'Attributes first: 100. Then <code>this(250)</code>: 350. <code>mehl = 0</code> only hits the parameter. Back in the first constructor + 1.' } }],
  start: r`class Orchidee {
    String name;
    int blueten;

    Orchidee(String name) {
        this(name, 1);
    }

    Orchidee(String name, int blueten) {
        this.name = name;
        this.blueten = blueten;
    }

    void giesse() {
        blueten++;
    }
}

class Main {
    public static void main(String[] args) {
        Orchidee v = new Orchidee("Vanda");
        v.giesse();
        System.out.println(v.name + ": " + v.blueten);
        // new Orchidee();   <- Was sagt der Compiler?
    }
}
`
};
