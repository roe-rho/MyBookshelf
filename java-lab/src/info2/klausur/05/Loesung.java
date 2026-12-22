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
    private ArrayList<String> teilnehmer = new ArrayList<>(); //@1
    private ArrayDeque<String> warteliste = new ArrayDeque<>();

    Kurs(String name, int plaetze) {
        this.name = name;
        this.plaetze = plaetze;
    }

    private int frei() { return plaetze - teilnehmer.size(); } //@2

    boolean anmelden(String person) throws KursException {
        if (teilnehmer.contains(person) || warteliste.contains(person)) { //@3
            throw new KursException("Doppelt: " + person);
        }
        if (frei() > 0) {
            teilnehmer.add(person);
            return true;
        }
        warteliste.offerLast(person);
        return false;
    }

    String abmelden(String person) throws KursException {
        if (teilnehmer.remove(person)) { //@4
            String naechste = warteliste.pollFirst(); //@5
            if (naechste != null) teilnehmer.add(naechste);
            return naechste;
        }
        if (warteliste.remove(person)) return null; //@6
        throw new KursException("Nicht dabei: " + person);
    }

    @Override
    public int compareTo(Kurs o) {
        if (frei() != o.frei()) return frei() < o.frei() ? -1 : 1; //@7
        return name.compareTo(o.name);
    }

    @Override
    public String toString() {
        String s = name + " " + teilnehmer.size() + "/" + plaetze;
        return warteliste.isEmpty() ? s : s + " +" + warteliste.size();
    }
}

class Kursbuch {
    private HashMap<String, Kurs> kurse = new HashMap<>();

    void neu(String name, int plaetze) {
        if (plaetze < 1 || kurse.containsKey(name)) { //@8
            throw new IllegalArgumentException("Kurs nicht moeglich: " + name);
        }
        kurse.put(name, new Kurs(name, plaetze));
    }

    int verarbeite(String[] zeilen) {
        int fehler = 0;
        for (String z : zeilen) {
            String[] t = z.split(";");
            if (t.length != 3 || !kurse.containsKey(t[1])) { //@9
                fehler++;
                continue;
            }
            try { //@10
                if (t[0].equals("+")) kurse.get(t[1]).anmelden(t[2]);
                else if (t[0].equals("-")) kurse.get(t[1]).abmelden(t[2]);
                else fehler++;
            } catch (KursException e) {
                fehler++;
            }
        }
        return fehler;
    }

    ArrayList<Kurs> uebersicht() {
        ArrayList<Kurs> liste = new ArrayList<>();
        for (String name : kurse.keySet()) { //@11
            liste.add(kurse.get(name));
        }
        Collections.sort(liste);
        return liste;
    }
}

class Main {
    public static void main(String[] args) {
        Kursbuch b = new Kursbuch();
        b.neu("Brot", 2);
        b.neu("Torten", 5);
        String[] zeilen = {"+;Brot;Ida", "+;Brot;Ben", "+;Brot;Kim", "+;Brot;Ida", "-;Brot;Ben", "+;Eis;Ida"};
        System.out.println(b.verarbeite(zeilen)); // 2
        System.out.println(b.uebersicht()); // [Brot 2/2, Torten 0/5]
    }
}
