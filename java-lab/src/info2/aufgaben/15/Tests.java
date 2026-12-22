class JTests {
    static Bluetenkette k(String farben) { Bluetenkette b = new Bluetenkette(); for (String f : farben.split(" ")) if (!f.isEmpty()) b.add(new String(f)); return b; }
    static void u(String name, String exp, String farben) { JT.eq(name, exp, () -> { Bluetenkette b = k(farben); b.umdrehen(); return "" + b; }); }
    static void a(String name, String exp, String farben) { JT.eq(name, exp, () -> { Bluetenkette b = k(farben); int n = b.ausduennen(); return n + ": " + b; }); }
    public static void main(String[] args) {
        u("umdrehen: vier Blüten§umdrehen: four flowers", "gelb lila weiss rosa", "rosa weiss lila gelb");
        u("umdrehen: zwei§umdrehen: two", "weiss rosa", "rosa weiss");
        u("umdrehen: eine§umdrehen: one", "rosa", "rosa");
        u("umdrehen: leer§umdrehen: empty", "", "");
        JT.eq("Zweimal umdrehen ist wie vorher§Turning twice is as before", "a b c", () -> { Bluetenkette b = k("a b c"); b.umdrehen(); b.umdrehen(); return "" + b; });
        JT.eq("add nach dem Umdrehen§add after turning", "c b a d", () -> { Bluetenkette b = k("a b c"); b.umdrehen(); b.add("d"); return "" + b; });
        a("ausduennen: Dreierblock am Anfang§ausduennen: block of three at the start", "2: rosa weiss", "rosa rosa rosa weiss");
        a("ausduennen: Block am Ende§ausduennen: block at the end", "3: rosa weiss", "rosa weiss weiss weiss weiss");
        a("ausduennen: alles gleich§ausduennen: all equal", "3: lila", "lila lila lila lila");
        a("ausduennen: getrennte bleiben§ausduennen: separated ones stay", "0: rosa weiss rosa", "rosa weiss rosa");
        a("ausduennen: leer§ausduennen: empty", "0: ", "");
    }
}
