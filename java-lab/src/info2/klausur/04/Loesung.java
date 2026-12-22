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
        Knoten treffer = null;
        Knoten vorTreffer = null;
        Knoten vorher = null;
        for (Knoten k = kopf; k != null; k = k.naechster) {
            if (k.ware.equals(ware)) { //@1
                treffer = k;
                vorTreffer = vorher;
            }
            vorher = k;
        }
        if (treffer == null) return false;
        if (vorTreffer == null) kopf = treffer.naechster; //@2
        else vorTreffer.naechster = treffer.naechster;
        return true;
    }

    Kassenband teileNach(String ware) {
        Kassenband rest = new Kassenband();
        for (Knoten k = kopf; k != null; k = k.naechster) {
            if (k.ware.equals(ware)) {
                rest.kopf = k.naechster; //@3
                k.naechster = null; //@4
                return rest;
            }
        }
        return rest;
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
        HashMap<String, Integer> anzahl = new HashMap<>();
        for (String w : waren) {
            if (anzahl.containsKey(w)) anzahl.put(w, anzahl.get(w) + 1); //@5
            else anzahl.put(w, 1);
        }
        String beste = null;
        for (String w : waren) { //@6
            if (beste == null || anzahl.get(w) > anzahl.get(beste)) beste = w; //@7
        }
        return beste;
    }

    static HashMap<Integer, ArrayList<String>> nachLaenge(ArrayList<String> waren) {
        HashMap<Integer, ArrayList<String>> gruppen = new HashMap<>();
        for (String w : waren) {
            if (!gruppen.containsKey(w.length())) {
                gruppen.put(w.length(), new ArrayList<>()); //@8
            }
            ArrayList<String> gruppe = gruppen.get(w.length());
            if (!gruppe.contains(w)) gruppe.add(w); //@9
        }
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
        System.out.println(b.storniere("Ei") + " " + b); // true Mehl > Ei > Hefe > Salz > Ende
        System.out.println(b.teileNach("Ei") + " | " + b); // Hefe > Salz > Ende | Mehl > Ei > Ende
        System.out.println(Statistik.haeufigste(liste)); // Ei
        System.out.println(Statistik.nachLaenge(liste).get(4)); // [Mehl, Hefe, Salz]
    }
}
