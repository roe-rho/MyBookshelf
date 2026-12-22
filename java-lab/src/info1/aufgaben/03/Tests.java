class JTests {
    static void t(String name, int[] exp, int... p) { JT.eq(name, exp, () -> Punkterichter.spiegel(p)); }
    public static void main(String[] args) {
        t("{95,60,74,20}§{95,60,74,20}", new int[]{1, 0, 2, 0, 1, 2}, 95, 60, 74, 20);
        t("Alle unteren Grenzen: 91,75,58,50,0§All lower limits: 91,75,58,50,0", new int[]{1, 1, 1, 1, 1, 0}, 91, 75, 58, 50, 0);
        t("Knapp darunter: 90,74,57,49§Just below: 90,74,57,49", new int[]{0, 1, 1, 1, 1, 1}, 90, 74, 57, 49);
        t("Tippfehler -1 und 101 zählen nicht§Typing errors -1 and 101 do not count", new int[]{1, 0, 0, 0, 0, 0}, -1, 101, 100);
        t("Nur Tippfehler§Only typing errors", new int[]{0, 0, 0, 0, 0, -1}, -5, 200);
        t("Gleichstand: bessere Note§Tie: the better grade", new int[]{0, 2, 0, 0, 2, 1}, 10, 80, 20, 80);
        t("Leer§Empty", new int[]{0, 0, 0, 0, 0, -1});
        JT.eq("null§null", new int[]{0, 0, 0, 0, 0, -1}, () -> Punkterichter.spiegel(null));
    }
}
