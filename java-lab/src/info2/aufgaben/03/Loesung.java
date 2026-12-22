class Ernteroboter {
    private int breite;
    private int hoehe;
    private int x;
    private int y;
    private int richtung;

    Ernteroboter(int breite, int hoehe) {
        this.breite = breite;
        this.hoehe = hoehe;
    }

    void drehe(int viertel) {
        richtung = rest(richtung + viertel % 4, 4); //@1
    }

    void fahre(int schritte) {
        if (richtung == 0) x = rest(x + schritte % breite, breite); //@2
        if (richtung == 1) y = rest(y + schritte % hoehe, hoehe); //@3
        if (richtung == 2) x = rest(x - schritte % breite, breite); //@4
        if (richtung == 3) y = rest(y - schritte % hoehe, hoehe);
    }

    /** Rest bei Division durch n, immer von 0 bis n - 1. */
    private int rest(int a, int n) { //@5
        int r = a % n;
        return r < 0 ? r + n : r; //@6
    }

    int[] getOrt() { return new int[]{x, y, richtung}; }
}

class Main {
    public static void main(String[] args) {
        Ernteroboter r = new Ernteroboter(5, 3);
        r.fahre(7);
        r.drehe(-1);
        r.fahre(1);
        int[] o = r.getOrt();
        System.out.println(o[0] + " " + o[1] + " " + o[2]); // 2 2 3
    }
}
