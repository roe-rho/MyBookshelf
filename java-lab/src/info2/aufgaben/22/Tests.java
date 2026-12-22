class JTests {
    static Gartenfest f(String... s) { Gartenfest f = new Gartenfest(); for (String x : s) { String[] t = x.split(":"); if (t.length == 1) f.einladen(t[0]); else f.melde(t[0], t[1]); } return f; }
    static String[] z(String... s) { return s; }
    static String s(java.util.HashSet<String> h) { return "" + new java.util.TreeSet<String>(h); }
    public static void main(String[] args) {
        Gartenfest f = f("Ida:Nuss", "Ben:Nuss", "Ben:Ei", "Kim");
        JT.eq("darfEssen: nichts Verbotenes§darfEssen: nothing forbidden", true, () -> f.darfEssen("Ida", z("Mehl", "Ei")));
        JT.eq("darfEssen: letzte Zutat verboten§darfEssen: last ingredient forbidden", false, () -> f.darfEssen("Ben", z("Mehl", "Zucker", "Ei")));
        JT.eq("darfEssen: Gast ohne Unverträglichkeit§darfEssen: guest without intolerances", true, () -> f.darfEssen("Kim", z("Nuss", "Ei")));
        JT.eq("darfEssen: nicht eingeladen§darfEssen: not invited", false, () -> f.darfEssen("Otto", z("Wasser")));
        JT.eq("fuerAlle: ja und nein§fuerAlle: yes and no", new boolean[]{true, false}, () -> new boolean[]{f.fuerAlle(z("Mehl", "Zucker")), f.fuerAlle(z("Mehl", "Ei"))});
        JT.eq("fuerAlle: niemand eingeladen§fuerAlle: nobody invited", true, () -> f().fuerAlle(z("Nuss")));
        JT.eq("Zweites Einladen löscht nichts§Inviting again deletes nothing", false, () -> f("Ida:Nuss", "Ida").darfEssen("Ida", z("Nuss")));
        JT.eq("haeufig§haeufig", "[Milch, Nuss]", () -> s(f("Ida:Nuss", "Ben:Nuss", "Ben:Ei", "Kim:Milch", "Ida:Milch", "Udo:Nuss").haeufig()));
        JT.eq("haeufig: derselbe Gast meldet doppelt§haeufig: the same guest reports twice", "[]", () -> s(f("Ida:Nuss", "Ida:Nuss").haeufig()));
        JT.eq("haeufig: keine Gäste§haeufig: no guests", "[]", () -> s(f().haeufig()));
    }
}
