class JTests {
    static Hofladen h() { Hofladen h = new Hofladen(); h.liefere(new StueckWare("Birne", 60), 5); h.liefere(new MengenWare("Ei", 30), 30); return h; }
    public static void main(String[] args) {
        JT.eq("StueckWare: 12 Stück§StueckWare: 12 pieces", 720, () -> new StueckWare("Birne", 60).kosten(12));
        JT.eq("MengenWare: 9, 10, 11, 25§MengenWare: 9, 10, 11, 25", new int[]{270, 270, 300, 690}, () -> { Artikel a = new MengenWare("Ei", 30); return new int[]{a.kosten(9), a.kosten(10), a.kosten(11), a.kosten(25)}; });
        JT.eq("Exception: Meldung und Fehlmenge§Exception: message and missing amount", new Object[]{"Birne: 2 fehlen", 2}, () -> { AusverkauftException e = new AusverkauftException("Birne", 2); return new Object[]{e.getMessage(), e.getFehlmenge()}; });
        JT.eq("Zweimal geliefert§Delivered twice", 8, () -> { Hofladen h = h(); h.liefere(new StueckWare("Birne", 60), 3); return h.bestand("Birne"); });
        JT.eq("verkaufe: Preis und Bestand§verkaufe: price and stock", new int[]{180, 2}, () -> { Hofladen h = h(); int p = h.verkaufe("Birne", 3); return new int[]{p, h.bestand("Birne")}; });
        JT.eq("verkaufe: genau alles§verkaufe: exactly everything", new int[]{300, 0}, () -> { Hofladen h = h(); int p = h.verkaufe("Birne", 5); return new int[]{p, h.bestand("Birne")}; });
        JT.eq("Ausverkauft: Fehlmenge stimmt, Bestand bleibt§Sold out: missing amount right, stock stays", new int[]{2, 5}, () -> { Hofladen h = h(); try { h.verkaufe("Birne", 7); return null; } catch (AusverkauftException e) { return new int[]{e.getFehlmenge(), h.bestand("Birne")}; } });
        JT.eq("Unbekannter Artikel§Unknown article", "Unbekannt: Kiwi", () -> { try { h().verkaufe("Kiwi", 1); return "keine Exception"; } catch (IllegalArgumentException e) { return e.getMessage(); } });
        JT.eq("tagesumsatz mit Fehlschlägen§tagesumsatz with failures", new int[]{450, 2, 20}, () -> { Hofladen h = h(); int s = h.tagesumsatz(new String[]{"Birne 3", "Kiwi 1", "Birne 4", "Ei 10"}); return new int[]{s, h.bestand("Birne"), h.bestand("Ei")}; });
        JT.eq("tagesumsatz: keine Zettel§tagesumsatz: no slips", 0, () -> h().tagesumsatz(new String[0]));
    }
}
