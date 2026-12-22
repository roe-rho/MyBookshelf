import java.util.ArrayList;

class Samenbaum {
    private class Knoten {
        private int nr;
        private Knoten links;
        private Knoten rechts;

        Knoten(int nr) { this.nr = nr; }
    }

    private Knoten wurzel;

    boolean add(int nr) {
        // Dein Code
        return false;
    }

    int vergleiche(int nr) {
        // Dein Code
        return 0;
    }

    int hoehe() {
        // Dein Code
        return -1;
    }

    ArrayList<Integer> sortiert() {
        ArrayList<Integer> liste = new ArrayList<>();
        // Dein Code
        return liste;
    }
}

class Main {
    public static void main(String[] args) {
        Samenbaum b = new Samenbaum();
        int[] nummern = {40, 20, 60, 10, 30};
        for (int n : nummern) b.add(n);
        System.out.println(b.sortiert()); // erwartet: [10, 20, 30, 40, 60]
        System.out.println(b.hoehe() + " " + b.vergleiche(30) + " " + b.vergleiche(50)); // erwartet: 3 3 2
    }
}
