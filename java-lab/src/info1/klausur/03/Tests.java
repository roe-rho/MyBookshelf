class JTests {
    static void p(String name, boolean exp, String s) { JT.eq(name, exp, () -> Klausur3.istPalindrom(s)); }
    static void o(String name, String exp, String in) { JT.eq(name, exp, () -> { char[] b = in.toCharArray(); Klausur3.ordne(b); return new String(b); }); }
    public static void main(String[] args) {
        p("a) \"Ein Esel lese nie\"§a) \"Ein Esel lese nie\"", true, "Ein Esel lese nie");
        p("a) \"Orchidee\"§a) \"Orchidee\"", false, "Orchidee");
        p("a) Gerade Länge \"Anna\"§a) Even length \"Anna\"", true, "Anna");
        p("a) Leer§a) Empty", true, "");
        p("a) Nur Satzzeichen \"?!\"§a) Only punctuation \"?!\"", true, "?!");
        p("a) null§a) null", false, null);
        p("a) Umlaut \"Äbä\"§a) Umlaut \"Äbä\"", true, "Äbä");
        p("a) Fehler in der Mitte \"abca\"§a) Mismatch in the middle \"abca\"", false, "abca");
        o("b) VWRWV§b) VWRWV", "WWRVV", "VWRWV");
        o("b) Schon geordnet§b) Already ordered", "WRV", "WRV");
        o("b) Umgekehrt§b) Reversed", "WWRRVV", "VVRRWW");
        o("b) Zwei Elemente VW§b) Two elements VW", "WV", "VW");
        o("b) Nur eine Farbe§b) Only one colour", "RRR", "RRR");
        o("b) Leer§b) Empty", "", "");
        JT.eq("b) null löst keine Exception aus§b) null does not throw", "ok", () -> { Klausur3.ordne(null); return "ok"; });
    }
}
