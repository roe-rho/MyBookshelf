class JTests {
    static void t(String name, int exp, String in) { JT.eq(name, exp, () -> Kuechenwaage.inGramm(in)); }
    public static void main(String[] args) {
        t("\"250\"§\"250\"", 250, "250");
        t("\"-17\"§\"-17\"", -17, "-17");
        t("\"+0042\": Plus und führende Nullen§\"+0042\": plus sign and leading zeros", 42, "+0042");
        t("null§null", 0, null);
        t("Leerer String§Empty string", 0, "");
        t("Nur ein Vorzeichen: \"-\"§Only a sign: \"-\"", 0, "-");
        t("Zwei Vorzeichen: \"+-5\"§Two signs: \"+-5\"", 0, "+-5");
        t("Leerzeichen: \" 12\"§Space: \" 12\"", 0, " 12");
        t("Größter int genau§Largest int exactly", Integer.MAX_VALUE, "2147483647");
        t("Größter int + 1§Largest int + 1", Integer.MAX_VALUE, "2147483648");
        t("Kleinster int genau§Smallest int exactly", Integer.MIN_VALUE, "-2147483648");
        t("Kleinster int - 1§Smallest int - 1", Integer.MIN_VALUE, "-2147483649");
        t("\"6000000000\" überlebt den Test neu < alt§\"6000000000\" survives the check new < old", Integer.MAX_VALUE, "6000000000");
        t("Zu groß und ungültig: \"99999999999x\"§Too large and invalid: \"99999999999x\"", 0, "99999999999x");
    }
}
