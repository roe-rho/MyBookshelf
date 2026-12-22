import java.util.HashMap;

abstract class Artikel {
    private String name;
    private int preis;

    Artikel(String name, int preis) {
        this.name = name;
        this.preis = preis;
    }

    String getName() { return name; }
    int getPreis()   { return preis; }

    abstract int kosten(int menge);
}

class StueckWare extends Artikel {
    StueckWare(String name, int preis) { super(name, preis); }

    @Override
    int kosten(int menge) {
        // Dein Code
        return 0;
    }
}

class MengenWare extends Artikel {
    MengenWare(String name, int preis) { super(name, preis); }

    @Override
    int kosten(int menge) {
        // Dein Code
        return 0;
    }
}

class AusverkauftException extends Exception {
    AusverkauftException(String name, int fehlmenge) {
        // Dein Code
    }

    int getFehlmenge() {
        // Dein Code
        return 0;
    }
}

class Hofladen {
    void liefere(Artikel a, int menge) {
        // Dein Code
    }

    int bestand(String name) {
        // Dein Code
        return 0;
    }

    int verkaufe(String name, int menge) throws AusverkauftException {
        // Dein Code
        return 0;
    }

    int tagesumsatz(String[] zettel) {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        Hofladen h = new Hofladen();
        h.liefere(new StueckWare("Birne", 60), 5);
        h.liefere(new MengenWare("Ei", 30), 30);
        String[] zettel = {"Birne 3", "Kiwi 1", "Birne 4", "Ei 10"};
        // erwartet zuerst die Meldungen: Unbekannt: Kiwi / Birne: 2 fehlen
        System.out.println(h.tagesumsatz(zettel)); // erwartet: 450
        System.out.println(h.bestand("Birne")); // erwartet: 2
    }
}
