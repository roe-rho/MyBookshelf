class Orchidee { private String name; private Orchidee mutter; Orchidee(String n, Orchidee m) { name = n; mutter = m; } String getName() { return name; }
 int generation() { int g = 1; for (Orchidee p = mutter; p != null; p = p.mutter) g++; return g; } Orchidee urahnin() { return mutter == null ? this : mutter; }
 boolean stammtVon(Orchidee o) { for (Orchidee p = this; p != null; p = p.mutter) if (p.name.equals(o.name)) return true; return false; } Orchidee naechsteGemeinsame(Orchidee o) { return urahnin(); } }
