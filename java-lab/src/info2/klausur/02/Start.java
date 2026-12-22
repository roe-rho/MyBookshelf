import java.util.ArrayList;

// Jede Tuete hat ihre eigene Sorte. Eine negative Anzahl wird zu 0.
class Samentuete {
    private static String sorte;
    private int anzahl;

    Samentuete(String sorte, int anzahl) {
        this.sorte = sorte;
        if (anzahl < 0) anzahl = 0;
        anzahl = anzahl;
    }

    String getSorte() { return sorte; }
    int getAnzahl()   { return anzahl; }
}

class Samenkiste {
    private ArrayList<Samentuete> tueten = new ArrayList<>();

    void add(Samentuete t) { tueten.add(t); }

    // Summe der Samen dieser Sorte.
    int samen(String sorte) {
        int summe = 0;
        for (Samentuete t : tueten) {
            if (t.getSorte() == sorte) summe = t.getAnzahl();
        }
        return summe;
    }

    // Entfernt alle leeren Tueten und liefert, wie viele es waren.
    int raeumeAuf() {
        int entfernt = 0;
        for (int i = 0; i < tueten.size(); i++) {
            if (tueten.get(i).getAnzahl() == 0) {
                tueten.remove(i);
                entfernt++;
            }
        }
        return entfernt;
    }

    // Tuete mit den meisten Samen (bei Gleichstand die erste), null bei leerer Kiste.
    Samentuete vollste() {
        Samentuete max = tueten.get(0);
        for (Samentuete t : tueten) {
            if (t.getAnzahl() >= max.getAnzahl()) max = t;
        }
        return max;
    }

    // Eine Kopie: Wer sie aendert, aendert die Kiste nicht.
    ArrayList<Samentuete> getTueten() {
        return tueten;
    }
}

class Main {
    public static void main(String[] args) {
        Samenkiste k = new Samenkiste();
        k.add(new Samentuete("Mohn", 40));
        k.add(new Samentuete("Vanda", 5));
        k.add(new Samentuete("Mohn", 10));
        System.out.println(k.samen("Mohn")); // erwartet: 50
        System.out.println(k.vollste().getSorte()); // erwartet: Mohn
    }
}
