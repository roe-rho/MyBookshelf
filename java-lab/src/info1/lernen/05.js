const r = String.raw;
export default {
  titel: { de: 'Primitive Datentypen und Casts', en: 'Primitive types and casts' }, quelle: 'Vorlesung 06: Primitive Datentypen',
  inhalt: [
    { bild: { de: 'Datentypen sind <b>Messbecher</b>. Aus dem kleinen in den großen umfüllen geht immer (implizit). Aus dem großen in den kleinen läuft über: Java verlangt mit <code>(byte)</code> eine Unterschrift, dass Sie das wissen.', en: 'Data types are <b>measuring cups</b>. Pouring from small to large always works (implicit). From large to small it spills: with <code>(byte)</code> Java demands your signature that you know.' } },
    { h: { de: 'Die acht Typen', en: 'The eight types' } },
    { t: { de: '<table><tr><th>Typ</th><th>Bit</th><th>Bereich</th></tr><tr><td><code>byte</code></td><td>8</td><td>-128 … 127</td></tr><tr><td><code>short</code></td><td>16</td><td>-32768 … 32767</td></tr><tr><td><code>int</code></td><td>32</td><td>-2147483648 … 2147483647</td></tr><tr><td><code>long</code></td><td>64</td><td>etwa ±9,22 · 10¹⁸</td></tr><tr><td><code>float</code></td><td>32</td><td>etwa 7 Stellen</td></tr><tr><td><code>double</code></td><td>64</td><td>etwa 16 Stellen</td></tr><tr><td><code>char</code></td><td>16</td><td>ein Unicode-Zeichen</td></tr><tr><td><code>boolean</code></td><td></td><td>true, false</td></tr></table><p>Mit n Bit im Zweierkomplement: -2ⁿ⁻¹ bis 2ⁿ⁻¹ - 1. Literale: <code>5L</code> long, <code>2.5f</code> float, <code>0x1F</code> hexadezimal, <code>0b101</code> binär, <code>1_000_000</code>.</p>', en: '<table><tr><th>Type</th><th>Bits</th><th>Range</th></tr><tr><td><code>byte</code></td><td>8</td><td>-128 … 127</td></tr><tr><td><code>short</code></td><td>16</td><td>-32768 … 32767</td></tr><tr><td><code>int</code></td><td>32</td><td>-2147483648 … 2147483647</td></tr><tr><td><code>long</code></td><td>64</td><td>about ±9.22 · 10¹⁸</td></tr><tr><td><code>float</code></td><td>32</td><td>about 7 digits</td></tr><tr><td><code>double</code></td><td>64</td><td>about 16 digits</td></tr><tr><td><code>char</code></td><td>16</td><td>one Unicode character</td></tr><tr><td><code>boolean</code></td><td></td><td>true, false</td></tr></table><p>With n bits in two’s complement: -2ⁿ⁻¹ to 2ⁿ⁻¹ - 1. Literals: <code>5L</code> long, <code>2.5f</code> float, <code>0x1F</code> hexadecimal, <code>0b101</code> binary, <code>1_000_000</code>.</p>' } },
    { h: { de: 'Umwandlung', en: 'Conversion' } },
    { t: { de: 'Implizit: <code>byte → short → int → long → float → double</code> und <code>char → int</code>. In Gegenrichtung nur mit Cast. <code>boolean</code> lässt sich nie umwandeln. Bei ganzen Zahlen werden die oberen Bits einfach abgeschnitten:', en: 'Implicit: <code>byte → short → int → long → float → double</code> and <code>char → int</code>. The other way only with a cast. <code>boolean</code> never converts. For integers the upper bits are simply cut off:' } },
    { viz: 'castbits' },
    { h: { de: 'Ganzzahldivision', en: 'Integer division' } },
    { code: { quelle: r`class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2);            // int / int = int
        System.out.println(7 / 2.0);          // double gewinnt
        System.out.println((double) (7 / 2)); // zu spaet gecastet
        System.out.println((double) 7 / 2);   // richtig
        System.out.println(-7 / 2 + " " + -7 % 2);
        System.out.println(0.1 + 0.2);
        System.out.println(Integer.MAX_VALUE + 1);
    }
}`, ausgabe: '3\n3.5\n3.0\n3.5\n-3 -1\n0.30000000000000004\n-2147483648' } },
    { falle: { de: '<code>byte b = 10; b = b + 1;</code> ist ein <b>Compilerfehler</b>, denn <code>b + 1</code> ist <code>int</code>. <code>b += 1;</code> und <code>b++;</code> casten versteckt und sind erlaubt. Und: Ein Überlauf meldet sich nie, er rechnet still falsch weiter.', en: '<code>byte b = 10; b = b + 1;</code> is a <b>compile error</b> because <code>b + 1</code> is an <code>int</code>. <code>b += 1;</code> and <code>b++;</code> hide a cast and are allowed. And: an overflow never reports itself, it silently carries on wrong.' } },
    { quiz: { quelle: r`class Main {
    public static void main(String[] args) {
        int teilbar = 0;
        for (int i = 1; i <= 10; i++) {
            double h = i / 2;
            if (h * 2 == i) teilbar++;
        }
        System.out.println(teilbar);
    }
}`, antwort: '5', de: '<code>i / 2</code> rechnet mit int und schneidet ab, erst danach wird in double umgewandelt. Nur gerade i bestehen den Test.', en: '<code>i / 2</code> is an int division that truncates, only then is it converted to double. Only even i pass the test.' } }],
  start: r`class Main {
    static double mittelwert(double[] werte) {
        double summe = 0;
        for (double w : werte) {
            summe += w;
        }
        return summe / werte.length;
    }

    public static void main(String[] args) {
        System.out.println(mittelwert(new double[]{1.2, 3.4, 5.6}));

        int zahlA = 4711;
        byte zahlB = (byte) zahlA;
        System.out.println(Integer.toBinaryString(zahlA) + " = " + zahlA);
        System.out.println(Integer.toBinaryString(zahlB) + " = " + zahlB);
        // Probieren Sie 200 und 256.
    }
}
`
};
