class Bluetenkette { private class Knoten { String f; Knoten n; Knoten(String f) { this.f = f; } } private Knoten kopf;
 void add(String f) { Knoten x = new Knoten(f); if (kopf == null) { kopf = x; return; } Knoten k = kopf; while (k.n != null) k = k.n; k.n = x; }
 void umdrehen() { Knoten v = null, k = kopf; while (k != null && k.n != null) { Knoten r = k.n; k.n = v; v = k; k = r; } kopf = v; }
 int ausduennen() { int e = 0; for (Knoten k = kopf; k != null && k.n != null; k = k.n) { if (k.f.equals(k.n.f)) { k.n = k.n.n; e++; if (k.n == null) break; } } return e; }
 public String toString() { String s = ""; for (Knoten k = kopf; k != null; k = k.n) s += k.f + " "; return s.trim(); } }
