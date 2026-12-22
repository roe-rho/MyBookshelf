class Messreihe {
    private int[] werte;

    Messreihe(int[] werte) {
        this.werte = werte;   // Reicht das?
    }

    int[] getWerte() {
        return werte;         // Und das?
    }

    boolean korrigiere(int index, int wert) {
        // Dein Code
        return false;
    }

    int getMax() {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        int[] fuehler = {180, 200, 190};
        Messreihe m = new Messreihe(fuehler);
        fuehler[0] = 999;
        System.out.println(m.getMax()); // erwartet: 200
    }
}
