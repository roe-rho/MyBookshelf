class JTests {
    interface Tun { void mit(Waage w); }
    static void t(String name, int exp, Tun x) { JT.eq(name, exp, () -> { Waage w = new Waage(); x.mit(w); return w.getGramm(); }); }
    public static void main(String[] args) {
        t("lege(2) sind Gramm§lege(2) is grams", 2, w -> w.lege(2));
        t("lege(2.0) sind Kilogramm§lege(2.0) is kilograms", 2000, w -> w.lege(2.0));
        t("lege(1.001) richtig runden§lege(1.001) round correctly", 1001, w -> w.lege(1.001));
        t("lege(60, 3)§lege(60, 3)", 180, w -> w.lege(60, 3));
        t("lege(-60, -3): zweimal negativ§lege(-60, -3): negative twice", 0, w -> w.lege(-60, -3));
        t("Text \"250 g\"§Text \"250 g\"", 250, w -> w.lege("250 g"));
        t("Text \"1.5 kg\"§Text \"1.5 kg\"", 1500, w -> w.lege("1.5 kg"));
        t("Text \"2 kg\" ohne Punkt§Text \"2 kg\" without a dot", 2000, w -> w.lege("2 kg"));
        t("Unbrauchbare Texte und null§Useless texts and null", 0, w -> { w.lege("viel"); w.lege("3 Tassen"); w.lege("1 2 g"); w.lege(""); w.lege((String) null); });
        t("Negative Gewichte ignorieren§Ignore negative weights", 100, w -> { w.lege(100); w.lege(-30); w.lege(-0.5); w.lege("-20 g"); });
        t("Alles zusammen§Everything together", 3930, w -> { w.lege(250); w.lege(1.5); w.lege(60, 3); w.lege("2 kg"); });
    }
}
