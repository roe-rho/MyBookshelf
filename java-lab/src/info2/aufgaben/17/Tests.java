class JTests {
    static void p(String name, int exp, String... s) { JT.eq(name, exp, () -> Packtisch.pruefe(s)); }
    static void t(String name, int exp, String... s) { JT.eq(name, exp, () -> Packtisch.tiefe(s)); }
    public static void main(String[] args) {
        p("Richtig geschachtelt§Properly nested", -1, "auf rot", "auf gold", "zu gold", "zu rot");
        p("Nacheinander und geschachtelt§One after another and nested", -1, "auf a", "zu a", "auf b", "auf c", "zu c", "auf d", "zu d", "zu b");
        p("Überkreuz§Crossed", 2, "auf rot", "auf gold", "zu rot", "zu gold");
        p("Zu ohne auf§Closing without opening", 0, "zu rot");
        p("Einmal zu viel geschlossen§Closed once too often", 2, "auf rot", "zu rot", "zu rot");
        p("Am Ende noch offen§Still open at the end", 3, "auf rot", "auf gold", "zu gold");
        p("Zweimal dieselbe Farbe§The same colour twice", -1, "auf rot", "auf rot", "zu rot", "zu rot");
        p("Leeres Protokoll§Empty log", -1);
        t("tiefe: drei ineinander§tiefe: three inside each other", 3, "auf a", "auf b", "auf c", "zu c", "zu b", "zu a");
        t("tiefe: nur nebeneinander§tiefe: only side by side", 1, "auf a", "zu a", "auf b", "zu b", "auf c", "zu c");
        t("tiefe: leer§tiefe: empty", 0);
    }
}
