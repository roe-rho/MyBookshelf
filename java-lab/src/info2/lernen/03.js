const r = String.raw;
export default {
  titel: { de: 'Kapselung: private und public', en: 'Encapsulation: private and public' }, quelle: 'Vorlesung 03: private vs. public',
  inhalt: [
    { bild: { de: 'In der Bäckerei bleibt die <b>Backstube privat</b>. Kunden greifen nicht selbst in die Teigschüssel, sie bestellen an der <b>Theke</b>. Die Theke sind die öffentlichen Methoden, und dort wird geprüft, ob die Bestellung Sinn ergibt.', en: 'In the bakery the <b>back room is private</b>. Customers do not reach into the dough, they order at the <b>counter</b>. The counter is the set of public methods, and that is where an order gets checked.' } },
    { h: { de: 'Wer sieht was?', en: 'Who sees what?' } },
    { t: { de: 'Wählen Sie einen Modifizierer. Die Vorlesung behandelt <code>public</code>, <code>private</code> und den Standard (ohne Angabe, nur im selben Paket). <code>protected</code> ist zur Vollständigkeit dabei.', en: 'Choose a modifier. The lecture covers <code>public</code>, <code>private</code> and the default (nothing written, same package only). <code>protected</code> is included for completeness.' } },
    { viz: 'zugriff' },
    { h: { de: 'Getter und Setter', en: 'Getters and setters' } },
    { t: { de: 'Attribute <code>private</code>, Zugriff über <code>getA()</code> und <code>setA(…)</code>. Der Nutzen liegt in der <b>Prüfung</b> im Setter. Der Konstruktor sollte denselben Setter benutzen, damit die Regel nur an einer Stelle steht.', en: 'Attributes <code>private</code>, access via <code>getA()</code> and <code>setA(…)</code>. The benefit is the <b>check</b> in the setter. The constructor should use the same setter so the rule lives in one place only.' } },
    { code: { quelle: r`class Rechteck {
    private double a, b;

    public Rechteck(double a, double b) { setA(a); setB(b); }
    public double getA() { return a; }
    public double getB() { return b; }
    public void setA(double a) { this.a = Math.abs(a); }
    public void setB(double b) { this.b = Math.abs(b); }

    public Rechteck plus(Rechteck r) {
        return new Rechteck(this.a + r.a, this.b + r.b);   // r.a ist erlaubt: gleiche Klasse
    }
}

class Main {
    public static void main(String[] args) {
        Rechteck r1 = new Rechteck(1, -2);
        Rechteck r2 = r1.plus(new Rechteck(3, 4)).plus(r1);
        System.out.println(r1.getA() + " x " + r1.getB());
        System.out.println(r2.getA() + " x " + r2.getB());
    }
}`, ausgabe: '1.0 x 2.0\n5.0 x 8.0' } },
    { t: { de: '<code>private</code> schützt pro <b>Klasse</b>, nicht pro Objekt. Deshalb darf <code>plus</code> auf <code>r.a</code> zugreifen. Und weil <code>plus</code> ein Rechteck zurückgibt, lassen sich Aufrufe verketten.', en: '<code>private</code> protects per <b>class</b>, not per object. That is why <code>plus</code> may access <code>r.a</code>. And because <code>plus</code> returns a Rechteck, calls can be chained.' } },
    { falle: { de: 'Ein Getter, der ein <b>Array oder eine Liste</b> direkt zurückgibt, verschenkt den Schlüssel zur Backstube: Der Aufrufer ändert das Original. Geben Sie eine Kopie heraus.', en: 'A getter that returns an <b>array or list</b> directly gives away the key to the back room: the caller changes the original. Hand out a copy.' } },
    { quiz: { quelle: r`class Dose {
    private int[] kekse = {1, 2, 3};
    public int[] getKekse() { return kekse; }
    public int summe() { return kekse[0] + kekse[1] + kekse[2]; }
}
class Main {
    public static void main(String[] args) {
        Dose d = new Dose();
        d.getKekse()[0] = 10;
        System.out.println(d.summe());
    }
}`, antwort: '15', de: 'Der Getter liefert die Referenz auf das private Array. 10 + 2 + 3.', en: 'The getter returns the reference to the private array. 10 + 2 + 3.' } }],
  start: r`class Ofen {
    private int grad = 20;

    public int getGrad() {
        return grad;
    }

    public void setGrad(int grad) {
        if (grad < 20 || grad > 250) {
            System.out.println("Ungueltig: " + grad);
            return;
        }
        this.grad = grad;
    }
}

class Main {
    public static void main(String[] args) {
        Ofen o = new Ofen();
        o.setGrad(180);
        o.setGrad(9000);
        System.out.println(o.getGrad());
        // o.grad = 9000;   <- Was sagt der Compiler?
    }
}
`
};
