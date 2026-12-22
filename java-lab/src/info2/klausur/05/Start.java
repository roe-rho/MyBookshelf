import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;

class KursException extends Exception {
    KursException(String text) { super(text); }
}

class Kurs implements Comparable<Kurs> {
    private String name;
    private int plaetze;

    Kurs(String name, int plaetze) {
        this.name = name;
        this.plaetze = plaetze;
    }

    boolean anmelden(String person) throws KursException {
        // Dein Code
        return false;
    }

    String abmelden(String person) throws KursException {
        // Dein Code
        return null;
    }

    @Override
    public int compareTo(Kurs o) {
        // Dein Code
        return 0;
    }

    @Override
    public String toString() {
        // Dein Code
        return "";
    }
}

class Kursbuch {
    void neu(String name, int plaetze) {
        // Dein Code
    }

    int verarbeite(String[] zeilen) {
        // Dein Code
        return 0;
    }

    ArrayList<Kurs> uebersicht() {
        // Dein Code
        return new ArrayList<>();
    }
}

class Main {
    public static void main(String[] args) {
        Kursbuch b = new Kursbuch();
        b.neu("Brot", 2);
        b.neu("Torten", 5);
        String[] zeilen = {"+;Brot;Ida", "+;Brot;Ben", "+;Brot;Kim", "+;Brot;Ida", "-;Brot;Ben", "+;Eis;Ida"};
        System.out.println(b.verarbeite(zeilen)); // erwartet: 2
        System.out.println(b.uebersicht()); // erwartet: [Brot 2/2, Torten 0/5]
    }
}
