class JTests {
    static java.util.ArrayList<Integer> l(int... a) { java.util.ArrayList<Integer> r = new java.util.ArrayList<>(); for (int x : a) r.add(x); return r; }
    static void n(String name, String exp, int nr, int... a) { JT.eq(name, exp, () -> { java.util.ArrayList<Integer> b = l(a); boolean ok = Beet.nimm(b, nr); return ok + " " + b; }); }
    static void j(String name, String exp, int nr, int... a) { JT.eq(name, exp, () -> { java.util.ArrayList<Integer> b = l(a); int k = Beet.jaete(b, nr); return k + " " + b; }); }
    static void m(String name, String exp, java.util.ArrayList<Integer> a, java.util.ArrayList<Integer> b) { JT.eq(name, exp, () -> "" + Beet.mische(a, b)); }
    public static void main(String[] args) {
        n("nimm 1 aus [7, 1, 9]: Nummer, nicht Platz§nimm 1 from [7, 1, 9]: number, not place", "true [7, 9]", 1, 7, 1, 9);
        n("nimm 0 aus [5, 6]: nicht vorhanden§nimm 0 from [5, 6]: not there", "false [5, 6]", 0, 5, 6);
        n("nimm nur den ersten§nimm only the first", "true [3, 8, 3]", 8, 8, 3, 8, 3);
        n("nimm mit großer Nummer 4711§nimm with the large number 4711", "true [1]", 4711, 1, 4711);
        j("jaete: zwei nebeneinander§jaete: two next to each other", "3 [2, 5]", 4, 4, 4, 2, 5, 4);
        j("jaete: alle§jaete: all", "3 []", 1000, 1000, 1000, 1000);
        j("jaete: keiner§jaete: none", "0 [1, 2]", 9, 1, 2);
        m("mische gleich lang§mische, equal length", "[1, 10, 2, 20]", l(1, 2), l(10, 20));
        m("mische: a länger§mische: a longer", "[1, 10, 2, 3, 4]", l(1, 2, 3, 4), l(10));
        m("mische: a leer§mische: a empty", "[10, 20]", l(), l(10, 20));
        JT.eq("mische lässt a und b in Ruhe§mische leaves a and b alone", "[1, 2] [3]", () -> { java.util.ArrayList<Integer> a = l(1, 2), b = l(3); Beet.mische(a, b).add(99); return a + " " + b; });
    }
}
