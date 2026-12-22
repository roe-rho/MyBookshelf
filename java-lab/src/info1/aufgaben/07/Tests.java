class JTests {
    static void t(String name, String exp, String s, int k) { JT.eq(name, exp, () -> Geheimrezept.verschluessle(s, k)); }
    public static void main(String[] args) {
        t("\"Zimt & Zucker\" mit 1§\"Zimt & Zucker\" with 1", "Ajnu & Avdlfs", "Zimt & Zucker", 1);
        t("Zurück: \"IBM\" mit -1§Back: \"IBM\" with -1", "HAL", "IBM", -1);
        t("Über den Anfang: \"Abba\" mit -1§Past the start: \"Abba\" with -1", "Zaaz", "Abba", -1);
        t("k = 26 ändert nichts§k = 26 changes nothing", "Vanda", "Vanda", 26);
        t("k = 53 wirkt wie 1§k = 53 works like 1", "b", "a", 53);
        t("Umlaute und Ziffern bleiben: \"Öl 250g\"§Umlauts and digits stay: \"Öl 250g\"", "Öo 250j", "Öl 250g", 3);
        t("Leer§Empty", "", "", 5);
        t("null§null", null, null, 5);
        JT.eq("Hin und zurück mit k = 1000§There and back with k = 1000", "Quark-Stollen, xyz", () -> Geheimrezept.verschluessle(Geheimrezept.verschluessle("Quark-Stollen, xyz", 1000), -1000));
    }
}
