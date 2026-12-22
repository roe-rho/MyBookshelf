class JTests {
    static void t(String name, int exp, int temp, int wasser) { JT.eq(name, exp, () -> new Dampfofen(temp, wasser).getTemperatur()); }
    public static void main(String[] args) {
        t("new Dampfofen(180, 500)§new Dampfofen(180, 500)", 180, 180, 500);
        t("new Dampfofen(300, 500): höchstens 230§new Dampfofen(300, 500): at most 230", 230, 300, 500);
        t("new Dampfofen(180, 0): ohne Wasser§new Dampfofen(180, 0): without water", 100, 180, 0);
        t("new Dampfofen(80, 0)§new Dampfofen(80, 0)", 80, 80, 0);
        t("new Dampfofen(-20, 500)§new Dampfofen(-20, 500)", 0, -20, 500);
        JT.eq("Negatives Wasser wird 0§Negative water becomes 0", new int[]{0, 100}, () -> { Dampfofen d = new Dampfofen(180, -5); return new int[]{d.getWasser(), d.getTemperatur()}; });
        JT.eq("Tank leer: sinkt auf 100§Tank empty: drops to 100", 100, () -> { Dampfofen d = new Dampfofen(180, 500); d.setWasser(0); return d.getTemperatur(); });
        JT.eq("Tank leer bei 60 Grad: bleibt§Tank empty at 60 degrees: stays", 60, () -> { Dampfofen d = new Dampfofen(60, 500); d.setWasser(0); return d.getTemperatur(); });
        JT.eq("Neues Wasser heizt nicht§New water does not heat", 100, () -> { Dampfofen d = new Dampfofen(180, 0); d.setWasser(300); return d.getTemperatur(); });
        JT.eq("Auch über eine Ofen-Variable§Also through an Ofen variable", 230, () -> { Ofen o = new Dampfofen(50, 500); o.setTemperatur(290); return o.getTemperatur(); });
        JT.eq("Normaler Ofen bleibt bei 300§A normal oven keeps 300", 300, () -> new Ofen(400).getTemperatur());
    }
}
