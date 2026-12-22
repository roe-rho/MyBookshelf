class Weckplan { private class Knoten { int m; Knoten n; Knoten(int m, Knoten n) { this.m = m; this.n = n; } } private Knoten kopf;
 boolean add(int m) { if (kopf == null) { kopf = new Knoten(m, null); return true; } Knoten k = kopf; while (k.n != null && k.n.m < m) k = k.n; k.n = new Knoten(m, k.n); return true; }
 boolean delete(int m) { for (Knoten k = kopf; k != null && k.n != null; k = k.n) if (k.n.m == m) { k.n = k.n.n; return true; } return false; }
 int naechste(int m) { for (Knoten k = kopf; k != null; k = k.n) if (k.m >= m) return k.m; return -1; } public String toString() { String s = ""; for (Knoten k = kopf; k != null; k = k.n) s += k.m + " -> "; return s + "null"; } }
