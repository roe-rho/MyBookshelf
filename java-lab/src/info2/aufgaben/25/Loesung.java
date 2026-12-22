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
    int kosten(int menge) { return getPreis() * menge; }
}

class MengenWare extends Artikel {
    MengenWare(String name, int preis) { super(name, preis); }

    @Override
    int kosten(int menge) { return getPreis() * (menge - menge / 10); } //@1
}

class AusverkauftException extends Exception { //@2
    private int fehlmenge;

    AusverkauftException(String name, int fehlmenge) {
        super(name + ": " + fehlmenge + " fehlen"); //@3
        this.fehlmenge = fehlmenge;
    }

    int getFehlmenge() { return fehlmenge; }
}

class Hofladen {
    private HashMap<String, Artikel> sortiment = new HashMap<>();
    private HashMap<String, Integer> bestand = new HashMap<>();

    void liefere(Artikel a, int menge) {
        sortiment.put(a.getName(), a);
        bestand.put(a.getName(), bestand(a.getName()) + menge); //@4
    }

    int bestand(String name) {
        return bestand.containsKey(name) ? bestand.get(name) : 0;
    }

    int verkaufe(String name, int menge) throws AusverkauftException { //@5
        if (!sortiment.containsKey(name)) throw new IllegalArgumentException("Unbekannt: " + name);
        int da = bestand(name);
        if (da < menge) throw new AusverkauftException(name, menge - da); //@6
        bestand.put(name, da - menge);
        return sortiment.get(name).kosten(menge); //@7
    }

    int tagesumsatz(String[] zettel) {
        int summe = 0;
        for (String z : zettel) {
            String[] teile = z.split(" ");
            try { //@8
                summe += verkaufe(teile[0], Integer.parseInt(teile[1]));
            } catch (AusverkauftException e) {
                System.out.println(e.getMessage());
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
        return summe;
    }
}

class Main {
    public static void main(String[] args) {
        Hofladen h = new Hofladen();
        h.liefere(new StueckWare("Birne", 60), 5);
        h.liefere(new MengenWare("Ei", 30), 30);
        String[] zettel = {"Birne 3", "Kiwi 1", "Birne 4", "Ei 10"};
        // zuerst die Meldungen: Unbekannt: Kiwi / Birne: 2 fehlen
        System.out.println(h.tagesumsatz(zettel)); // 450
        System.out.println(h.bestand("Birne")); // 2
    }
}
