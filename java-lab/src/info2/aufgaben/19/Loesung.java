import java.util.ArrayList;
import java.util.Collections;

class Platz implements Comparable<Platz> { //@1
    private char reihe;
    private int nummer;

    Platz(String code) {
        this.reihe = code.charAt(0);
        this.nummer = Integer.parseInt(code.substring(1)); //@2
    }

    @Override
    public int compareTo(Platz o) {
        if (this.reihe != o.reihe) return this.reihe < o.reihe ? -1 : 1; //@3
        if (this.nummer != o.nummer) return this.nummer < o.nummer ? -1 : 1; //@4
        return 0;
    }

    @Override
    public String toString() {
        return "" + reihe + nummer; //@5
    }
}

class Gewaechshaus {
    static ArrayList<Platz> sortiert(String[] codes) {
        ArrayList<Platz> liste = new ArrayList<>();
        for (String c : codes) {
            liste.add(new Platz(c));
        }
        Collections.sort(liste); //@6
        return liste;
    }

    static Platz letzter(ArrayList<Platz> plaetze) {
        Platz max = null;
        for (Platz p : plaetze) {
            if (max == null || p.compareTo(max) > 0) max = p; //@7
        }
        return max;
    }
}

class Main {
    public static void main(String[] args) {
        String[] codes = {"B12", "A7", "B2", "A30"};
        ArrayList<Platz> liste = Gewaechshaus.sortiert(codes);
        System.out.println(liste); // [A7, A30, B2, B12]
        System.out.println(Gewaechshaus.letzter(liste)); // B12
    }
}
