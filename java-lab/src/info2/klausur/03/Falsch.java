import java.util.*;
interface Verleihbar { int miete(int t); }
abstract class Geraet implements Verleihbar, Comparable<Geraet> { String n; int p; Geraet(String n, int p) { this.n = n; this.p = p; } String getName() { return n; } abstract int kaution(); public int miete(int t) { return t >= 7 ? p * (t - 1) : p * t; } public int compareTo(Geraet o) { return n.compareTo(o.n); } }
class Ofen extends Geraet { int k; Ofen(String n, int p, int k) { super(n, p); this.k = k; } public int miete(int t) { return super.miete(t) + 1500 * t; } int kaution() { return 4000 * k; } }
class Formenset extends Geraet { int s; Formenset(String n, int p, int s) { super(n, p); this.s = s; } int kaution() { return 200 * s; } }
class Verleih { static Geraet guenstigstes(ArrayList<Geraet> l, int t) { Geraet m = null; for (Geraet g : l) if (m == null || g.miete(t) <= m.miete(t)) m = g; return m; } static ArrayList<String> aushang(ArrayList<Geraet> l, int t) { Collections.sort(l); ArrayList<String> r = new ArrayList<>(); for (Geraet g : l) r.add(g.getName() + ": " + g.miete(t)); return r; } }
