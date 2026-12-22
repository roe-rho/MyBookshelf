class JTests {
    static void s(String name, String exp, String... c) { JT.eq(name, exp, () -> "" + Gewaechshaus.sortiert(c)); }
    static void v(String name, int exp, String a, String b) { JT.eq(name, exp, () -> new Platz(a).compareTo(new Platz(b))); }
    static java.util.ArrayList<Platz> l(String... c) { java.util.ArrayList<Platz> l = new java.util.ArrayList<>(); for (String x : c) l.add(new Platz(x)); return l; }
    public static void main(String[] args) {
        v("B2 vor B12§B2 before B12", -1, "B2", "B12");
        v("B1 nach A99: der Buchstabe entscheidet§B1 after A99: the letter decides", 1, "B1", "A99");
        v("A1 vor D1: genau -1§A1 before D1: exactly -1", -1, "A1", "D1");
        v("B2 und B02 sind gleich§B2 and B02 are equal", 0, "B2", "B02");
        JT.eq("toString ohne führende Null§toString without a leading zero", "B2", () -> new Platz("B02").toString());
        s("Alles sortiert§Everything sorted", "[A7, A30, B2, B12, C1]", "B12", "C1", "A7", "B2", "A30");
        s("Doppelte bleiben§Duplicates stay", "[A1, A1, A10]", "A1", "A10", "A1");
        s("Nichts zu sortieren§Nothing to sort", "[]");
        JT.eq("letzter: B9, B10, A50§letzter: B9, B10, A50", "B10", () -> "" + Gewaechshaus.letzter(l("B9", "B10", "A50")));
        JT.eq("letzter lässt die Liste in Ruhe§letzter leaves the list alone", "[C3, A1, B2]", () -> { java.util.ArrayList<Platz> l = l("C3", "A1", "B2"); Gewaechshaus.letzter(l); return "" + l; });
        JT.eq("letzter: leer§letzter: empty", null, () -> Gewaechshaus.letzter(l()));
    }
}
