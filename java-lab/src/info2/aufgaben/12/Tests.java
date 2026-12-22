class JTests {
    static java.util.ArrayList<Object> liste(Object... o) { java.util.ArrayList<Object> l = new java.util.ArrayList<>(); for (Object x : o) l.add(x); return l; }
    static java.util.ArrayList<Verkaeuflich> ware(Verkaeuflich... v) { java.util.ArrayList<Verkaeuflich> l = new java.util.ArrayList<>(); for (Verkaeuflich x : v) l.add(x); return l; }
    public static void main(String[] args) {
        JT.eq("Brot vom Tag 10: frisch an Tag 9, 10, 12, 13?§Bread from day 10: fresh on day 9, 10, 12, 13?", new boolean[]{false, true, true, false}, () -> { Verderblich b = new Brot(350, 10); return new boolean[]{b.istFrisch(9), b.istFrisch(10), b.istFrisch(12), b.istFrisch(13)}; });
        JT.eq("Teigprobe bis Tag 5: Tag 5 und 6§Teigprobe until day 5: day 5 and 6", new boolean[]{true, false}, () -> { Verderblich p = new Teigprobe(5); return new boolean[]{p.istFrisch(5), p.istFrisch(6)}; });
        JT.eq("wert: altes Brot zählt nicht§wert: old bread does not count", 500, () -> Theke.wert(ware(new Brot(350, 10), new Brot(300, 7), new Kerze(150)), 11));
        JT.eq("wert: Kerzen werden nie schlecht§wert: candles never go off", 150, () -> Theke.wert(ware(new Kerze(150), new Brot(300, 7)), 500));
        JT.eq("wert: leer§wert: empty", 0, () -> Theke.wert(ware(), 1));
        JT.eq("entsorge: zwei alte nebeneinander§entsorge: two old ones next to each other", new int[]{3, 2}, () -> { java.util.ArrayList<Object> l = liste(new Brot(1, 1), new Brot(1, 1), new Kerze(5), new Teigprobe(3), new Brot(1, 9)); int n = Theke.entsorge(l, 10); return new int[]{n, l.size()}; });
        JT.eq("entsorge: Unverderbliches bleibt in Reihenfolge§entsorge: non-perishables stay in order", "[Zettel, 42]", () -> { java.util.ArrayList<Object> l = liste("Zettel", new Teigprobe(1), 42); Theke.entsorge(l, 10); return "" + l; });
        JT.eq("Neue Klasse mit beiden Interfaces§New class with both interfaces", 0, () -> { class Eis implements Verkaeuflich, Verderblich { public int preis() { return 200; } public boolean istFrisch(int t) { return false; } } return Theke.wert(ware(new Eis()), 1); });
    }
}
