class JTests {
    static void m(String name, double exp, int... t) { JT.near(name, exp, () -> Backofen.mittelwert(t)); }
    static void h(String name, int exp, int... t) { JT.eq(name, exp, () -> Backofen.heissester(t)); }
    public static void main(String[] args) {
        m("mittelwert {180,175,-1,200,200}§mittelwert {180,175,-1,200,200}", 188.75, 180, 175, -1, 200, 200);
        m("mittelwert {1,2}: Nachkommastellen§mittelwert {1,2}: decimals", 1.5, 1, 2);
        m("mittelwert {0,4}: 0 ist gültig§mittelwert {0,4}: 0 is valid", 2.0, 0, 4);
        m("mittelwert nur ungültige Werte§mittelwert only invalid values", 0.0, -1, -5);
        m("mittelwert leer§mittelwert empty", 0.0);
        JT.near("mittelwert null§mittelwert null", 0.0, () -> Backofen.mittelwert(null));
        m("mittelwert zweier sehr großer Werte§mittelwert of two very large values", 2147483647.0, Integer.MAX_VALUE, Integer.MAX_VALUE);
        h("heissester: erstes Vorkommen§heissester: first occurrence", 3, 180, 175, -1, 200, 200);
        h("heissester nur negative Werte§heissester only negative values", 1, -9, -2, -5);
        h("heissester leer§heissester empty", -1);
        JT.eq("heissester null§heissester null", -1, () -> Backofen.heissester(null));
    }
}
