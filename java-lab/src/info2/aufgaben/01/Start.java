class Giesskanne {
    private int groesse;
    private int inhalt;

    Giesskanne() {
        // Dein Code
    }

    Giesskanne(int groesse) {
        // Dein Code
    }

    Giesskanne(int groesse, int inhalt) {
        // Dein Code
    }

    int fuelle(int ml) {
        // Dein Code
        return 0;
    }

    int giesse(int ml) {
        // Dein Code
        return 0;
    }

    int getGroesse() { return groesse; }
    int getInhalt()  { return inhalt; }
}

class Main {
    public static void main(String[] args) {
        Giesskanne k = new Giesskanne(1000, 800);
        System.out.println(k.fuelle(500)); // erwartet: 300
        System.out.println(k.giesse(1200) + " " + k.getInhalt()); // erwartet: 1000 0
    }
}
