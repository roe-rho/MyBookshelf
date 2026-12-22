const r = String.raw;
export default {
  titel: { de: 'Hilfsklassen, Scanner und Wrapper', en: 'Helper classes, Scanner and wrappers' }, quelle: 'Vorlesung 07: Hilfsklassen, Einheit 2: Scanner',
  inhalt: [
    { bild: { de: 'Eine <b>Hilfsklasse</b> ist die Schublade mit den Küchengeräten: Schneebesen, Waage, Spatel. Man baut sie einmal gut und benutzt sie in jedem Rezept. Ein <b>package</b> ist der Schrank, in dem die Schubladen stecken.', en: 'A <b>helper class</b> is the drawer with the kitchen tools: whisk, scale, spatula. You build them well once and use them in every recipe. A <b>package</b> is the cupboard that holds the drawers.' } },
    { h: { de: 'Auslagern', en: 'Moving code out' } },
    { t: { de: 'Aufruf: <code>Klassenname.methode(…)</code>. Innerhalb derselben Klasse reicht <code>methode(…)</code>. Vorteile: Wiederverwendung, unabhängig testbar, kürzerer Hauptcode. <code>java.lang.*</code> (String, Math, Integer) ist immer da, alles andere braucht <code>import</code>.', en: 'Call: <code>ClassName.method(…)</code>. Within the same class <code>method(…)</code> is enough. Benefits: reuse, independent testing, shorter main code. <code>java.lang.*</code> (String, Math, Integer) is always there, everything else needs an <code>import</code>.' } },
    { h: { de: 'Namensregeln', en: 'Naming rules' } },
    { t: { de: '<ul><li>Klassen groß: <code>Wetterstation</code></li><li>Variablen und Methoden klein, camelCase: <code>berechneFlaeche</code></li><li>Nicht abkürzen: <code>zaehler</code> statt <code>zhlr</code>. Ausnahme: <code>i</code>, <code>j</code> in Schleifen.</li><li>Pakete: umgekehrte Domain, zum Beispiel <code>nrw.hsd.mv.informatik</code></li></ul>', en: '<ul><li>Classes start upper case: <code>Wetterstation</code></li><li>Variables and methods lower case, camelCase: <code>berechneFlaeche</code></li><li>Do not abbreviate: <code>zaehler</code>, not <code>zhlr</code>. Exception: <code>i</code>, <code>j</code> in loops.</li><li>Packages: reversed domain, for example <code>nrw.hsd.mv.informatik</code></li></ul>' } },
    { h: { de: 'Wrapper: Text in Zahl und zurück', en: 'Wrappers: text to number and back' } },
    { code: { quelle: r`class Rechner {
    static double kreisflaeche(double r) {
        return Math.PI * Math.pow(r, 2);
    }
}

class Main {
    public static void main(String[] args) {
        int x = Integer.parseInt("400");
        double y = Double.parseDouble("1.5");
        String s = Integer.toString(4711);
        System.out.println(x + 1);
        System.out.println(y * 2);
        System.out.println(s + 1);
        System.out.println(Math.round(2.5) + " " + Math.sqrt(16) + " " + Math.abs(-3));
        System.out.println(Rechner.kreisflaeche(1.0));
    }
}`, ausgabe: '401\n3.0\n47111\n3 4.0 3\n3.141592653589793' } },
    { h: { de: 'Scanner: Eingaben lesen', en: 'Scanner: reading input' } },
    { t: { de: 'Der Editor rechts liest mit <code>Scanner</code>. Tragen Sie die Eingaben unten im Reiter <b>Eingabe</b> ein, eine pro Zeile, und drücken Sie <b>Ausführen</b>.', en: 'The editor on the right reads with <code>Scanner</code>. Type the input into the <b>Input</b> tab below, one per line, and press <b>Run</b>.' } },
    { falle: { de: '<code>nextInt()</code> lässt den Zeilenumbruch stehen. Ein folgendes <code>nextLine()</code> liefert deshalb nur den leeren Rest der Zeile. Lösung: einmal <code>nextLine()</code> extra aufrufen. Und auf einem deutsch eingestellten PC erwartet <code>nextDouble()</code> ein <b>Komma</b> (<code>1,75</code>), hier im Lab einen Punkt. In Java-Code steht immer ein Punkt.', en: '<code>nextInt()</code> leaves the line break behind. A following <code>nextLine()</code> therefore returns just the empty rest of that line. Fix: call <code>nextLine()</code> once extra. And on a PC set to German, <code>nextDouble()</code> expects a <b>comma</b> (<code>1,75</code>), here in the lab a point. Java code itself always uses a point.' } },
    { quiz: { quelle: r`class Main {
    public static void main(String[] args) {
        String a = "12", b = "30";
        System.out.println(a + b + (Integer.parseInt(a) + Integer.parseInt(b)));
    }
}`, antwort: '123042', de: 'Links wird verkettet: "1230". Nur in der Klammer wird gerechnet: 42.', en: 'The left part concatenates: "1230". Only the parentheses add: 42.' } }],
  start: r`import java.util.Scanner;

class Main {
    public static void main(String[] args) {
        Scanner scan = new Scanner(System.in);
        System.out.println("Name?");
        String name = scan.nextLine();
        System.out.println("Alter?");
        int alter = scan.nextInt();
        System.out.println("Groesse in m?");
        double groesse = scan.nextDouble();
        System.out.println(name + ", " + alter + " Jahre, " + groesse + " m");
        System.out.println("In 10 Jahren: " + (alter + 10));
    }
}
`
};
