import java.util.ArrayList;
import java.util.HashMap;

class Kassenband {
    private class Knoten {
        private String ware;
        private Knoten naechster;

        Knoten(String ware) { this.ware = ware; }
    }

    private Knoten kopf;

    void add(String ware) {
        Knoten neu = new Knoten(ware);
        if (kopf == null) {
            kopf = neu;
            return;
        }
        Knoten k = kopf;
        while (k.naechster != null) k = k.naechster;
        k.naechster = neu;
    }

    boolean storniere(String ware) {
        // Dein Code
        return false;
    }

    Kassenband teileNach(String ware) {
        // Dein Code
        return this;
    }

    @Override
    public String toString() {
        String s = "";
        for (Knoten k = kopf; k != null; k = k.naechster) s += k.ware + " > ";
        return s + "Ende";
    }
}

class Statistik {
    static String haeufigste(ArrayList<String> waren) {
        // Dein Code
        return "";
    }

    static HashMap<Integer, ArrayList<String>> nachLaenge(ArrayList<String> waren) {
        HashMap<Integer, ArrayList<String>> gruppen = new HashMap<>();
        // Dein Code
        return gruppen;
    }
}

class Main {
    public static void main(String[] args) {
        Kassenband b = new Kassenband();
        String[] waren = {"Mehl", "Ei", "Hefe", "Ei", "Salz"};
        ArrayList<String> liste = new ArrayList<>();
        for (String w : waren) {
            b.add(w);
            liste.add(w);
        }
        System.out.println(b.storniere("Ei") + " " + b); // erwartet: true Mehl > Ei > Hefe > Salz > Ende
        System.out.println(b.teileNach("Ei") + " | " + b); // erwartet: Hefe > Salz > Ende | Mehl > Ei > Ende
        System.out.println(Statistik.haeufigste(liste)); // erwartet: Ei
        System.out.println(Statistik.nachLaenge(liste).get(4)); // erwartet: [Mehl, Hefe, Salz]
    }
}
