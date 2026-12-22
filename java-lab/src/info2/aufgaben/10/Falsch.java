import java.util.ArrayList;
class Keks { private String s; private int g; Keks(String s, int g) { this.s = s; this.g = g; } public boolean equals(Keks k) { return s == k.s && g == k.g; } }
class Dose { private ArrayList<Keks> l = new ArrayList<>(); void add(Keks k) { l.add(k); } int size() { return l.size(); } boolean enthaelt(Keks m) { return l.contains(m); } boolean nimm(Keks m) { return l.remove(m); } int zaehle(Keks m) { int n = 0; for (Keks k : l) if (k.equals(m)) n++; return n; } }
