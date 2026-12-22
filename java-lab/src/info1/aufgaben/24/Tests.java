class JTests {
    static void b(String name, String exp, int n) { JT.eq(name, exp, () -> Lichterkette.binaer(n)); }
    static void w(String name, int exp, String s) { JT.eq(name, exp, () -> Lichterkette.wert(s)); }
    public static void main(String[] args) {
        b("binaer(13)§binaer(13)", "1101", 13);
        b("binaer(4711) aus der Vorlesung§binaer(4711) from the lecture", "1001001100111", 4711);
        b("binaer(0)§binaer(0)", "0", 0);
        b("binaer(1)§binaer(1)", "1", 1);
        b("binaer(8): Nullen am Ende§binaer(8): zeros at the end", "1000", 8);
        b("binaer(-5)§binaer(-5)", "", -5);
        w("wert(\"1101\")§wert(\"1101\")", 13, "1101");
        w("Führende Nullen: \"00101\"§Leading zeros: \"00101\"", 5, "00101");
        w("31 Einsen: größter int§31 ones: largest int", 2147483647, "1111111111111111111111111111111");
        w("Leer§Empty", 0, "");
        w("null§null", 0, null);
        JT.eq("Hin und zurück für 0 bis 300§There and back for 0 to 300", "ok", () -> { for (int i = 0; i <= 300; i++) if (Lichterkette.wert(Lichterkette.binaer(i)) != i) return "bei / at " + i; return "ok"; });
    }
}
