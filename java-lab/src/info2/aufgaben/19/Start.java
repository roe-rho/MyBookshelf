import java.util.ArrayList;
import java.util.Collections;

class Platz implements Comparable<Platz> {
    // Welche Attribute?

    Platz(String code) {
        // Dein Code
    }

    @Override
    public int compareTo(Platz o) {
        // Dein Code
        return 0;
    }

    @Override
    public String toString() {
        // Dein Code
        return "";
    }
}

class Gewaechshaus {
    static ArrayList<Platz> sortiert(String[] codes) {
        ArrayList<Platz> liste = new ArrayList<>();
        // Dein Code
        return liste;
    }

    static Platz letzter(ArrayList<Platz> plaetze) {
        // Dein Code
        return null;
    }
}

class Main {
    public static void main(String[] args) {
        String[] codes = {"B12", "A7", "B2", "A30"};
        ArrayList<Platz> liste = Gewaechshaus.sortiert(codes);
        System.out.println(liste); // erwartet: [A7, A30, B2, B12]
        System.out.println(Gewaechshaus.letzter(liste)); // erwartet: B12
    }
}
