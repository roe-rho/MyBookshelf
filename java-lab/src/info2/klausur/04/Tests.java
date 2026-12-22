class JTests {
    static Kassenband b(String s) { Kassenband b = new Kassenband(); for (String w : s.split(" ")) if (!w.isEmpty()) b.add(new String(w)); return b; }
    static java.util.ArrayList<String> l(String s) { java.util.ArrayList<String> l = new java.util.ArrayList<>(); for (String w : s.split(" ")) if (!w.isEmpty()) l.add(new String(w)); return l; }
    static void s(String name, String exp, String band, String ware) { JT.eq(name, exp, () -> { Kassenband b = b(band); boolean ok = b.storniere(ware); return ok + " " + b; }); }
    static void t(String name, String exp, String band, String ware) { JT.eq(name, exp, () -> { Kassenband b = b(band); Kassenband r = b.teileNach(ware); return b + " | " + r; }); }
    public static void main(String[] args) {
        s("storniere: nur das letzte Vorkommen§storniere: only the last occurrence", "true A > B > C > Ende", "A B C B", "B");
        s("storniere: in der Mitte§storniere: in the middle", "true B > A > C > Ende", "B A B C", "B");
        s("storniere: einziges am Anfang§storniere: the only one, at the start", "true B > C > Ende", "A B C", "A");
        s("storniere: nicht da§storniere: not there", "false A > B > Ende", "A B", "X");
        s("storniere: leeres Band§storniere: empty belt", "false Ende", "", "A");
        t("teileNach: erstes Vorkommen§teileNach: first occurrence", "A > B > Ende | C > B > D > Ende", "A B C B D", "B");
        t("teileNach: letzte Ware§teileNach: last item", "A > B > Ende | Ende", "A B", "B");
        t("teileNach: nicht da§teileNach: not there", "A > B > Ende | Ende", "A B", "X");
        JT.eq("Nach dem Teilen sind die Bänder unabhängig§After cutting the belts are independent", "A > X > Ende | B > Y > Ende", () -> { Kassenband b = b("A B"), r = b.teileNach("A"); b.add("X"); r.add("Y"); return b + " | " + r; });
        JT.eq("haeufigste§haeufigste", "Ei", () -> Statistik.haeufigste(l("Mehl Ei Hefe Ei")));
        JT.eq("haeufigste: Gleichstand§haeufigste: tie", "Mehl", () -> Statistik.haeufigste(l("Mehl Ei Ei Zimt Zimt Mehl")));
        JT.eq("haeufigste: leer§haeufigste: empty", null, () -> Statistik.haeufigste(l("")));
        JT.eq("nachLaenge: Gruppen ohne Doppelte§nachLaenge: groups without duplicates", "[Ei, Ol] [Mehl, Hefe, Salz] 2", () -> { java.util.HashMap<Integer, java.util.ArrayList<String>> g = Statistik.nachLaenge(l("Ei Mehl Hefe Ei Salz Mehl Ol")); return g.get(2) + " " + g.get(4) + " " + g.size(); });
        JT.eq("nachLaenge: leer§nachLaenge: empty", 0, () -> Statistik.nachLaenge(l("")).size());
    }
}
