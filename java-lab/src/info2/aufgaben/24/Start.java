class Ventil {
    private boolean offen;
    private int fehler;

    void oeffne()      { offen = true; }
    void schliesse()   { offen = false; }
    boolean istOffen() { return offen; }
    void meldeFehler() { fehler++; }
    int getFehler()    { return fehler; }

    void fliesse(int ml) {
        if (ml > 5000) throw new ArithmeticException("Zu viel Druck");
    }
}

class Anlage {
    static int giesse(Ventil v, String[] mengen) {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        Ventil v = new Ventil();
        String[] heute = {"200", "viel", "150"};
        System.out.println(Anlage.giesse(v, heute) + " " + v.getFehler()); // erwartet: 350 1
        String[] morgen = {"100", "-5"};
        try {
            Anlage.giesse(v, morgen);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage() + " " + v.istOffen()); // erwartet: Negative Menge: -5 false
        }
    }
}
