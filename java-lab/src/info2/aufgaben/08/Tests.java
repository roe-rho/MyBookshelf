class JTests {
    public static void main(String[] args) {
        JT.eq("Torte: Preis§Torte: price", 3600, () -> new Torte("Nuss", 300, 12).preis());
        JT.eq("Torte: info§Torte: info", "Nuss, 12 Stk.", () -> new Torte("Nuss", 300, 12).info());
        JT.eq("Hochzeitstorte: Deko nur einmal§Hochzeitstorte: decoration only once", 17000, () -> new Hochzeitstorte("Rose", 400, 10, 3).preis());
        JT.eq("Hochzeitstorte: info aus allen Stufen§Hochzeitstorte: info from all levels", "Rose, 10 Stk., 3 Etagen", () -> new Hochzeitstorte("Rose", 400, 10, 3).info());
        JT.eq("Das Objekt entscheidet, nicht der Variablentyp§The object decides, not the variable type", 3600, () -> { Backware b = new Torte("Nuss", 300, 12); return b.preis(); });
        JT.eq("Kasse gemischt§Till, mixed", 20680, () -> Kasse.summe(new Backware[]{new Backware("Brezel", 80), new Torte("Nuss", 300, 12), new Hochzeitstorte("Rose", 400, 10, 3)}));
        JT.eq("Kasse mit null§Till with null", 80, () -> Kasse.summe(new Backware[]{null, new Backware("Brezel", 80), null}));
        JT.eq("Kasse, leerer Korb§Till, empty basket", 0, () -> Kasse.summe(new Backware[0]));
        JT.eq("Kasse kennt auch neue Unterklassen§The till also knows new subclasses", 85, () -> Kasse.summe(new Backware[]{new Backware("Test", 80) { @Override int preis() { return super.preis() + 5; } }}));
    }
}
