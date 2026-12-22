class JTests {
    static void t(String name, int exp, Pflanze p, int... grad) { JT.eq(name, exp, () -> p.bedarf(grad)); }
    public static void main(String[] args) {
        t("Orchidee: 24 und 25 Grad§Orchidee: 24 and 25 degrees", 75, new Orchidee(), 24, 25);
        t("Kaktus: 9 und 10 Grad§Kaktus: 9 and 10 degrees", 5, new Kaktus(), 9, 10);
        t("Farn: 20, 21 und 30 Grad§Farn: 20, 21 and 30 degrees", 194, new Farn(), 20, 21, 30);
        t("Farn: Kälte zieht nichts ab§Farn: cold subtracts nothing", 100, new Farn(), 5, -10);
        t("Farn: höchstens MAX§Farn: at most MAX", 1000, new Farn(), 50, 50, 50, 50, 50, 50, 50);
        t("Keine Tage§No days", 0, new Orchidee());
        t("Ganze Woche, Orchidee§Whole week, Orchidee", 240, new Orchidee(), 18, 20, 25, 30, 22, 9, 15);
        t("Ganze Woche, Farn§Whole week, Farn", 418, new Farn(), 18, 20, 25, 30, 22, 9, 15);
        t("Eine neue Pflanzenart funktioniert sofort§A new kind of plant works at once", 60, new Pflanze() { @Override int mlProTag(int g) { return 2 * g; } }, 10, 20);
        JT.eq("MAX§MAX", 1000, () -> Pflanze.MAX);
    }
}
