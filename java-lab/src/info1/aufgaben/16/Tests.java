class JTests {
    static void t(String name, int exp, String in, String code) { JT.eq(name, exp, () -> Tresor.oeffne(new java.util.Scanner(in), code)); }
    public static void main(String[] args) {
        t("Beim ersten Mal richtig§Right the first time", 1, "vanille42\nx\nx\nx\n", "vanille42");
        t("Beim dritten Mal§The third time", 3, "a\nb\nvanille42\nx\n", "vanille42");
        t("Dreimal falsch§Wrong three times", -1, "a\nb\nc\nvanille42\n", "vanille42");
        t("Leere Zeilen zählen nicht§Empty lines do not count", 2, "\n\na\n\nvanille42\nx\nx\n", "vanille42");
        t("Groß und klein: \"Vanille42\"§Upper and lower case: \"Vanille42\"", 2, "Vanille42\nvanille42\nx\nx\n", "vanille42");
        t("Code mit Leerzeichen§Code with a space", 1, "oma emma\nx\nx\nx\n", "oma emma");
        JT.eq("Liest nach 3 Versuchen nicht weiter§Reads nothing after 3 attempts", "vierte", () -> { java.util.Scanner s = new java.util.Scanner("a\nb\nc\nvierte\n"); Tresor.oeffne(s, "z"); return s.nextLine(); });
    }
}
