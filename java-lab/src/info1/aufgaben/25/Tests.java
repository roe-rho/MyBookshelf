class JTests {
    static void z(String name, boolean exp, String s) { JT.eq(name, exp, () -> Backprotokoll.istZahl(s)); }
    static void l(String name, int[] exp, String s) { JT.eq(name, exp, () -> Backprotokoll.lies(s)); }
    static void m(String name, double exp, String s) { JT.near(name, exp, () -> Backprotokoll.median(s)); }
    public static void main(String[] args) {
        z("istZahl(\"042\")§istZahl(\"042\")", true, "042");
        z("istZahl(\"1750\"): zu lang§istZahl(\"1750\"): too long", false, "1750");
        z("istZahl(\"-5\")§istZahl(\"-5\")", false, "-5");
        z("istZahl(\"\")§istZahl(\"\")", false, "");
        z("istZahl(null)§istZahl(null)", false, null);
        l("lies \"180;x;175;200;;1750\"§lies \"180;x;175;200;;1750\"", new int[]{180, 175, 200}, "180;x;175;200;;1750");
        l("lies ohne gültigen Eintrag§lies without a valid entry", new int[]{}, "x;y;;");
        l("lies(null)§lies(null)", new int[]{}, null);
        m("median, ungerade Anzahl§median, odd count", 180.0, "180;x;175;200;;1750");
        m("median, gerade Anzahl mit Nachkommastelle§median, even count with a decimal", 177.5, "200;175;180;170");
        m("median, ein Wert§median, one value", 7.0, "7");
        m("median, unsortiert mit Doppelten§median, unsorted with duplicates", 5.0, "9;5;1;5;8");
        m("median ohne gültigen Wert§median without a valid value", 0.0, "kaputt");
    }
}
