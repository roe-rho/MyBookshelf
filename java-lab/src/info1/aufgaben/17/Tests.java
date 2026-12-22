class JTests {
    static void t(String name, double exp, String s) { JT.near(name, exp, () -> Ofenliste.heisseste(s)); }
    public static void main(String[] args) {
        t("\"180 C;392 F;175.5 C\"§\"180 C;392 F;175.5 C\"", 200.0, "180 C;392 F;175.5 C");
        t("350 F ist weniger als 180 C§350 F is less than 180 C", 180.0, "350 F;180 C");
        t("Nachkommastellen§Decimals", 175.5, "175.5 C;170 C");
        t("Tiefkühler: nur negative Werte§Freezer: only negative values", -18.0, "-18 C;-40 F");
        t("Gefrierpunkt: 32 F§Freezing point: 32 F", 0.0, "32 F");
        t("Unbekannte Einheit überspringen§Skip an unknown unit", 100.0, "500 K;212 F");
        t("Kaputte Einträge überspringen§Skip broken entries", 20.0, "heiss;;20 C;1 2 C");
        t("Kein gültiger Eintrag§No valid entry", -300.0, "warm");
        t("Leer§Empty", -300.0, "");
        t("null§null", -300.0, null);
    }
}
