import java.util.ArrayList;

class Keks {
    private String sorte;
    private int gramm;

    Keks(String sorte, int gramm) {
        this.sorte = sorte;
        this.gramm = gramm;
    }

    @Override //@1
    public boolean equals(Object o) { //@2
        if (!(o instanceof Keks)) return false; //@3
        Keks k = (Keks) o; //@4
        return gramm == k.gramm && sorte.equals(k.sorte); //@5
    }
}

class Dose {
    private ArrayList<Keks> kekse = new ArrayList<>();

    void add(Keks k) { kekse.add(k); }
    int size()       { return kekse.size(); }

    boolean enthaelt(Keks muster) { return kekse.contains(muster); }

    boolean nimm(Keks muster) {
        return kekse.remove(muster); //@6
    }

    int zaehle(Keks muster) {
        int anzahl = 0;
        for (Keks k : kekse) {
            if (k.equals(muster)) anzahl++; //@7
        }
        return anzahl;
    }
}

class Main {
    public static void main(String[] args) {
        Dose d = new Dose();
        d.add(new Keks("Zimt", 12));
        d.add(new Keks("Zimt", 12));
        System.out.println(d.enthaelt(new Keks("Zimt", 12))); // true
        System.out.println(d.nimm(new Keks("Zimt", 12)) + " " + d.size()); // true 1
    }
}
