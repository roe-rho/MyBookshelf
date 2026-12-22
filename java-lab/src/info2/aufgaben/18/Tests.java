class JTests {
    static java.util.ArrayList<Auftrag> l(Object... o) { java.util.ArrayList<Auftrag> l = new java.util.ArrayList<>(); for (int i = 0; i < o.length; i += 2) l.add(new Auftrag((String) o[i], (Integer) o[i + 1])); return l; }
    static void t(String name, String exp, int takt, Object... o) { JT.eq(name, exp, () -> "" + Backstube.ablauf(l(o), takt)); }
    public static void main(String[] args) {
        JT.eq("backe: noch genug nötig§backe: enough still needed", new Object[]{4, false}, () -> { Auftrag a = new Auftrag("A", 10); int m = a.backe(4); return new Object[]{m, a.istFertig()}; });
        JT.eq("backe: nur der Rest§backe: only the rest", new Object[]{3, true}, () -> { Auftrag a = new Auftrag("A", 3); int m = a.backe(5); return new Object[]{m, a.istFertig()}; });
        t("Ein Auftrag, mehrere Runden§One order, several rounds", "[Brot 10]", 4, "Brot", 10);
        t("Kurzer überholt langen§A short one overtakes a long one", "[Kekse 7, Brot 17, Torte 19]", 5, "Brot", 10, "Kekse", 2, "Torte", 7);
        t("Genau ein Takt reicht§Exactly one turn is enough", "[A 5, B 10]", 5, "A", 5, "B", 5);
        t("Takt 1§takt 1", "[B 2, C 5, A 6]", 1, "A", 3, "B", 1, "C", 2);
        t("Riesiger Takt: der Reihe nach§Huge takt: one after another", "[A 3, B 4, C 6]", 1000, "A", 3, "B", 1, "C", 2);
        t("Keine Aufträge§No orders", "[]", 5);
        JT.eq("Die übergebene Liste bleibt gleich lang§The passed list keeps its length", 2, () -> { java.util.ArrayList<Auftrag> l = l("A", 3, "B", 9); Backstube.ablauf(l, 2); return l.size(); });
    }
}
