class JTests {
    static java.util.ArrayList<Beitrag> l(Object... o) { java.util.ArrayList<Beitrag> l = new java.util.ArrayList<>(); for (int i = 0; i < o.length; i += 3) l.add(new Beitrag((String) o[i], (Integer) o[i + 1], (Integer) o[i + 2])); return l; }
    static void r(String name, String exp, Object... o) { JT.eq(name, exp, () -> "" + Wettbewerb.rangliste(l(o))); }
    static void u(String name, String exp, Object... o) { JT.eq(name, exp, () -> "" + Wettbewerb.urkunden(l(o))); }
    public static void main(String[] args) {
        r("Meiste Punkte zuerst§Most points first", "[C, A, B]", "A", 50, 10, "B", 40, 10, "C", 90, 10);
        r("Gleiche Punkte: kürzere Zeit zuerst§Equal points: shorter time first", "[B, C, A]", "A", 50, 90, "B", 50, 30, "C", 50, 60);
        r("Auch die Zeit gleich: Name§Time equal too: name", "[Apfel, Birne, Mohn]", "Mohn", 50, 30, "Apfel", 50, 30, "Birne", 50, 30);
        r("Alle Regeln zusammen§All rules together", "[Mohn, Beere, Rose, Nuss]", "Nuss", 80, 60, "Rose", 95, 90, "Beere", 95, 90, "Mohn", 95, 70);
        r("Leere Liste§Empty list", "[]");
        JT.eq("Übergebene Liste unverändert§Passed list unchanged", "[A, B]", () -> { java.util.ArrayList<Beitrag> l = l("A", 1, 1, "B", 2, 1); Wettbewerb.rangliste(l); Wettbewerb.urkunden(l); return "" + l; });
        u("Urkunden ohne Gleichstand§Certificates without ties", "[1. B, 2. A]", "A", 1, 1, "B", 2, 1);
        u("Zwei erste, dann Platz 3§Two firsts, then place 3", "[1. A, 1. B, 3. C]", "C", 10, 5, "B", 20, 5, "A", 20, 5);
        u("Gleiche Punkte, andere Zeit: kein Gleichstand§Equal points, other time: no tie", "[1. B, 2. A]", "A", 20, 9, "B", 20, 5);
        u("Drei auf Platz 2§Three in second place", "[1. X, 2. A, 2. B, 2. C, 5. D]", "D", 1, 1, "C", 5, 5, "B", 5, 5, "A", 5, 5, "X", 9, 9);
    }
}
