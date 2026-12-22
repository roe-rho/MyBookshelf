import java.util.HashMap;

class Speisekammer {
    private HashMap<String, Integer> vorrat = new HashMap<>();

    void einlagern(String zutat, int gramm) {
        if (gramm < 1) return;
        vorrat.put(zutat, bestand(zutat) + gramm); //@1
    }

    int bestand(String zutat) {
        if (!vorrat.containsKey(zutat)) return 0; //@2
        return vorrat.get(zutat);
    }

    boolean koche(HashMap<String, Integer> rezept) {
        if (!einkauf(rezept).isEmpty()) return false; //@3
        for (String zutat : rezept.keySet()) { //@4
            int rest = bestand(zutat) - rezept.get(zutat);
            if (rest == 0) vorrat.remove(zutat); //@5
            else vorrat.put(zutat, rest);
        }
        return true;
    }

    HashMap<String, Integer> einkauf(HashMap<String, Integer> rezept) {
        HashMap<String, Integer> fehlt = new HashMap<>();
        for (String zutat : rezept.keySet()) {
            int luecke = rezept.get(zutat) - bestand(zutat); //@6
            if (luecke > 0) fehlt.put(zutat, luecke);
        }
        return fehlt;
    }

    int sorten() { return vorrat.size(); }
}

class Main {
    public static void main(String[] args) {
        Speisekammer k = new Speisekammer();
        k.einlagern("Mehl", 500);
        k.einlagern("Zucker", 100);
        HashMap<String, Integer> kekse = new HashMap<>();
        kekse.put("Mehl", 300);
        kekse.put("Zucker", 150);
        System.out.println(k.koche(kekse) + " " + k.einkauf(kekse)); // false {Zucker=50}
        k.einlagern("Zucker", 50);
        System.out.println(k.koche(kekse) + " " + k.bestand("Mehl") + " " + k.sorten()); // true 200 1
    }
}
