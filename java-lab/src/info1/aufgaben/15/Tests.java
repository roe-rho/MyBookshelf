class JTests {
    static void t(String name, int i, int j, int ziel, int... g) { JT.eq(name, new int[]{i, j}, () -> Waagenpaar.paar(g, ziel)); }
    public static void main(String[] args) {
        t("{300,500,200,700} auf 1000§{300,500,200,700} to 1000", 0, 3, 1000, 300, 500, 200, 700);
        t("Nur näherungsweise§Only approximately", 2, 3, 999, 300, 500, 200, 700);
        t("Dieselbe Tüte nicht doppelt§Not the same bag twice", 1, 2, 10, 5, 3, 6);
        t("Erstes genaues Paar§First exact pair", 0, 1, 4, 2, 2, 1, 3);
        t("Gleiches Gewicht: das erste Paar§Equal weight: the first pair", 0, 1, 9, 4, 4, 4);
        t("Alles zu schwer§Everything too heavy", -1, -1, 5, 4, 4);
        t("Nur eine Tüte§Only one bag", -1, -1, 5, 5);
        t("Leer§Empty", -1, -1, 5);
        JT.eq("null§null", new int[]{-1, -1}, () -> Waagenpaar.paar(null, 5));
    }
}
