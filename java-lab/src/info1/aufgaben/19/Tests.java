class JTests {
    static void t(String name, int n, int[] exp, int... a) { JT.eq(name, new Object[]{n, exp}, () -> { int k = Etikettenrolle.entferneDoppelte(a); return new Object[]{k, a}; }); }
    public static void main(String[] args) {
        t("{3,3,5,8,8,8}§{3,3,5,8,8,8}", 3, new int[]{3, 5, 8, 0, 0, 0}, 3, 3, 5, 8, 8, 8);
        t("Keine Doppelten§No duplicates", 3, new int[]{1, 2, 3}, 1, 2, 3);
        t("Alle gleich§All equal", 1, new int[]{4, 0, 0, 0}, 4, 4, 4, 4);
        t("0 ist auch eine Nummer§0 is a number too", 3, new int[]{-1, 0, 2, 0, 0}, -1, 0, 0, 2, 2);
        t("Nur Nullen§Only zeros", 1, new int[]{0, 0}, 0, 0);
        t("Ein Etikett§One label", 1, new int[]{9}, 9);
        t("Leer§Empty", 0, new int[]{});
        JT.eq("null§null", 0, () -> Etikettenrolle.entferneDoppelte(null));
    }
}
