import java.util.ArrayList;
class Samenbaum { private class K { int n; K l, r; K(int n) { this.n = n; } } private K w; boolean add(int n) { if (w == null) { w = new K(n); return true; } K k = w; while (true) { if (n < k.n) { if (k.l == null) { k.l = new K(n); return true; } k = k.l; } else { if (k.r == null) { k.r = new K(n); return true; } k = k.r; } } }
 int vergleiche(int n) { int a = 0; for (K k = w; k != null && k.n != n; k = n < k.n ? k.l : k.r) a++; return a; } int hoehe() { return h(w); } int h(K k) { return k == null ? 0 : 1 + h(k.l) + h(k.r); }
 ArrayList<Integer> sortiert() { ArrayList<Integer> l = new ArrayList<>(); s(w, l); return l; } void s(K k, ArrayList<Integer> l) { if (k == null) return; l.add(k.n); s(k.l, l); s(k.r, l); } }
