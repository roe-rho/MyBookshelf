class JTests {
    static Verlauf<String> v(String... s) { Verlauf<String> v = new Verlauf<>(); for (String x : s) v.oeffne(x); return v; }
    public static void main(String[] args) {
        JT.eq("Leer: alles null und 0§Empty: all null and 0", new Object[]{null, null, null, 0}, () -> { Verlauf<String> v = v(); return new Object[]{v.aktuell(), v.zurueck(), v.vor(), v.anzahl()}; });
        JT.eq("aktuell ist das zuletzt geöffnete§aktuell is the one opened last", "Torte", () -> v("Brot", "Torte").aktuell());
        JT.eq("zurueck zweimal, dann vor§zurueck twice, then vor", new Object[]{"B", "A", "B"}, () -> { Verlauf<String> v = v("A", "B", "C"); return new Object[]{v.zurueck(), v.zurueck(), v.vor()}; });
        JT.eq("Am Anfang bleibt man stehen§At the start you stay", new Object[]{null, "A"}, () -> { Verlauf<String> v = v("A"); return new Object[]{v.zurueck(), v.aktuell()}; });
        JT.eq("Am Ende bleibt man stehen§At the end you stay", new Object[]{null, "B"}, () -> { Verlauf<String> v = v("A", "B"); return new Object[]{v.vor(), v.aktuell()}; });
        JT.eq("oeffne verwirft alles weiter vorne§oeffne drops everything further forward", new Object[]{null, "X", "A"}, () -> { Verlauf<String> v = v("A", "B", "C"); v.zurueck(); v.zurueck(); v.oeffne("X"); return new Object[]{v.vor(), v.aktuell(), v.zurueck()}; });
        JT.eq("anzahl aus der Mitte§anzahl from the middle", 4, () -> { Verlauf<String> v = v("A", "B", "C", "D"); v.zurueck(); v.zurueck(); return v.anzahl(); });
        JT.eq("anzahl nach dem Verwerfen§anzahl after dropping", 2, () -> { Verlauf<String> v = v("A", "B", "C"); v.zurueck(); v.zurueck(); v.oeffne("X"); return v.anzahl(); });
        JT.eq("Mit Integer: ohne Cast rechnen§With Integer: calculate without a cast", 30, () -> { Verlauf<Integer> v = new Verlauf<>(); v.oeffne(10); v.oeffne(20); int a = v.aktuell(), b = v.zurueck(); return a + b; });
    }
}
