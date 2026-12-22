class JTests {
    static Dose dose() { Dose d = new Dose(); d.add(new Keks("Zimt", 12)); d.add(new Keks("Nuss", 15)); d.add(new Keks("Zimt", 12)); d.add(new Keks("Zimt", 14)); return d; }
    public static void main(String[] args) {
        JT.eq("Gleiche Werte, verschiedene Objekte§Same values, different objects", true, () -> { Object a = new Keks(new String("Zimt"), 12); return a.equals(new Keks("Zimt", 12)); });
        JT.eq("Anderes Gewicht§Different weight", false, () -> { Object a = new Keks("Zimt", 12); return a.equals(new Keks("Zimt", 13)); });
        JT.eq("Andere Sorte§Different kind", false, () -> { Object a = new Keks("Zimt", 12); return a.equals(new Keks("zimt", 12)); });
        JT.eq("Vergleich mit null§Comparison with null", false, () -> { Object a = new Keks("Zimt", 12), n = null; return a.equals(n); });
        JT.eq("Vergleich mit dem Text \"Zimt\"§Comparison with the text \"Zimt\"", false, () -> { Object a = new Keks("Zimt", 12); return a.equals("Zimt"); });
        JT.eq("enthaelt findet einen gleichen Keks§enthaelt finds an equal cookie", true, () -> dose().enthaelt(new Keks("Nuss", 15)));
        JT.eq("nimm entfernt genau einen§nimm removes exactly one", new int[]{3, 1}, () -> { Dose d = dose(); d.nimm(new Keks("Zimt", 12)); return new int[]{d.size(), d.zaehle(new Keks("Zimt", 12))}; });
        JT.eq("nimm ohne Treffer§nimm without a match", new Object[]{false, 4}, () -> { Dose d = dose(); boolean b = d.nimm(new Keks("Mohn", 12)); return new Object[]{b, d.size()}; });
        JT.eq("zaehle§zaehle", 2, () -> dose().zaehle(new Keks("Zimt", 12)));
        JT.eq("zaehle(null)§zaehle(null)", 0, () -> dose().zaehle(null));
    }
}
