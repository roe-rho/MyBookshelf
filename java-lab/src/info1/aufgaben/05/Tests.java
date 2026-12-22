class JTests {
    static void q(String name, int exp, int n) { JT.eq(name, exp, () -> Sauerteig.quersumme(n)); }
    static void t(String name, int exp, int n) { JT.eq(name, exp, () -> Sauerteig.tage(n)); }
    public static void main(String[] args) {
        q("quersumme(9875)§quersumme(9875)", 29, 9875);
        q("quersumme(1000): Nullen in der Mitte§quersumme(1000): zeros inside", 1, 1000);
        q("quersumme(0)§quersumme(0)", 0, 0);
        q("quersumme(-12)§quersumme(-12)", 0, -12);
        t("tage(9875)§tage(9875)", 3, 9875);
        t("tage(7): schon fertig§tage(7): already done", 0, 7);
        t("tage(10): kleinste Zahl mit einem Tag§tage(10): smallest number with one day", 1, 10);
        t("tage(199)§tage(199)", 3, 199);
        t("tage(0) und tage(-50)§tage(0) and tage(-50)", 0, -50);
        t("Größter int: 2147483647§Largest int: 2147483647", 3, 2147483647);
    }
}
