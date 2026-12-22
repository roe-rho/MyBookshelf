class Messreihe {
    private int[] werte;

    Messreihe(int[] werte) {
        this.werte = werte == null ? new int[0] : kopiere(werte); //@1
    }

    int[] getWerte() {
        return kopiere(werte); //@2
    }

    private int[] kopiere(int[] a) {
        int[] neu = new int[a.length]; //@3
        for (int i = 0; i < a.length; i++) {
            neu[i] = a[i];
        }
        return neu;
    }

    boolean korrigiere(int index, int wert) {
        if (index < 0 || index >= werte.length) return false; //@4
        if (wert < 0 || wert > 300) return false;
        werte[index] = wert; //@5
        return true;
    }

    int getMax() {
        if (werte.length == 0) return -1;
        int max = werte[0]; //@6
        for (int w : werte) {
            if (w > max) max = w;
        }
        return max;
    }
}

class Main {
    public static void main(String[] args) {
        int[] fuehler = {180, 200, 190};
        Messreihe m = new Messreihe(fuehler);
        fuehler[0] = 999;
        System.out.println(m.getMax()); // 200
    }
}
