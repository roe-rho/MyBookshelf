import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;

class Kuchen {
    static int anzahl = 0;
    private String name;

    Kuchen() { this("Natur"); }

    Kuchen(String name) {
        this.name = name;
        anzahl++;
    }

    String getName()          { return name; }
    void setName(String name) { this.name = name; }
    String art()              { return "Kuchen"; }
    String info()             { return art() + ":" + name; }
}

class Torte extends Kuchen {
    private int etagen;

    Torte(int etagen) { this.etagen = etagen; }

    Torte(String name, int etagen) {
        super(name);
        this.etagen = etagen;
    }

    @Override String art()  { return "Torte"; }
    @Override String info() { return super.info() + "/" + etagen; }
}

class Main {
    static int zaehler = 0;

    static String typ(Kuchen k) { return "K"; }
    static String typ(Torte t)  { return "T"; }

    static void tausche(Kuchen a, Kuchen b) {
        Kuchen h = a;
        a = b;
        b = h;
        a.setName("Neu");
    }

    static int teile(int a, int b) {
        try {
            return a / b;
        } catch (ArithmeticException e) {
            zaehler += 10;
            return -1;
        } finally {
            zaehler++;
        }
    }

    static void pruefe(int n) {
        if (n < 0) throw new IllegalArgumentException("!" + n);
    }

    public static void main(String[] args) {
        Kuchen k = new Kuchen();
        Torte t = new Torte("Mohn", 3);
        System.out.println(k.info() + " " + t.info());            // Zeile 1

        Kuchen x = new Torte(2);
        System.out.println(x.info() + " " + Kuchen.anzahl);       // Zeile 2

        System.out.println(typ(x) + typ(t) + " " + (x instanceof Torte)); // Zeile 3

        Kuchen y = k;
        y.setName("Zitrone");
        System.out.println(k.getName() + " " + (k == y));         // Zeile 4

        tausche(k, t);
        System.out.println(k.getName() + " " + t.getName());      // Zeile 5

        ArrayList<Integer> liste = new ArrayList<>();
        liste.add(5);
        liste.add(1);
        liste.add(3);
        liste.remove(1);
        liste.add(0, 7);
        System.out.println(liste);                                // Zeile 6

        ArrayList<Integer> zweite = liste;
        ArrayList<Integer> dritte = new ArrayList<>();
        dritte.addAll(liste);
        zweite.add(9);
        dritte.clear();
        System.out.println(liste.size() + " " + dritte.isEmpty()); // Zeile 7

        ArrayDeque<String> d = new ArrayDeque<>();
        d.offerLast("A");
        d.offerFirst("B");
        d.offerLast("C");
        System.out.println(d.pollLast() + d.peekLast() + d.size()); // Zeile 8

        HashSet<String> menge = new HashSet<>();
        boolean eins = menge.add("Ei");
        boolean zwei = menge.add("Ei");
        menge.add("Mehl");
        System.out.println(eins + " " + zwei + " " + menge.size()); // Zeile 9

        HashMap<String, Integer> vorrat = new HashMap<>();
        vorrat.put("Ei", 2);
        vorrat.put("Milch", 1);
        vorrat.put("Ei", vorrat.get("Ei") + 3);
        System.out.println(vorrat.get("Ei") + " " + vorrat.size() + " " + vorrat.get("Zimt")); // Zeile 10

        System.out.println(teile(7, 0) + " " + teile(7, 2) + " " + zaehler); // Zeile 11

        String s = "";
        try {
            s += "a";
            pruefe(-1);
            s += "b";
        } catch (IllegalArgumentException e) {
            s += e.getMessage();
        } finally {
            s += "f";
        }
        s += "e";
        System.out.println(s);                                    // Zeile 12
    }
}
