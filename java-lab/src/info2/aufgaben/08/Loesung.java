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
    private int stuecke; //@1

    Torte(String name, int preis, int stuecke) {
        super(name, preis); //@2
        this.stuecke = stuecke;
    }

    @Override
    int preis() { return super.preis() * stuecke; } //@3

    @Override
    String info() { return super.info() + ", " + stuecke + " Stk."; } //@4
}

class Hochzeitstorte extends Torte {
    private int etagen;

    Hochzeitstorte(String name, int preis, int stuecke, int etagen) {
        super(name, preis, stuecke);
        this.etagen = etagen;
    }

    @Override
    int preis() { return super.preis() * etagen + 5000; } //@5

    @Override
    String info() { return super.info() + ", " + etagen + " Etagen"; }
}

class Kasse {
    static int summe(Backware[] korb) {
        int summe = 0;
        for (Backware b : korb) {
            if (b != null) summe += b.preis(); //@6
        }
        return summe;
    }
}

class Main {
    public static void main(String[] args) {
        Backware[] korb = {new Backware("Brezel", 80), new Torte("Nuss", 300, 12), new Hochzeitstorte("Rose", 400, 10, 3)};
        for (Backware b : korb) System.out.println(b.info() + ": " + b.preis());
        // in drei Zeilen: Brezel: 80 / Nuss, 12 Stk.: 3600 / Rose, 10 Stk., 3 Etagen: 17000
        System.out.println(Kasse.summe(korb)); // 20680
    }
}
