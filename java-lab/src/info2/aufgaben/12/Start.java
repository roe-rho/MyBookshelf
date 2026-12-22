import java.util.ArrayList;

interface Verkaeuflich {
    int preis();
}

interface Verderblich {
    boolean istFrisch(int tag);
}

class Brot implements Verkaeuflich, Verderblich {
    Brot(int preis, int gebackenAm) {
        // Dein Code
    }
    @Override public int preis() { return 0; }
    @Override public boolean istFrisch(int tag) { return false; }
}

class Kerze implements Verkaeuflich {
    Kerze(int preis) {
        // Dein Code
    }
    @Override public int preis() { return 0; }
}

class Teigprobe implements Verderblich {
    Teigprobe(int haltbarBis) {
        // Dein Code
    }
    @Override public boolean istFrisch(int tag) { return false; }
}

class Theke {
    static int wert(ArrayList<Verkaeuflich> ware, int tag) {
        // Dein Code
        return 0;
    }

    static int entsorge(ArrayList<Object> alles, int tag) {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Verkaeuflich> ware = new ArrayList<>();
        ware.add(new Brot(350, 10));
        ware.add(new Brot(300, 7));
        ware.add(new Kerze(150));
        System.out.println(Theke.wert(ware, 11)); // erwartet: 500
    }
}
