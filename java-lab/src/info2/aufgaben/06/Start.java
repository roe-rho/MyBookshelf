class Orchidee {
    private String name;
    private Orchidee mutter;

    Orchidee(String name, Orchidee mutter) {
        this.name = name;
        this.mutter = mutter;
    }

    String getName() { return name; }

    int generation() {
        // Dein Code
        return -1;
    }

    Orchidee urahnin() {
        // Dein Code
        return null;
    }

    boolean stammtVon(Orchidee o) {
        // Dein Code
        return false;
    }

    Orchidee naechsteGemeinsame(Orchidee o) {
        // Dein Code
        return this;
    }
}

class Main {
    public static void main(String[] args) {
        Orchidee vanda = new Orchidee("Vanda", null);
        Orchidee lila = new Orchidee("Lila", vanda);
        Orchidee blau = new Orchidee("Blau", vanda);
        Orchidee enkelin = new Orchidee("Nachtblau", blau);
        System.out.println(enkelin.generation()); // erwartet: 2
        System.out.println(enkelin.naechsteGemeinsame(lila).getName()); // erwartet: Vanda
    }
}
