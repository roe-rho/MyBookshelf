import java.util.*;
class Platz implements Comparable<Platz> { String c; Platz(String c) { this.c = c; } public int compareTo(Platz o) { return c.compareTo(o.c); } public String toString() { return c; } }
class Gewaechshaus { static ArrayList<Platz> sortiert(String[] a) { ArrayList<Platz> l = new ArrayList<>(); for (String s : a) l.add(new Platz(s)); Collections.sort(l); return l; } static Platz letzter(ArrayList<Platz> p) { return p.get(p.size() - 1); } }
