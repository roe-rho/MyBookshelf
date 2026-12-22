import java.util.ArrayList;
import java.util.Collections;

interface Verleihbar {
    int miete(int tage);
}

abstract class Geraet implements Verleihbar, Comparable<Geraet> {
    private String name;
    private int tagespreis;

    Geraet(String name, int tagespreis) {
        this.name = name;
        this.tagespreis = tagespreis;
    }

    String getName() { return name; }

    abstract int kaution();

    @Override
    public int miete(int tage) {
        if (tage < 1) throw new IllegalArgumentException("Tage: " + tage); //@1
        return tagespreis * (tage - tage / 7); //@2
    }

    @Override
    public int compareTo(Geraet o) {
        if (kaution() < o.kaution()) return -1; //@3
        if (kaution() > o.kaution()) return 1;
        return name.compareTo(o.name); //@4
    }
}

class Ofen extends Geraet {
    private int kilowatt;

    Ofen(String name, int tagespreis, int kilowatt) {
        super(name, tagespreis);
        this.kilowatt = kilowatt;
    }

    @Override
    public int miete(int tage) { return super.miete(tage) + 1500; } //@5

    @Override
    int kaution() { return 4000 * kilowatt; }
}

class Formenset extends Geraet {
    private int stueck;

    Formenset(String name, int tagespreis, int stueck) {
        super(name, tagespreis);
        this.stueck = stueck;
    }

    @Override
    public int miete(int tage) { return super.miete(tage) * stueck; } //@6

    @Override
    int kaution() { return 200 * stueck; }
}

class Verleih {
    static Geraet guenstigstes(ArrayList<Geraet> liste, int tage) {
        Geraet min = null;
        for (Geraet g : liste) {
            if (min == null || g.miete(tage) < min.miete(tage)) min = g; //@7
        }
        return min;
    }

    static ArrayList<String> aushang(ArrayList<Geraet> liste, int tage) {
        ArrayList<Geraet> kopie = new ArrayList<>();
        kopie.addAll(liste);
        Collections.sort(kopie); //@8
        ArrayList<String> texte = new ArrayList<>();
        for (Geraet g : kopie) {
            texte.add(g.getName() + ": " + g.miete(tage));
        }
        return texte;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Geraet> liste = new ArrayList<>();
        liste.add(new Ofen("Ofen XL", 1000, 3));
        liste.add(new Formenset("Sterne", 50, 10));
        System.out.println(Verleih.aushang(liste, 3)); // [Sterne: 1500, Ofen XL: 4500]
        Geraet g = Verleih.guenstigstes(liste, 8);
        if (g != null) System.out.println(g.getName()); // Sterne
    }
}
