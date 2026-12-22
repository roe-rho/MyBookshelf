class JTests {
    static void t(String name, String exp, int n) { JT.eq(name, exp, () -> Etagentorte.torte(n)); }
    public static void main(String[] args) {
        t("2 Etagen§2 tiers", "  *\n  *\n ***\n ***\n=====", 2);
        t("1 Etage§1 tier", " *\n *\n===", 1);
        t("3 Etagen§3 tiers", "   *\n   *\n  ***\n  ***\n *****\n *****\n=======", 3);
        t("0 Etagen§0 tiers", "", 0);
        t("Negativ§Negative", "", -4);
        JT.eq("12 Etagen: 24 Zeilen und Platte§12 tiers: 24 lines and plate", 25, () -> Etagentorte.torte(12).split("\n").length);
    }
}
