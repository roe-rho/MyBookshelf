import java.util.ArrayDeque;
import java.util.ArrayList;

class Auftrag {
    private String name;
    private int rest;

    Auftrag(String name, int minuten) {
        this.name = name;
        this.rest = minuten;
    }

    String getName()   { return name; }
    boolean istFertig() { return rest == 0; }

    int backe(int minuten) {
        // Dein Code
        return 0;
    }
}

class Backstube {
    static ArrayList<String> ablauf(ArrayList<Auftrag> auftraege, int takt) {
        ArrayList<String> fertig = new ArrayList<>();
        ArrayDeque<Auftrag> schlange = new ArrayDeque<>();
        // Dein Code
        return fertig;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Auftrag> liste = new ArrayList<>();
        liste.add(new Auftrag("Brot", 10));
        liste.add(new Auftrag("Kekse", 2));
        liste.add(new Auftrag("Torte", 7));
        System.out.println(Backstube.ablauf(liste, 5)); // erwartet: [Kekse 7, Brot 17, Torte 19]
    }
}
