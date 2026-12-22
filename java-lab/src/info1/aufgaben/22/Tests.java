class JTests {
    static final int[] F = {18, 20, 24, 26, 28, 32};
    static void t(String name, int exp, int[] f, int w) { JT.eq(name, exp, () -> Backform.passende(f, w)); }
    public static void main(String[] args) {
        t("Genau vorhanden: 26§Exact match: 26", 3, F, 26);
        t("Gleich weit: 25 nimmt die 24§Equally far: 25 takes the 24", 2, F, 25);
        t("Nächstgrößere: 31 nimmt die 32§Next larger: 31 takes the 32", 5, F, 31);
        t("Nächstkleinere: 21 nimmt die 20§Next smaller: 21 takes the 20", 1, F, 21);
        t("Kleiner als alle§Smaller than all", 0, F, 5);
        t("Größer als alle§Larger than all", 5, F, 90);
        t("Eine Form§One tin", 0, new int[]{26}, 40);
        t("Leer§Empty", -1, new int[]{}, 26);
        t("null§null", -1, null, 26);
        JT.eq("Eine Million Formen, 20000 Suchen§One million tins, 20000 searches", "ok", () -> {
            int[] g = new int[1000000]; for (int i = 0; i < g.length; i++) g[i] = 3 * i;
            long start = System.currentTimeMillis();
            for (int i = 0; i < 20000; i++) {
                if (Backform.passende(g, 3 * (999999 - i) - 1) != 999999 - i) return "falsch bei / wrong at " + (3 * (999999 - i) - 1);
                if (System.currentTimeMillis() - start > 2500) return "zu langsam / too slow";
            }
            return "ok";
        });
    }
}
