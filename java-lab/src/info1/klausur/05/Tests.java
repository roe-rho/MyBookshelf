class JTests {
    static void l(String name, int[] exp, String z) { JT.eq(name, exp, () -> Baeckerei.lies(z)); }
    static void u(String name, long exp, String... z) { JT.eq(name, exp, () -> Baeckerei.umsatz(z)); }
    static void b(String name, String exp, String... z) { JT.eq(name, exp, () -> Baeckerei.bestseller(z)); }
    public static void main(String[] args) {
        l("lies \"Croissant;3;120\"§lies \"Croissant;3;120\"", new int[]{3, 120}, "Croissant;3;120");
        l("lies: Menge 0 ist ungültig§lies: quantity 0 is invalid", null, "Brezel;0;80");
        l("lies: gratis (Preis 0) ist erlaubt§lies: free (price 0) is allowed", new int[]{1, 0}, "Probe;1;0");
        l("lies: vier Felder \"a;1;2;3\"§lies: four fields \"a;1;2;3\"", null, "a;1;2;3");
        l("lies: Name fehlt \";1;2\"§lies: name missing \";1;2\"", null, ";1;2");
        l("lies: \"Brot;x;5\"§lies: \"Brot;x;5\"", null, "Brot;x;5");
        l("lies: negative Menge§lies: negative quantity", null, "Brot;-2;5");
        l("lies: 7-stellige Zahl§lies: 7-digit number", null, "Brot;1000000;5");
        l("lies: null§lies: null", null, null);
        u("umsatz mit ungültiger und null-Zeile§umsatz with an invalid and a null line", 1240, "Croissant;3;120", "Brezel;5;80", "kaputt", null, "Croissant;4;120");
        u("umsatz größer als int§umsatz larger than int", 1999996000002L, "Torte;999999;999999", "Torte;999999;999999");
        JT.eq("umsatz(null)§umsatz(null)", 0L, () -> Baeckerei.umsatz(null));
        JT.eq("sortiere: absteigend, gleiche bleiben in Reihenfolge§sortiere: descending, equal ones keep their order", new Object[]{new String[]{"B", "D", "A", "C"}, new int[]{9, 5, 2, 2}}, () -> { String[] n = {"A", "B", "C", "D"}; int[] m = {2, 9, 2, 5}; Baeckerei.sortiere(n, m); return new Object[]{n, m}; });
        JT.eq("sortiere: leer und ein Element§sortiere: empty and one element", "ok", () -> { Baeckerei.sortiere(new String[0], new int[0]); Baeckerei.sortiere(new String[]{"A"}, new int[]{1}); return "ok"; });
        b("bestseller summiert über Zeilen§bestseller sums over lines", "Croissant", "Croissant;3;120", "Brezel;5;80", "Croissant;4;120");
        b("bestseller: Gleichstand, der erste gewinnt§bestseller: tie, the first one wins", "Brezel", "Brezel;5;80", "Muffin;5;200");
        b("bestseller: Summe schlägt Einzelwert§bestseller: a sum beats a single value", "Brezel", "Brezel;2;80", "Muffin;3;200", "Brezel;2;80");
        b("bestseller ohne gültige Zeile§bestseller without a valid line", "-", "kaputt", null);
    }
}
