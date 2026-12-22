import java.util.HashMap;
import java.util.HashSet;

class Gartenfest {
    private HashMap<String, HashSet<String>> gaeste = new HashMap<>();

    void einladen(String gast) {
        if (!gaeste.containsKey(gast)) { //@1
            gaeste.put(gast, new HashSet<>());
        }
    }

    void melde(String gast, String zutat) {
        einladen(gast);
        gaeste.get(gast).add(zutat); //@2
    }

    boolean darfEssen(String gast, String[] zutaten) {
        if (!gaeste.containsKey(gast)) return false;
        for (String z : zutaten) {
            if (gaeste.get(gast).contains(z)) return false; //@3
        }
        return true;
    }

    boolean fuerAlle(String[] zutaten) {
        for (String gast : gaeste.keySet()) { //@4
            if (!darfEssen(gast, zutaten)) return false;
        }
        return true;
    }

    HashSet<String> haeufig() {
        HashSet<String> gesehen = new HashSet<>();
        HashSet<String> mehrfach = new HashSet<>();
        for (String gast : gaeste.keySet()) {
            for (String z : gaeste.get(gast)) { //@5
                if (!gesehen.add(z)) mehrfach.add(z); //@6
            }
        }
        return mehrfach;
    }
}

class Main {
    public static void main(String[] args) {
        Gartenfest f = new Gartenfest();
        f.melde("Ida", "Nuss");
        f.melde("Ben", "Nuss");
        f.melde("Ben", "Ei");
        f.einladen("Kim");
        String[] kuchen = {"Mehl", "Ei"};
        System.out.println(f.darfEssen("Ida", kuchen) + " " + f.fuerAlle(kuchen)); // true false
        System.out.println(f.haeufig()); // [Nuss]
    }
}
