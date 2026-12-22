class JTests {
    static void p(String name, int exp, int gramm, boolean express) { JT.eq(name, exp, () -> Versand.porto(gramm, express)); }
    static void k(String name, int exp, int grenze, int... gramm) { JT.eq(name, exp, () -> Versand.pakete(gramm, grenze)); }
    static void t(String name, int exp, double[]... messung) { JT.eq(name, exp, () -> Versand.kaeltesterTag(messung)); }
    static void z(String name, String exp, String kunde, int cent) { JT.eq(name, exp, () -> Versand.zeile(kunde, cent)); }
    static double[] d(double... x) { return x; }
    public static void main(String[] args) {
        p("porto: genau 2000 g§porto: exactly 2000 g", 450, 2000, false);
        p("porto: 2001 g§porto: 2001 g", 750, 2001, false);
        p("porto: genau 10000 g§porto: exactly 10000 g", 750, 10000, false);
        p("porto: 10001 g ist ein angefangenes Kilogramm§porto: 10001 g is one started kilogram", 830, 10001, false);
        p("porto: genau 11000 g§porto: exactly 11000 g", 830, 11000, false);
        p("porto: Express, 20000 g§porto: express, 20000 g", 2325, 20000, true);
        p("porto: Express, 1 g§porto: express, 1 g", 675, 1, true);
        p("porto: 0 g§porto: 0 g", -1, 0, true);
        p("porto: 20001 g§porto: 20001 g", -1, 20001, false);
        k("pakete: Grenze genau erreicht§pakete: limit reached exactly", 1, 2000, 900, 1100);
        k("pakete: Reihenfolge zählt§pakete: the order matters", 3, 1000, 600, 600, 400, 600);
        k("pakete: ein Topf zu schwer§pakete: one pot too heavy", -1, 1000, 400, 1001);
        k("pakete: leer§pakete: empty", 0, 1000);
        JT.eq("pakete: null§pakete: null", 0, () -> Versand.pakete(null, 1000));
        t("kaeltesterTag: verschieden lange Tage§kaeltesterTag: days of different length", 2, d(18, 20), d(), d(17, 17, 17));
        t("kaeltesterTag: unter null§kaeltesterTag: below zero", 1, d(-1), d(-5, 1), d(3));
        t("kaeltesterTag: Gleichstand§kaeltesterTag: tie", 0, d(4, 6), d(5));
        t("kaeltesterTag: keine Messung§kaeltesterTag: no reading", -1, d(), d());
        z("zeile(\"Mia\", 1205)§zeile(\"Mia\", 1205)", "Mia: 12,05 Euro", "Mia", 1205);
        z("zeile: null und 90 Cent§zeile: null and 90 cents", "Unbekannt: 0,90 Euro", null, 90);
        z("zeile: 0 Cent§zeile: 0 cents", "Ole: 0,00 Euro", "Ole", 0);
    }
}
