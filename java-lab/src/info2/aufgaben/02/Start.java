class Waage {
    private int summe;

    void lege(int gramm) {
        // Dein Code
    }

    void lege(double kilogramm) {
        // Dein Code
    }

    void lege(int gramm, int anzahl) {
        // Dein Code
    }

    void lege(String text) {
        // Dein Code
    }

    int getGramm() { return summe; }
}

class Main {
    public static void main(String[] args) {
        Waage w = new Waage();
        w.lege(250);
        w.lege(1.5);
        w.lege(60, 3);
        w.lege("2 kg");
        System.out.println(w.getGramm()); // erwartet: 3930
    }
}
