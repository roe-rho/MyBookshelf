class JTests {
    static Samenbaum b(int... n) { Samenbaum b = new Samenbaum(); for (int x : n) b.add(x); return b; }
    public static void main(String[] args) {
        JT.eq("sortiert§sortiert", "[10, 20, 30, 40, 60]", () -> "" + b(40, 20, 60, 10, 30).sortiert());
        JT.eq("add: neu und doppelt§add: new and duplicate", new Object[]{true, false, "[20, 40]"}, () -> { Samenbaum b = b(40); boolean x = b.add(20), y = b.add(20); return new Object[]{x, y, "" + b.sortiert()}; });
        JT.eq("add: Wurzel doppelt§add: root twice", false, () -> b(40).add(40));
        JT.eq("vergleiche: Wurzel, Blatt, fehlend§vergleiche: root, leaf, missing", new int[]{1, 3, 2}, () -> { Samenbaum b = b(40, 20, 60, 10, 30); return new int[]{b.vergleiche(40), b.vergleiche(30), b.vergleiche(50)}; });
        JT.eq("hoehe: gut verteilt§hoehe: well spread", 3, () -> b(40, 20, 60, 10, 30, 50, 70).hoehe());
        JT.eq("hoehe: aufsteigend eingefügt§hoehe: inserted in ascending order", 5, () -> b(1, 2, 3, 4, 5).hoehe());
        JT.eq("hoehe: linke Seite tiefer§hoehe: left side deeper", 4, () -> b(50, 40, 60, 30, 20).hoehe());
        JT.eq("Leerer Baum§Empty tree", new Object[]{0, 0, "[]"}, () -> { Samenbaum b = b(); return new Object[]{b.hoehe(), b.vergleiche(5), "" + b.sortiert()}; });
        JT.eq("Negative Nummern und 0§Negative numbers and 0", "[-5, 0, 3]", () -> "" + b(0, 3, -5).sortiert());
        JT.eq("Aufsteigend eingefügt: viele Vergleiche§Inserted ascending: many comparisons", new int[]{5, 5}, () -> { Samenbaum b = b(1, 2, 3, 4, 5); return new int[]{b.vergleiche(5), b.vergleiche(99)}; });
    }
}
