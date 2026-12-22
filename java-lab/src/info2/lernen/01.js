const r = String.raw;
export default {
  titel: { de: 'Klassen, Objekte, Überladen', en: 'Classes, objects, overloading' }, quelle: 'Vorlesung 01: Info 1 vs. 2, Attribute',
  inhalt: [
    { bild: { de: 'Die <b>Klasse</b> ist das Rezept, das <b>Objekt</b> der gebackene Kuchen. Mit <code>new</code> wird gebacken. Aus einem Rezept entstehen beliebig viele Kuchen, und wer bei einem die Glasur ändert, ändert die anderen nicht.', en: 'The <b>class</b> is the recipe, the <b>object</b> the baked cake. <code>new</code> does the baking. One recipe gives any number of cakes, and changing the icing on one does not change the others.' } },
    { h: { de: 'Drei Programmierstile', en: 'Three programming styles' } },
    { t: { de: '<table><tr><th>Paradigma</th><th>Idee</th></tr><tr><td>imperativ</td><td>Befehle von oben nach unten: tue dies, dann das</td></tr><tr><td>prozedural</td><td>wiederkehrende Schritte in Methoden auslagern</td></tr><tr><td>objektorientiert</td><td>Daten und ihre Methoden gehören zusammen in Objekte</td></tr></table>', en: '<table><tr><th>Paradigm</th><th>Idea</th></tr><tr><td>imperative</td><td>commands from top to bottom: do this, then that</td></tr><tr><td>procedural</td><td>move recurring steps into methods</td></tr><tr><td>object-oriented</td><td>data and their methods belong together in objects</td></tr></table>' } },
    { h: { de: 'Objekte im Speicher', en: 'Objects in memory' } },
    { viz: 'objekte' },
    { code: { quelle: r`class Rechteck {
    double a;   // Laenge
    double b;   // Breite
}

class Main {
    public static void main(String[] args) {
        Rechteck r1 = new Rechteck();
        r1.a = 2.0;
        r1.b = 3.0;
        Rechteck r2 = new Rechteck();
        Rechteck r3 = r1;          // kein neues Objekt
        r3.a = 10.0;
        System.out.println(r1.a * r1.b);
        System.out.println(r2.a * r2.b);
        System.out.println((r1 == r3) + " " + (r1 == r2));
    }
}`, ausgabe: '30.0\n0.0\ntrue false' } },
    { h: { de: 'Überladen', en: 'Overloading' } },
    { t: { de: 'Gleicher Name, <b>andere Parameterliste</b> (Anzahl oder Typ). Der Compiler wählt die Variante anhand der <b>deklarierten</b> Typen, und zwar die genaueste, die passt. Der Rückgabetyp zählt nicht.', en: 'Same name, <b>different parameter list</b> (number or type). The compiler picks the variant using the <b>declared</b> types, and takes the most specific one that fits. The return type does not count.' } },
    { t: { de: '<b>Java 24 und 25:</b> In Java 25 geht auch <code>void main() { IO.println("Hallo"); }</code> ohne Klasse. Dieses Lab nutzt die klassische Form <code>public static void main(String[] args)</code>, die in beiden funktioniert.', en: '<b>Java 24 and 25:</b> Java 25 also allows <code>void main() { IO.println("Hallo"); }</code> without a class. This lab uses the classic form <code>public static void main(String[] args)</code>, which works in both.' } },
    { falle: { de: 'Zwei Methoden, die sich nur im Rückgabetyp unterscheiden (<code>double f(double x)</code> und <code>float f(double x)</code>), sind ein <b>Compilerfehler</b>.', en: 'Two methods that differ only in the return type (<code>double f(double x)</code> and <code>float f(double x)</code>) are a <b>compile error</b>.' } },
    { quiz: { quelle: r`class Main {
    static String f(int x)    { return "int"; }
    static String f(long x)   { return "long"; }
    static String f(double x) { return "double"; }
    public static void main(String[] args) {
        byte b = 1;
        System.out.println(f(b) + " " + f('a') + " " + f(3L) + " " + f(2.5f));
    }
}`, antwort: 'int int long double', de: 'byte und char passen am engsten in int, float in double.', en: 'byte and char fit most tightly into int, float into double.' } }],
  start: r`class Kuchen {
    String sorte;
    int stuecke;
    boolean glasur;
}

class Main {
    static double f(double a, double x) {
        return f(a, x, 0.0);          // ruft die laengere Variante auf
    }

    static double f(double a, double x, double b) {
        return a * x + b;
    }

    public static void main(String[] args) {
        Kuchen k1 = new Kuchen();
        k1.sorte = "Zitrone";
        k1.stuecke = 12;
        Kuchen k2 = new Kuchen();
        System.out.println(k1.sorte + " " + k1.stuecke + " " + k1.glasur);
        System.out.println(k2.sorte + " " + k2.stuecke + " " + k2.glasur);
        System.out.println(f(2, 3) + " " + f(2, 3, 1));
    }
}
`
};
