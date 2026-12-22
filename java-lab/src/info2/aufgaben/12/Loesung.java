import java.util.ArrayList;

interface Verkaeuflich {
    int preis();
}

interface Verderblich {
    boolean istFrisch(int tag);
}

class Brot implements Verkaeuflich, Verderblich { //@1
    private int preis;
    private int gebackenAm;

    Brot(int preis, int gebackenAm) {
        this.preis = preis;
        this.gebackenAm = gebackenAm;
    }
    @Override public int preis() { return preis; }
    @Override public boolean istFrisch(int tag) { return tag >= gebackenAm && tag <= gebackenAm + 2; } //@2
}

class Kerze implements Verkaeuflich {
    private int preis;

    Kerze(int preis) { this.preis = preis; }
    @Override public int preis() { return preis; }
}

class Teigprobe implements Verderblich {
    private int haltbarBis;

    Teigprobe(int haltbarBis) { this.haltbarBis = haltbarBis; }
    @Override public boolean istFrisch(int tag) { return tag <= haltbarBis; }
}

class Theke {
    static int wert(ArrayList<Verkaeuflich> ware, int tag) { //@3
        int summe = 0;
        for (Verkaeuflich v : ware) {
            if (istAlt(v, tag)) continue;
            summe += v.preis(); //@4
        }
        return summe;
    }

    static int entsorge(ArrayList<Object> alles, int tag) {
        int anzahl = 0;
        for (int i = alles.size() - 1; i >= 0; i--) { //@5
            if (istAlt(alles.get(i), tag)) {
                alles.remove(i);
                anzahl++;
            }
        }
        return anzahl;
    }

    private static boolean istAlt(Object o, int tag) {
        return o instanceof Verderblich && !((Verderblich) o).istFrisch(tag); //@6
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Verkaeuflich> ware = new ArrayList<>();
        ware.add(new Brot(350, 10));
        ware.add(new Brot(300, 7));
        ware.add(new Kerze(150));
        System.out.println(Theke.wert(ware, 11)); // 500
    }
}
