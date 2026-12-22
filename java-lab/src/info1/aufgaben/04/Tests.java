class JTests {
    static void t(String name, int[] a, int h, int von, int bis) { JT.eq(name, new int[]{von, bis}, () -> Gewaechshaus.bereich(a, h)); }
    public static void main(String[] args) {
        int[] a = {12, 18, 25, 25, 25, 31, 40};
        t("25 kommt dreimal vor§25 occurs three times", a, 25, 2, 4);
        t("Einzeltreffer am Anfang§Single hit at the start", a, 12, 0, 0);
        t("Einzeltreffer am Ende§Single hit at the end", a, 40, 6, 6);
        t("30 fehlt in der Mitte§30 is missing in the middle", a, 30, -1, -1);
        t("Kleiner als alle§Smaller than all", a, 5, -1, -1);
        t("Größer als alle§Larger than all", a, 99, -1, -1);
        t("Leeres Array§Empty array", new int[]{}, 1, -1, -1);
        t("null§null", null, 1, -1, -1);
        t("Alle gleich§All equal", new int[]{7, 7, 7, 7}, 7, 0, 3);
        t("h = Integer.MAX_VALUE§h = Integer.MAX_VALUE", new int[]{1, Integer.MAX_VALUE, Integer.MAX_VALUE}, Integer.MAX_VALUE, 1, 2);
        JT.eq("Eine Million gleiche Werte, 20000 Suchen: O(log n)§One million equal values, 20000 searches: O(log n)", "ok", () -> {
            int[] g = new int[1000000]; for (int i = 0; i < g.length; i++) g[i] = 5;
            long start = System.currentTimeMillis();
            for (int i = 0; i < 20000; i++) {
                int[] b = Gewaechshaus.bereich(g, 5);
                if (b[0] != 0 || b[1] != 999999) return b[0] + " bis " + b[1];
                if (System.currentTimeMillis() - start > 2500) return "nach " + (i + 1) + " Suchen abgebrochen: zu langsam (O(n)?)";
            }
            return "ok";
        });
    }
}
