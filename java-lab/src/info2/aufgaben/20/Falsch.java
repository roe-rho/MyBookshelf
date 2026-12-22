import java.util.*;
class Beitrag { private String n; private int p, z; Beitrag(String n, int p, int z) { this.n = n; this.p = p; this.z = z; } String getName() { return n; } int getPunkte() { return p; } int getZeit() { return z; } public String toString() { return n; } }
class Wettbewerb { static ArrayList<Beitrag> rangliste(ArrayList<Beitrag> l) { Comparator<Beitrag> c = Comparator.comparing(Beitrag::getPunkte).thenComparing(Beitrag::getZeit).thenComparing(Beitrag::getName).reversed(); l.sort(c); return l; }
 static ArrayList<String> urkunden(ArrayList<Beitrag> l) { ArrayList<String> t = new ArrayList<>(); int i = 1; for (Beitrag b : rangliste(l)) t.add(i++ + ". " + b.getName()); return t; } }
