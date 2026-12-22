class Backware {
    private String name;
    private int preis;

    Backware(String name, int preis) {
        this.name = name;
        this.preis = preis;
    }

    int preis()   { return preis; }
    String info() { return name; }
}

class Torte extends Backware {
    Torte(String name, int preis, int stuecke) {
        super(name, preis);
        // Dein Code
    }
}

class Hochzeitstorte extends Torte {
    Hochzeitstorte(String name, int preis, int stuecke, int etagen) {
        super(name, preis, stuecke);
        // Dein Code
    }
}

class Kasse {
    static int summe(Backware[] korb) {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        Backware[] korb = {new Backware("Brezel", 80), new Torte("Nuss", 300, 12), new Hochzeitstorte("Rose", 400, 10, 3)};
        for (Backware b : korb) System.out.println(b.info() + ": " + b.preis());
        // erwartet in drei Zeilen: Brezel: 80 / Nuss, 12 Stk.: 3600 / Rose, 10 Stk., 3 Etagen: 17000
        System.out.println(Kasse.summe(korb)); // erwartet: 20680
    }
}
