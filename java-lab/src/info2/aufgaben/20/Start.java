import java.util.ArrayList;
import java.util.Comparator;

class Beitrag {
    private String name;
    private int punkte;
    private int zeit;

    Beitrag(String name, int punkte, int zeit) {
        this.name = name;
        this.punkte = punkte;
        this.zeit = zeit;
    }

    String getName() { return name; }
    int getPunkte()  { return punkte; }
    int getZeit()    { return zeit; }

    @Override
    public String toString() { return name; }
}

class Wettbewerb {
    static ArrayList<Beitrag> rangliste(ArrayList<Beitrag> beitraege) {
        // Dein Code
        return beitraege;
    }

    static ArrayList<String> urkunden(ArrayList<Beitrag> beitraege) {
        ArrayList<String> texte = new ArrayList<>();
        // Dein Code
        return texte;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Beitrag> alle = new ArrayList<>();
        alle.add(new Beitrag("Nuss", 80, 60));
        alle.add(new Beitrag("Rose", 95, 90));
        alle.add(new Beitrag("Beere", 95, 90));
        alle.add(new Beitrag("Mohn", 95, 70));
        System.out.println(Wettbewerb.rangliste(alle)); // erwartet: [Mohn, Beere, Rose, Nuss]
        System.out.println(Wettbewerb.urkunden(alle)); // erwartet: [1. Mohn, 2. Beere, 2. Rose, 4. Nuss]
    }
}
