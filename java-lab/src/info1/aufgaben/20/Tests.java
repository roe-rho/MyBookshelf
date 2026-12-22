class JTests {
    static void t(String name, int[] stat, int[] exp, int... a) { JT.eq(name, new Object[]{stat, exp}, () -> { int[] s = Kuchenvitrine.sortiere(a); return new Object[]{s, a}; }); }
    public static void main(String[] args) {
        t("{250,400,180,320}§{250,400,180,320}", new int[]{3, 3}, new int[]{400, 320, 250, 180}, 250, 400, 180, 320);
        t("Schon absteigend§Already descending", new int[]{1, 0}, new int[]{9, 5, 1}, 9, 5, 1);
        t("Umgekehrt§Reversed", new int[]{4, 6}, new int[]{4, 3, 2, 1}, 1, 2, 3, 4);
        t("Gleiche Preise§Equal prices", new int[]{1, 0}, new int[]{7, 7, 7}, 7, 7, 7);
        t("Zwei Kuchen§Two cakes", new int[]{2, 1}, new int[]{2, 1}, 1, 2);
        t("Ein Kuchen§One cake", new int[]{0, 0}, new int[]{5}, 5);
        t("Leer§Empty", new int[]{0, 0}, new int[]{});
        JT.eq("null§null", new int[]{0, 0}, () -> Kuchenvitrine.sortiere(null));
    }
}
