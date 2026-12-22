class JTests {
    static void t(String name, int exp, int[] m, int[] p) { JT.eq(name, exp, () -> Kassenbon.summe(m, p)); }
    public static void main(String[] args) {
        t("2 x 120 und 6 x 45§2 x 120 and 6 x 45", 483, new int[]{2, 6}, new int[]{120, 45});
        t("5 Stück: noch kein Rabatt§5 pieces: no discount yet", 500, new int[]{5}, new int[]{100});
        t("Rabatt abrunden: 15 x 67 = 1005§Round the discount down: 15 x 67 = 1005", 905, new int[]{15}, new int[]{67});
        t("Genau 5000§Exactly 5000", 4750, new int[]{5}, new int[]{1000});
        t("4999: kein Abzug§4999: nothing off", 4999, new int[]{1}, new int[]{4999});
        t("Abzug nur einmal§Taken off only once", 11750, new int[]{1, 1}, new int[]{6000, 6000});
        t("Negative Position überspringen§Skip a negative position", 300, new int[]{-3, 3, 3}, new int[]{100, 100, -100});
        t("Verschiedene Längen§Different lengths", -1, new int[]{1, 2}, new int[]{100});
        t("null§null", -1, null, new int[]{100});
        t("Leerer Bon§Empty receipt", 0, new int[]{}, new int[]{});
    }
}
