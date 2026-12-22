import java.util.ArrayList;

class Samenbaum {
    private class Knoten {
        private int nr;
        private Knoten links;
        private Knoten rechts;

        Knoten(int nr) { this.nr = nr; }
    }

    private Knoten wurzel;

    boolean add(int nr) {
        if (wurzel == null) { //@1
            wurzel = new Knoten(nr);
            return true;
        }
        Knoten k = wurzel;
        while (k.nr != nr) {
            if (nr < k.nr) {
                if (k.links == null) { //@2
                    k.links = new Knoten(nr);
                    return true;
                }
                k = k.links;
            } else {
                if (k.rechts == null) {
                    k.rechts = new Knoten(nr);
                    return true;
                }
                k = k.rechts;
            }
        }
        return false; //@3
    }

    int vergleiche(int nr) {
        int anzahl = 0;
        Knoten k = wurzel;
        while (k != null) {
            anzahl++; //@4
            if (k.nr == nr) return anzahl;
            k = nr < k.nr ? k.links : k.rechts;
        }
        return anzahl;
    }

    int hoehe() { return hoehe(wurzel); }

    private int hoehe(Knoten k) { //@5
        if (k == null) return 0;
        return 1 + Math.max(hoehe(k.links), hoehe(k.rechts)); //@6
    }

    ArrayList<Integer> sortiert() {
        ArrayList<Integer> liste = new ArrayList<>();
        sammle(wurzel, liste);
        return liste;
    }

    private void sammle(Knoten k, ArrayList<Integer> liste) {
        if (k == null) return;
        sammle(k.links, liste); //@7
        liste.add(k.nr);
        sammle(k.rechts, liste);
    }
}

class Main {
    public static void main(String[] args) {
        Samenbaum b = new Samenbaum();
        int[] nummern = {40, 20, 60, 10, 30};
        for (int n : nummern) b.add(n);
        System.out.println(b.sortiert()); // [10, 20, 30, 40, 60]
        System.out.println(b.hoehe() + " " + b.vergleiche(30) + " " + b.vergleiche(50)); // 3 3 2
    }
}
