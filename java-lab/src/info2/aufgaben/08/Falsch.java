class Backware { private String name; private int preis; Backware(String n, int p) { name = n; preis = p; } int preis() { return preis; } String info() { return name; } }
class Torte extends Backware { int s; Torte(String n, int p, int s) { super(n, p); this.s = s; } int preis() { return super.preis() * s; } String info() { return super.info() + ", " + s + " Stk."; } }
class Hochzeitstorte extends Torte { int e; Hochzeitstorte(String n, int p, int s, int e) { super(n, p, s); this.e = e; } int preis() { return (super.preis() + 5000) * e; } String info() { return s + " Stk., " + e + " Etagen"; } }
class Kasse { static int summe(Backware[] k) { int s = 0; for (Backware b : k) s += b.preis(); return s; } }
