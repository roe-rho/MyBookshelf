import java.util.ArrayList;

// Jede Tuete hat ihre eigene Sorte. Eine negative Anzahl wird zu 0.
class Samentuete {
    private String sorte; //@1
    private int anzahl;

    Samentuete(String sorte, int anzahl) {
        this.sorte = sorte;
        if (anzahl < 0) anzahl = 0;
        this.anzahl = anzahl; //@2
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
            if (t.getSorte().equals(sorte)) summe += t.getAnzahl(); //@3
        }
        return summe;
    }

    // Entfernt alle leeren Tueten und liefert, wie viele es waren.
    int raeumeAuf() {
        int entfernt = 0;
        for (int i = tueten.size() - 1; i >= 0; i--) { //@4
            if (tueten.get(i).getAnzahl() == 0) {
                tueten.remove(i);
                entfernt++;
            }
        }
        return entfernt;
    }

    // Tuete mit den meisten Samen (bei Gleichstand die erste), null bei leerer Kiste.
    Samentuete vollste() {
        if (tueten.isEmpty()) return null; //@5
        Samentuete max = tueten.get(0);
        for (Samentuete t : tueten) {
            if (t.getAnzahl() > max.getAnzahl()) max = t; //@6
        }
        return max;
    }

    // Eine Kopie: Wer sie aendert, aendert die Kiste nicht.
    ArrayList<Samentuete> getTueten() {
        ArrayList<Samentuete> kopie = new ArrayList<>(); //@7
        kopie.addAll(tueten);
        return kopie;
    }
}

class Main {
    public static void main(String[] args) {
        Samenkiste k = new Samenkiste();
        k.add(new Samentuete("Mohn", 40));
        k.add(new Samentuete("Vanda", 5));
        k.add(new Samentuete("Mohn", 10));
        System.out.println(k.samen("Mohn")); // 50
        System.out.println(k.vollste().getSorte()); // Mohn
    }
}
