class Orchidee {
    private String name;
    private Orchidee mutter; //@1

    Orchidee(String name, Orchidee mutter) {
        this.name = name;
        this.mutter = mutter;
    }

    String getName() { return name; }

    int generation() {
        if (mutter == null) return 0;
        return 1 + mutter.generation(); //@2
    }

    Orchidee urahnin() {
        Orchidee p = this; //@3
        while (p.mutter != null) {
            p = p.mutter;
        }
        return p;
    }

    boolean stammtVon(Orchidee o) {
        if (o == null) return false;
        Orchidee p = this.mutter; //@4
        while (p != null) {
            if (p == o) return true; //@5
            p = p.mutter;
        }
        return false;
    }

    Orchidee naechsteGemeinsame(Orchidee o) {
        Orchidee p = this;
        while (p != null) {
            if (p == o || o.stammtVon(p)) return p; //@6
            p = p.mutter;
        }
        return null; //@7
    }
}

class Main {
    public static void main(String[] args) {
        Orchidee vanda = new Orchidee("Vanda", null);
        Orchidee lila = new Orchidee("Lila", vanda);
        Orchidee blau = new Orchidee("Blau", vanda);
        Orchidee enkelin = new Orchidee("Nachtblau", blau);
        System.out.println(enkelin.generation()); // 2
        System.out.println(enkelin.naechsteGemeinsame(lila).getName()); // Vanda
    }
}
