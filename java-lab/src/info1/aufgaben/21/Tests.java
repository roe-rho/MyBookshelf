class JTests {
    static void t(String name, String[] exp, String... a) { JT.eq(name, exp, () -> { Tortenschilder.ordne(a); return a; }); }
    public static void main(String[] args) {
        t("Mit einem fehlenden Schild§With one missing sign", new String[]{"Nuss", "Mohn", "Schwarzwald", null}, "Schwarzwald", null, "Nuss", "Mohn");
        t("Gleiche Länge bleibt in Reihenfolge§Equal length keeps its order", new String[]{"B", "A", "C", "XX"}, "XX", "B", "A", "C");
        t("null am Anfang und doppelt§null at the start and twice", new String[]{"a", "bb", null, null}, null, "bb", null, "a");
        t("Nur null§Only null", new String[]{null, null}, null, null);
        t("Leerer Text steht vorne§Empty text goes first", new String[]{"", "x", null}, "x", null, "");
        t("Umgekehrt§Reversed", new String[]{"a", "bb", "ccc", "dddd"}, "dddd", "ccc", "bb", "a");
        t("Leeres Array§Empty array", new String[]{});
        JT.eq("Array ist null§Array is null", "ok", () -> { Tortenschilder.ordne(null); return "ok"; });
    }
}
