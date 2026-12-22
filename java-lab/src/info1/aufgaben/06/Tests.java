class JTests {
    static void t(String name, String exp, int a, int b) { JT.eq(name, exp, () -> Lieferschein.vergleiche(a, b)); }
    public static void main(String[] args) {
        t("4711 und 7411§4711 and 7411", "Zahlendreher", 4711, 7411);
        t("4711 und 4711§4711 and 4711", "gleich", 4711, 4711);
        t("Gleiche Quersumme, andere Ziffern: 13 und 22§Same digit sum, other digits: 13 and 22", "falsch", 13, 22);
        t("Gleiche Ziffern, andere Anzahl: 1122 und 1222§Same digits, other count: 1122 and 1222", "falsch", 1122, 1222);
        t("Fehlende Null: 105 und 15§Missing zero: 105 and 15", "falsch", 105, 15);
        t("0 und 0§0 and 0", "gleich", 0, 0);
        t("0 und 10§0 and 10", "falsch", 0, 10);
        t("Beide negativ, auch wenn gleich§Both negative, even if equal", "falsch", -7, -7);
        t("Zehnstellig§Ten digits", "Zahlendreher", 1234567890, 1987654320);
    }
}
