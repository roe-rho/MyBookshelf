import java.util.ArrayList;

class Keks {
    private String sorte;
    private int gramm;

    Keks(String sorte, int gramm) {
        this.sorte = sorte;
        this.gramm = gramm;
    }

    // Hier fehlt equals
}

class Dose {
    private ArrayList<Keks> kekse = new ArrayList<>();

    void add(Keks k) { kekse.add(k); }
    int size()       { return kekse.size(); }

    boolean enthaelt(Keks muster) { return kekse.contains(muster); }

    boolean nimm(Keks muster) {
        // Dein Code
        return false;
    }

    int zaehle(Keks muster) {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        Dose d = new Dose();
        d.add(new Keks("Zimt", 12));
        d.add(new Keks("Zimt", 12));
        System.out.println(d.enthaelt(new Keks("Zimt", 12))); // erwartet: true
        System.out.println(d.nimm(new Keks("Zimt", 12)) + " " + d.size()); // erwartet: true 1
    }
}
