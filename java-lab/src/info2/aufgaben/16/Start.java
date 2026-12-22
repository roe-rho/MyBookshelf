class Verlauf<T> {
    private class Knoten {
        private T wert;
        private Knoten vorheriger;
        private Knoten naechster;

        Knoten(T wert) { this.wert = wert; }
    }

    private Knoten jetzt;

    void oeffne(T wert) {
        // Dein Code
    }

    T zurueck() {
        // Dein Code
        return null;
    }

    T vor() {
        // Dein Code
        return null;
    }

    T aktuell() {
        // Dein Code
        return null;
    }

    int anzahl() {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        Verlauf<String> v = new Verlauf<>();
        v.oeffne("Brot");
        v.oeffne("Torte");
        v.oeffne("Kekse");
        v.zurueck();
        System.out.println(v.zurueck()); // erwartet: Brot
        v.oeffne("Suppe");
        System.out.println(v.vor() + " " + v.anzahl()); // erwartet: null 2
    }
}
