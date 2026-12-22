class JTests {
    static void v(String name, int exp, String a, String b) { JT.eq(name, exp, () -> Etikett.vergleiche(a, b)); }
    public static void main(String[] args) {
        JT.eq("gleich: gleicher Inhalt, verschiedene Objekte§gleich: same content, different objects", true, () -> Etikett.gleich("Vanda", new String("Vanda")));
        JT.eq("gleich: Präfix ist nicht gleich§gleich: a prefix is not equal", false, () -> Etikett.gleich("Mehl", "Mehlsack"));
        JT.eq("gleich(null, null)§gleich(null, null)", true, () -> Etikett.gleich(null, null));
        JT.eq("gleich(\"\", null) und gleich(null, \"\")§gleich(\"\", null) and gleich(null, \"\")", false, () -> Etikett.gleich("", null) || Etikett.gleich(null, ""));
        v("vergleiche(\"Mehl\", \"Mehlsack\")§vergleiche(\"Mehl\", \"Mehlsack\")", -1, "Mehl", "Mehlsack");
        v("vergleiche(\"Zimt\", \"Anis\") ist genau 1§vergleiche(\"Zimt\", \"Anis\") is exactly 1", 1, "Zimt", "Anis");
        v("Großbuchstaben vor Kleinbuchstaben§Upper case before lower case", -1, "Z", "a");
        v("null ist kleiner als \"\"§null is smaller than \"\"", -1, null, "");
        v("\"\" ist größer als null§\"\" is greater than null", 1, "", null);
        JT.eq("streuwert(\"ab\") nach Formel§streuwert(\"ab\") by the formula", 9832, () -> Etikett.streuwert("ab"));
        JT.eq("Vertrag: gleich bedeutet gleicher Streuwert, auch bei null§Contract: equal means equal hash, also for null", "ok", () -> Etikett.streuwert("Vanilleextrakt") == Etikett.streuwert(new String("Vanilleextrakt")) && Etikett.streuwert(null) == 0 && Etikett.streuwert("") == 7 ? "ok" : "verletzt / broken");
        JT.eq("istSortiert mit null und Duplikaten§istSortiert with null and duplicates", true, () -> Etikett.istSortiert(new String[]{null, null, "", "Anis", "Anis", "Zimt"}));
        JT.eq("istSortiert: Verletzung am Ende§istSortiert: violation at the end", false, () -> Etikett.istSortiert(new String[]{"Anis", "Zimt", "Mehl"}));
        JT.eq("istSortiert(null) und leeres Array§istSortiert(null) and empty array", true, () -> Etikett.istSortiert(null) && Etikett.istSortiert(new String[0]));
    }
}
