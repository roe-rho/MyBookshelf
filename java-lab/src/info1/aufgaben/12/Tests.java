class JTests {
    static void t(String name, int[] exp, int[][] b) { JT.eq(name, exp, () -> Backblech.vollsteReihe(b)); }
    public static void main(String[] args) {
        t("Gleich viele Kekse: die schwerere Reihe§Same number of cookies: the heavier row", new int[]{1, 2, 60}, new int[][]{{20, 0, 25}, {30, 30}, {0}});
        t("Anzahl schlägt Gewicht§Count beats weight", new int[]{0, 3, 3}, new int[][]{{1, 1, 1}, {500, 500}});
        t("Alles gleich: die obere§All equal: the upper one", new int[]{0, 1, 7}, new int[][]{{0, 7}, {7}, {7, 0, 0}});
        t("Mehr Spalten als Zeilen§More columns than rows", new int[]{0, 5, 15}, new int[][]{{1, 2, 3, 4, 5}});
        t("Leere Reihe und null-Reihe§Empty row and null row", new int[]{2, 1, 9}, new int[][]{{}, null, {9}});
        t("Nur leere Plätze§Only empty places", new int[]{-1, 0, 0}, new int[][]{{0, 0}, {0}});
        t("Kein Blech: {}§No rows: {}", new int[]{-1, 0, 0}, new int[][]{});
        t("null§null", new int[]{-1, 0, 0}, null);
    }
}
