class JTests {
    static void t(String name, int[] exp, int h, int... a) { JT.eq(name, exp, () -> Orchideenregal.raeumeEin(a, h)); }
    public static void main(String[] args) {
        t("In die Mitte§Into the middle", new int[]{12, 25, 30, 40}, 30, 12, 25, 40);
        t("Ganz vorne§At the very front", new int[]{5, 12, 25}, 5, 12, 25);
        t("Ganz hinten§At the very end", new int[]{12, 25, 99}, 99, 12, 25);
        t("Gleiche Höhe§Equal height", new int[]{12, 25, 25, 25, 31}, 25, 12, 25, 25, 31);
        t("Negative Werte und 0§Negative values and 0", new int[]{-3, -1, 0}, -1, -3, 0);
        t("Leeres Regal§Empty shelf", new int[]{7}, 7);
        JT.eq("null§null", new int[]{7}, () -> Orchideenregal.raeumeEin(null, 7));
        JT.eq("Altes Array bleibt unverändert§Old array stays unchanged", new int[]{1, 3}, () -> { int[] a = {1, 3}; Orchideenregal.raeumeEin(a, 2); return a; });
    }
}
