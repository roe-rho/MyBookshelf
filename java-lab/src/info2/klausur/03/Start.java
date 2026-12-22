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
        // Dein Code
        return 0;
    }

    @Override
    public int compareTo(Geraet o) {
        // Dein Code
        return 0;
    }
}

class Ofen extends Geraet {
    Ofen(String name, int tagespreis, int kilowatt) {
        super(name, tagespreis);
        // Dein Code
    }

    @Override
    int kaution() {
        // Dein Code
        return 0;
    }
}

class Formenset extends Geraet {
    Formenset(String name, int tagespreis, int stueck) {
        super(name, tagespreis);
        // Dein Code
    }

    @Override
    int kaution() {
        // Dein Code
        return 0;
    }
}

class Verleih {
    static Geraet guenstigstes(ArrayList<Geraet> liste, int tage) {
        // Dein Code
        return null;
    }

    static ArrayList<String> aushang(ArrayList<Geraet> liste, int tage) {
        ArrayList<String> texte = new ArrayList<>();
        // Dein Code
        return texte;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Geraet> liste = new ArrayList<>();
        liste.add(new Ofen("Ofen XL", 1000, 3));
        liste.add(new Formenset("Sterne", 50, 10));
        System.out.println(Verleih.aushang(liste, 3)); // erwartet: [Sterne: 1500, Ofen XL: 4500]
        Geraet g = Verleih.guenstigstes(liste, 8);
        if (g != null) System.out.println(g.getName()); // erwartet: Sterne
    }
}
