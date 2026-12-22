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
        ArrayList<Beitrag> kopie = new ArrayList<>();
        kopie.addAll(beitraege); //@1
        Comparator<Beitrag> regel = Comparator.comparing(Beitrag::getPunkte) //@2
                .reversed() //@3
                .thenComparing(Beitrag::getZeit) //@4
                .thenComparing(Beitrag::getName);
        kopie.sort(regel);
        return kopie;
    }

    static ArrayList<String> urkunden(ArrayList<Beitrag> beitraege) {
        ArrayList<String> texte = new ArrayList<>();
        ArrayList<Beitrag> sortiert = rangliste(beitraege); //@5
        int platz = 1;
        for (int i = 0; i < sortiert.size(); i++) {
            Beitrag b = sortiert.get(i);
            if (i > 0 && !gleichauf(b, sortiert.get(i - 1))) platz = i + 1; //@6
            texte.add(platz + ". " + b.getName());
        }
        return texte;
    }

    private static boolean gleichauf(Beitrag a, Beitrag b) {
        return a.getPunkte() == b.getPunkte() && a.getZeit() == b.getZeit(); //@7
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Beitrag> alle = new ArrayList<>();
        alle.add(new Beitrag("Nuss", 80, 60));
        alle.add(new Beitrag("Rose", 95, 90));
        alle.add(new Beitrag("Beere", 95, 90));
        alle.add(new Beitrag("Mohn", 95, 70));
        System.out.println(Wettbewerb.rangliste(alle)); // [Mohn, Beere, Rose, Nuss]
        System.out.println(Wettbewerb.urkunden(alle)); // [1. Mohn, 2. Beere, 2. Rose, 4. Nuss]
    }
}
