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
        // Dein Code
    }

    void fahre(int schritte) {
        // Dein Code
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
        System.out.println(o[0] + " " + o[1] + " " + o[2]); // erwartet: 2 2 3
    }
}
