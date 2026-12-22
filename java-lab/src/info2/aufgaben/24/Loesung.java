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
        int summe = 0;
        v.oeffne();
        try { //@1
            for (String text : mengen) {
                int ml;
                try {
                    ml = Integer.parseInt(text); //@2
                } catch (NumberFormatException e) { //@3
                    v.meldeFehler();
                    continue;
                }
                if (ml < 0) throw new IllegalArgumentException("Negative Menge: " + ml); //@4
                v.fliesse(ml);
                summe += ml;
            }
        } finally { //@5
            v.schliesse();
        }
        return summe; //@6
    }
}

class Main {
    public static void main(String[] args) {
        Ventil v = new Ventil();
        String[] heute = {"200", "viel", "150"};
        System.out.println(Anlage.giesse(v, heute) + " " + v.getFehler()); // 350 1
        String[] morgen = {"100", "-5"};
        try {
            Anlage.giesse(v, morgen);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage() + " " + v.istOffen()); // Negative Menge: -5 false
        }
    }
}
