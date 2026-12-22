import java.util.*;
class Auftrag { private String n; private int r; Auftrag(String n, int m) { this.n = n; r = m; } String getName() { return n; } boolean istFertig() { return r <= 0; } int backe(int m) { r -= m; return m; } }
class Backstube { static ArrayList<String> ablauf(ArrayList<Auftrag> l, int t) { ArrayList<String> f = new ArrayList<>(); int u = 0; while (!l.isEmpty()) { Auftrag a = l.remove(0); u += a.backe(t); if (a.istFertig()) f.add(a.getName() + " " + u); else l.add(a); } return f; } }
