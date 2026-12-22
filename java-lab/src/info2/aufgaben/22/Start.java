import java.util.HashMap;
import java.util.HashSet;

class Gartenfest {
    private HashMap<String, HashSet<String>> gaeste = new HashMap<>();

    void einladen(String gast) {
        // Dein Code
    }

    void melde(String gast, String zutat) {
        // Dein Code
    }

    boolean darfEssen(String gast, String[] zutaten) {
        // Dein Code
        return false;
    }

    boolean fuerAlle(String[] zutaten) {
        // Dein Code
        return false;
    }

    HashSet<String> haeufig() {
        // Dein Code
        return new HashSet<>();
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
        System.out.println(f.darfEssen("Ida", kuchen) + " " + f.fuerAlle(kuchen)); // erwartet: true false
        System.out.println(f.haeufig()); // erwartet: [Nuss]
    }
}
