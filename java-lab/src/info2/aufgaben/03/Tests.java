class JTests {
    interface Tun { void mit(Ernteroboter r); }
    static void t(String name, int b, int h, int[] exp, Tun x) { JT.eq(name, exp, () -> { Ernteroboter r = new Ernteroboter(b, h); x.mit(r); return r.getOrt(); }); }
    public static void main(String[] args) {
        t("fahre(3)§fahre(3)", 5, 3, new int[]{3, 0, 0}, r -> r.fahre(3));
        t("Rechts über den Rand: fahre(7)§Over the right edge: fahre(7)", 5, 3, new int[]{2, 0, 0}, r -> r.fahre(7));
        t("Rückwärts über den Rand: fahre(-1)§Backwards over the edge: fahre(-1)", 5, 3, new int[]{4, 0, 0}, r -> r.fahre(-1));
        t("Nach unten§Downwards", 5, 3, new int[]{0, 1, 1}, r -> { r.drehe(1); r.fahre(4); });
        t("Nach links§To the left", 5, 3, new int[]{3, 0, 2}, r -> { r.drehe(2); r.fahre(2); });
        t("Nach oben, links gedreht§Upwards, turned left", 5, 3, new int[]{0, 2, 3}, r -> { r.drehe(-1); r.fahre(1); });
        t("drehe(-5) und drehe(9)§drehe(-5) and drehe(9)", 5, 3, new int[]{0, 0, 0}, r -> { r.drehe(-5); r.drehe(9); });
        t("Genau eine Runde§Exactly one lap", 5, 3, new int[]{0, 0, 0}, r -> r.fahre(-5));
        t("Riesige Zahl von x = 4 aus§Huge number starting at x = 4", 5, 3, new int[]{1, 0, 0}, r -> { r.fahre(4); r.fahre(2147483647); });
        t("Feld 1 x 1§Field 1 x 1", 1, 1, new int[]{0, 0, 2}, r -> { r.drehe(2); r.fahre(12); });
        t("Hin und zurück§There and back", 7, 4, new int[]{0, 0, 2}, r -> { r.fahre(5); r.drehe(2); r.fahre(5); });
    }
}
