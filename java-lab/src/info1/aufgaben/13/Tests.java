class JTests {
    static char[][] m(String... z) { char[][] a = new char[z.length][]; for (int i = 0; i < z.length; i++) a[i] = z[i].toCharArray(); return a; }
    static void t(String name, char[][] exp, char[][] in) { JT.eq(name, exp, () -> Pralinenschachtel.drehe(in)); }
    public static void main(String[] args) {
        t("2 x 3§2 x 3", m("DA", "EB", "FC"), m("ABC", "DEF"));
        t("Quadratisch 2 x 2§Square 2 x 2", m("CA", "DB"), m("AB", "CD"));
        t("Eine Zeile wird zur Spalte§One row becomes a column", m("A", "B", "C"), m("ABC"));
        t("Eine Spalte wird zur Zeile§One column becomes a row", m("CBA"), m("A", "B", "C"));
        t("Eine Praline§One chocolate", m("X"), m("X"));
        t("Ohne Zeilen§Without rows", new char[0][0], new char[0][0]);
        t("null§null", null, null);
        JT.eq("Viermal drehen ergibt das Original§Turning four times gives the original", m("ABC", "DEF"), () -> { char[][] a = m("ABC", "DEF"); for (int i = 0; i < 4; i++) a = Pralinenschachtel.drehe(a); return a; });
        JT.eq("Original bleibt unverändert§Original stays unchanged", m("AB", "CD"), () -> { char[][] a = m("AB", "CD"); char[][] b = Pralinenschachtel.drehe(a); b[0][0] = '?'; return a; });
    }
}
