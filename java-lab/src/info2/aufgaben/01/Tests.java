class JTests {
    static int[] zustand(Giesskanne k) { return new int[]{k.getGroesse(), k.getInhalt()}; }
    public static void main(String[] args) {
        JT.eq("new Giesskanne(): {Größe, Inhalt}§new Giesskanne(): {size, content}", new int[]{5000, 0}, () -> zustand(new Giesskanne()));
        JT.eq("new Giesskanne(800)§new Giesskanne(800)", new int[]{800, 0}, () -> zustand(new Giesskanne(800)));
        JT.eq("Zu voll bestellt: (500, 900)§Ordered too full: (500, 900)", new int[]{500, 500}, () -> zustand(new Giesskanne(500, 900)));
        JT.eq("Ungültige Werte: (-3, -7)§Invalid values: (-3, -7)", new int[]{1, 0}, () -> zustand(new Giesskanne(-3, -7)));
        JT.eq("fuelle: es läuft etwas daneben§fuelle: some is spilled", new int[]{300, 1000}, () -> { Giesskanne k = new Giesskanne(1000, 800); int z = k.fuelle(500); return new int[]{z, k.getInhalt()}; });
        JT.eq("fuelle: passt genau§fuelle: fits exactly", new int[]{0, 1000}, () -> { Giesskanne k = new Giesskanne(1000, 800); int z = k.fuelle(200); return new int[]{z, k.getInhalt()}; });
        JT.eq("giesse: mehr als drin ist§giesse: more than there is", new int[]{800, 0}, () -> { Giesskanne k = new Giesskanne(1000, 800); int z = k.giesse(900); return new int[]{z, k.getInhalt()}; });
        JT.eq("Negative Mengen ändern nichts§Negative amounts change nothing", new int[]{0, 0, 800}, () -> { Giesskanne k = new Giesskanne(1000, 800); int a = k.fuelle(-50), b = k.giesse(-50); return new int[]{a, b, k.getInhalt()}; });
        JT.eq("Riesige Menge: fuelle(2147483647)§Huge amount: fuelle(2147483647)", new int[]{2147483447, 1000}, () -> { Giesskanne k = new Giesskanne(1000, 800); int z = k.fuelle(2147483647); return new int[]{z, k.getInhalt()}; });
        JT.eq("Zwei Kannen beeinflussen sich nicht§Two cans do not affect each other", 0, () -> { Giesskanne a = new Giesskanne(100), b = new Giesskanne(100); a.fuelle(60); return b.getInhalt(); });
    }
}
