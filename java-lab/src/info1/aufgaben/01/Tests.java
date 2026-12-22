class JTests {
    static void t(String name, boolean exp, String in) { JT.eq(name, exp, () -> Artikelpruefung.istGueltig(in)); }
    public static void main(String[] args) {
        t("\"4711-13\" ist gültig§\"4711-13\" is valid", true, "4711-13");
        t("\"4711-14\" hat die falsche Prüfzahl§\"4711-14\" has the wrong check number", false, "4711-14");
        t("Vertauschte Ziffern \"7411-13\" bleiben gültig§Swapped digits \"7411-13\" stay valid", true, "7411-13");
        t("null§null", false, null);
        t("Leerer String§Empty string", false, "");
        t("Keine Nummer vor dem Strich: \"-0\"§No number before the dash: \"-0\"", false, "-0");
        t("Keine Prüfzahl nach dem Strich: \"0-\"§No check number after the dash: \"0-\"", false, "0-");
        t("Zwei Striche: \"12-3-3\"§Two dashes: \"12-3-3\"", false, "12-3-3");
        t("Buchstabe in der Nummer: \"47a1-12\"§Letter in the number: \"47a1-12\"", false, "47a1-12");
        t("Kleinster Fall \"0-0\"§Smallest case \"0-0\"", true, "0-0");
        t("Führende Null in der Prüfzahl: \"10-01\"§Leading zero in the check number: \"10-01\"", false, "10-01");
        t("40 Ziffern (passt in kein long)§40 digits (does not fit a long)", true, "9999999999999999999999999999999999999999-360");
        t("Prüfzahl größer als int: \"1-4294967297\"§Check number larger than int: \"1-4294967297\"", false, "1-4294967297");
        t("Arabisch-indische Ziffer ist nicht '0' bis '9'§Arabic-Indic digit is not '0' to '9'", false, "\u0663-3");
    }
}
