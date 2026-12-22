class JTests {
    static Weckplan p(int... m) { Weckplan p = new Weckplan(); for (int x : m) p.add(x); return p; }
    public static void main(String[] args) {
        JT.eq("add in leeren Plan§add to an empty plan", "true 5 -> null", () -> { Weckplan p = new Weckplan(); boolean b = p.add(5); return b + " " + p; });
        JT.eq("add vorne, in der Mitte und hinten§add at the front, middle and end", "10 -> 20 -> 30 -> 40 -> null", () -> "" + p(30, 10, 20, 40));
        JT.eq("add doppelt am Anfang§add a duplicate at the start", "false 10 -> 20 -> null", () -> { Weckplan p = p(10, 20); boolean b = p.add(10); return b + " " + p; });
        JT.eq("add doppelt am Ende§add a duplicate at the end", "false 10 -> 20 -> null", () -> { Weckplan p = p(10, 20); boolean b = p.add(20); return b + " " + p; });
        JT.eq("delete vorne§delete at the front", "true 20 -> 30 -> null", () -> { Weckplan p = p(10, 20, 30); boolean b = p.delete(10); return b + " " + p; });
        JT.eq("delete in der Mitte§delete in the middle", "true 10 -> 30 -> null", () -> { Weckplan p = p(10, 20, 30); boolean b = p.delete(20); return b + " " + p; });
        JT.eq("delete hinten, dann wieder add§delete at the end, then add again", "10 -> 20 -> 25 -> null", () -> { Weckplan p = p(10, 20, 30); p.delete(30); p.add(25); return "" + p; });
        JT.eq("delete, nicht vorhanden§delete, not there", "false 10 -> 30 -> null", () -> { Weckplan p = p(10, 30); boolean b = p.delete(20); return b + " " + p; });
        JT.eq("delete des einzigen Knotens§delete the only node", "true null", () -> { Weckplan p = p(7); boolean b = p.delete(7); return b + " " + p; });
        JT.eq("naechste: genau getroffen zählt nicht§naechste: an exact match does not count", 30, () -> p(10, 20, 30).naechste(20));
        JT.eq("naechste: nichts mehr, leerer Plan§naechste: nothing left, empty plan", new int[]{-1, -1}, () -> new int[]{p(10, 20).naechste(20), p().naechste(0)});
    }
}
