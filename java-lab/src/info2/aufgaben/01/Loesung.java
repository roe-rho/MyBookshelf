class Giesskanne {
    private int groesse;
    private int inhalt;

    Giesskanne() {
        this(5000); //@1
    }

    Giesskanne(int groesse) {
        this(groesse, 0); //@1
    }

    Giesskanne(int groesse, int inhalt) {
        this.groesse = Math.max(1, groesse); //@2
        this.fuelle(inhalt); //@3
    }

    int fuelle(int ml) {
        if (ml < 0) return 0;
        int platz = groesse - inhalt; //@4
        int hinein = Math.min(ml, platz); //@5
        inhalt += hinein;
        return ml - hinein;
    }

    int giesse(int ml) {
        if (ml < 0) return 0;
        int heraus = Math.min(ml, inhalt); //@6
        inhalt -= heraus;
        return heraus;
    }

    int getGroesse() { return groesse; }
    int getInhalt()  { return inhalt; }
}

class Main {
    public static void main(String[] args) {
        Giesskanne k = new Giesskanne(1000, 800);
        System.out.println(k.fuelle(500)); // 300
        System.out.println(k.giesse(1200) + " " + k.getInhalt()); // 1000 0
    }
}
