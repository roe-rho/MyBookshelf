class Verlauf<T> { //@1
    private class Knoten {
        private T wert;
        private Knoten vorheriger;
        private Knoten naechster;

        Knoten(T wert) { this.wert = wert; }
    }

    private Knoten jetzt;

    void oeffne(T wert) {
        Knoten neu = new Knoten(wert);
        neu.vorheriger = jetzt; //@2
        if (jetzt != null) jetzt.naechster = neu; //@3
        jetzt = neu;
    }

    T zurueck() {
        if (jetzt == null || jetzt.vorheriger == null) return null; //@4
        jetzt = jetzt.vorheriger; //@5
        return jetzt.wert;
    }

    T vor() {
        if (jetzt == null || jetzt.naechster == null) return null;
        jetzt = jetzt.naechster;
        return jetzt.wert;
    }

    T aktuell() {
        return jetzt == null ? null : jetzt.wert;
    }

    int anzahl() {
        if (jetzt == null) return 0;
        int n = 1; //@6
        for (Knoten k = jetzt.vorheriger; k != null; k = k.vorheriger) n++;
        for (Knoten k = jetzt.naechster; k != null; k = k.naechster) n++;
        return n;
    }
}

class Main {
    public static void main(String[] args) {
        Verlauf<String> v = new Verlauf<>();
        v.oeffne("Brot");
        v.oeffne("Torte");
        v.oeffne("Kekse");
        v.zurueck();
        System.out.println(v.zurueck()); // Brot
        v.oeffne("Suppe");
        System.out.println(v.vor() + " " + v.anzahl()); // null 2
    }
}
