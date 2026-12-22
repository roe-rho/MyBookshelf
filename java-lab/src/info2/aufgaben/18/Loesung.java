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
        int echt = Math.min(minuten, rest); //@1
        rest -= echt;
        return echt;
    }
}

class Backstube {
    static ArrayList<String> ablauf(ArrayList<Auftrag> auftraege, int takt) {
        ArrayList<String> fertig = new ArrayList<>();
        ArrayDeque<Auftrag> schlange = new ArrayDeque<>();
        schlange.addAll(auftraege); //@2
        int uhr = 0;
        while (!schlange.isEmpty()) { //@3
            Auftrag a = schlange.pollFirst(); //@4
            uhr += a.backe(takt); //@5
            if (a.istFertig()) fertig.add(a.getName() + " " + uhr);
            else schlange.offerLast(a); //@6
        }
        return fertig;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Auftrag> liste = new ArrayList<>();
        liste.add(new Auftrag("Brot", 10));
        liste.add(new Auftrag("Kekse", 2));
        liste.add(new Auftrag("Torte", 7));
        System.out.println(Backstube.ablauf(liste, 5)); // [Kekse 7, Brot 17, Torte 19]
    }
}
