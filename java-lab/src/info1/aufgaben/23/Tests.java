class JTests {
    static final int[] P = {89, 60, 45, 30, 25, 12};
    static void t(String name, int exp, int[] p, int x) { JT.eq(name, exp, () -> Preisregal.suche(p, x)); }
    public static void main(String[] args) {
        t("In der Mitte: 45§In the middle: 45", 2, P, 45);
        t("Ganz links: 89§Far left: 89", 0, P, 89);
        t("Ganz rechts: 12§Far right: 12", 5, P, 12);
        t("Fehlt dazwischen: 50§Missing in between: 50", -1, P, 50);
        t("Teurer als alle§More expensive than all", -1, P, 100);
        t("Billiger als alle§Cheaper than all", -1, P, 1);
        t("Ein Element, Treffer§One element, hit", 0, new int[]{7}, 7);
        t("Ein Element, kein Treffer§One element, no hit", -1, new int[]{7}, 8);
        t("Leer§Empty", -1, new int[]{}, 7);
        t("null§null", -1, null, 7);
        JT.eq("Jedes von 1000 Elementen wird gefunden§Each of 1000 elements is found", "ok", () -> { int[] g = new int[1000]; for (int i = 0; i < 1000; i++) g[i] = 5000 - 5 * i; for (int i = 0; i < 1000; i++) if (Preisregal.suche(g, g[i]) != i) return "Index " + i; return "ok"; });
    }
}
