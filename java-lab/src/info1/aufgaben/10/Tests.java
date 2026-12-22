class JTests {
    static void t(String name, double exp, double... w) { JT.near(name, exp, () -> Backtemperatur.bereinigt(w)); }
    public static void main(String[] args) {
        t("{180,20,182,999}§{180,20,182,999}", 181.0, 180, 20, 182, 999);
        t("Drei Werte: der mittlere bleibt§Three values: the middle one stays", 5.0, 7, 3, 5);
        t("Höchster Wert doppelt§Highest value twice", 8.0, 8, 2, 8);
        t("Alle gleich§All equal", 9.5, 9.5, 9.5, 9.5, 9.5);
        t("Nur negative Werte (Gefrierfach)§Only negative values (freezer)", -18.0, -17, -18, -30);
        t("Nachkommastellen§Decimals", 2.5, 0, 2, 3, 10);
        t("Zwei Werte§Two values", 0.0, 4, 6);
        t("Leer§Empty", 0.0);
        JT.near("null§null", 0.0, () -> Backtemperatur.bereinigt(null));
        JT.eq("Array bleibt unverändert§Array stays unchanged", new double[]{3, 1, 2}, () -> { double[] w = {3, 1, 2}; Backtemperatur.bereinigt(w); return w; });
    }
}
