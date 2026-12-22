import java.util.HashMap;

class Speisekammer {
    private HashMap<String, Integer> vorrat = new HashMap<>();

    void einlagern(String zutat, int gramm) {
        // Dein Code
    }

    int bestand(String zutat) {
        // Dein Code
        return 0;
    }

    boolean koche(HashMap<String, Integer> rezept) {
        // Dein Code
        return false;
    }

    HashMap<String, Integer> einkauf(HashMap<String, Integer> rezept) {
        // Dein Code
        return rezept;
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
        System.out.println(k.koche(kekse) + " " + k.einkauf(kekse)); // erwartet: false {Zucker=50}
        k.einlagern("Zucker", 50);
        System.out.println(k.koche(kekse) + " " + k.bestand("Mehl") + " " + k.sorten()); // erwartet: true 200 1
    }
}
