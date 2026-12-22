class JTests {
    static java.util.ArrayList<Geraet> l(Geraet... g) { java.util.ArrayList<Geraet> l = new java.util.ArrayList<>(); for (Geraet x : g) l.add(x); return l; }
    public static void main(String[] args) {
        JT.eq("Ofen: 3 Tage, Lieferung einmal§Ofen: 3 days, delivery once", 4500, () -> new Ofen("XL", 1000, 3).miete(3));
        JT.eq("Ofen: 6, 7, 14 und 15 Tage§Ofen: 6, 7, 14 and 15 days", new int[]{7500, 7500, 13500, 14500}, () -> { Geraet o = new Ofen("XL", 1000, 3); return new int[]{o.miete(6), o.miete(7), o.miete(14), o.miete(15)}; });
        JT.eq("Formenset: pro Stück§Formenset: per piece", 3500, () -> new Formenset("Sterne", 50, 10).miete(8));
        JT.eq("Kautionen§Deposits", new int[]{12000, 2000}, () -> new int[]{new Ofen("XL", 1000, 3).kaution(), new Formenset("Sterne", 50, 10).kaution()});
        JT.eq("0 Tage: Exception mit Text§0 days: exception with text", "Tage: 0", () -> { try { new Formenset("Sterne", 50, 10).miete(0); return "keine Exception"; } catch (IllegalArgumentException e) { return e.getMessage(); } });
        JT.eq("Ordnung: Kaution vor Name§Order: deposit before name", true, () -> new Formenset("Zimtsterne", 1, 5).compareTo(new Ofen("Alt", 1, 1)) < 0 && new Ofen("Alt", 1, 1).compareTo(new Formenset("Zimtsterne", 1, 5)) > 0);
        JT.eq("Ordnung: gleiche Kaution, dann Name§Order: equal deposit, then name", true, () -> new Formenset("Herzen", 1, 20).compareTo(new Ofen("Mini", 1, 1)) < 0 && new Ofen("Mini", 1, 1).compareTo(new Ofen("Mini", 9, 1)) == 0);
        JT.eq("guenstigstes hängt von den Tagen ab§guenstigstes depends on the days", "Sterne Mini", () -> { java.util.ArrayList<Geraet> l = l(new Ofen("Mini", 100, 1), new Formenset("Sterne", 50, 10)); return Verleih.guenstigstes(l, 1).getName() + " " + Verleih.guenstigstes(l, 10).getName(); });
        JT.eq("guenstigstes: Gleichstand und leer§guenstigstes: tie and empty", "A null", () -> Verleih.guenstigstes(l(new Formenset("A", 10, 2), new Formenset("B", 20, 1)), 3).getName() + " " + Verleih.guenstigstes(l(), 3));
        JT.eq("aushang in natürlicher Ordnung§aushang in natural order", "[Herzen: 300, Sterne: 1500, Mini: 1800, XL: 4500]", () -> "" + Verleih.aushang(l(new Ofen("XL", 1000, 3), new Formenset("Sterne", 50, 10), new Ofen("Mini", 100, 1), new Formenset("Herzen", 10, 10)), 3));
        JT.eq("aushang lässt die Liste in Ruhe§aushang leaves the list alone", "XL", () -> { java.util.ArrayList<Geraet> l = l(new Ofen("XL", 1000, 3), new Formenset("Sterne", 50, 10)); Verleih.aushang(l, 3); return l.get(0).getName(); });
        JT.eq("Eine neue Unterklasse funktioniert sofort§A new subclass works at once", "[Waage: 600]", () -> { class Waage extends Geraet { Waage() { super("Waage", 100); } @Override int kaution() { return 0; } } return "" + Verleih.aushang(l(new Waage()), 7); });
    }
}
