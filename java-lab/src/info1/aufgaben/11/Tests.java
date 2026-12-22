class JTests {
    static final double[][] H = {{6, 8}, {3, 4}, {0, 9}};
    static void t(String name, int exp, double[][] p, double x, double y, double r) { JT.eq(name, exp, () -> Giessroboter.naechste(p, x, y, r)); }
    public static void main(String[] args) {
        t("Roboter bei (0,0)§Robot at (0,0)", 1, H, 0, 0, 20);
        t("Roboter bei (0,10)§Robot at (0,10)", 2, H, 0, 10, 20);
        t("Genau an der Grenze: Abstand 5, Reichweite 5§Exactly on the limit: distance 5, range 5", 1, H, 0, 0, 5);
        t("Keine erreichbar§None reachable", -1, H, 0, 0, 4.9);
        t("Roboter steht auf der Pflanze§Robot stands on the plant", 0, H, 6, 8, 0);
        t("Negative Koordinaten§Negative coordinates", 1, new double[][]{{5, 5}, {-1, -1}}, 0, 0, 10);
        t("Gleicher Abstand: kleinerer Index§Equal distance: smaller index", 0, new double[][]{{0, 2}, {2, 0}, {-2, 0}}, 0, 0, 10);
        t("Leer§Empty", -1, new double[][]{}, 0, 0, 10);
        t("null§null", -1, null, 0, 0, 10);
    }
}
