class JTests {
    static java.util.HashMap<String, Integer> m(Object... o) { java.util.HashMap<String, Integer> m = new java.util.HashMap<>(); for (int i = 0; i < o.length; i += 2) m.put((String) o[i], (Integer) o[i + 1]); return m; }
    static Speisekammer k(Object... o) { Speisekammer k = new Speisekammer(); for (int i = 0; i < o.length; i += 2) k.einlagern((String) o[i], (Integer) o[i + 1]); return k; }
    static String s(java.util.HashMap<String, Integer> m) { return "" + new java.util.TreeMap<String, Integer>(m); }
    public static void main(String[] args) {
        JT.eq("Zweimal einlagern addiert§Storing twice adds up", 750, () -> k("Mehl", 500, "Mehl", 250).bestand("Mehl"));
        JT.eq("Unbekannte Zutat§Unknown ingredient", 0, () -> k("Mehl", 500).bestand("Safran"));
        JT.eq("0 und negative Mengen ignorieren§Ignore 0 and negative amounts", new int[]{500, 1}, () -> { Speisekammer k = k("Mehl", 500, "Mehl", -200, "Salz", 0); return new int[]{k.bestand("Mehl"), k.sorten()}; });
        JT.eq("koche zieht ab§koche subtracts", new Object[]{true, 200, 40}, () -> { Speisekammer k = k("Mehl", 500, "Butter", 100); boolean b = k.koche(m("Mehl", 300, "Butter", 60)); return new Object[]{b, k.bestand("Mehl"), k.bestand("Butter")}; });
        JT.eq("Fehlt eine Zutat, bleibt alles§If one is missing, everything stays", new Object[]{false, 500, 500, 500, 10}, () -> { Speisekammer k = k("Mehl", 500, "Butter", 500, "Zucker", 500, "Salz", 10); boolean b = k.koche(m("Mehl", 300, "Butter", 60, "Zucker", 5, "Salz", 11)); return new Object[]{b, k.bestand("Mehl"), k.bestand("Butter"), k.bestand("Zucker"), k.bestand("Salz")}; });
        JT.eq("Aufgebrauchtes verschwindet§Used-up ingredients disappear", new Object[]{true, 1}, () -> { Speisekammer k = k("Mehl", 300, "Ei", 60); boolean b = k.koche(m("Mehl", 300)); return new Object[]{b, k.sorten()}; });
        JT.eq("einkauf: nur, was fehlt§einkauf: only what is missing", "{Hefe=7, Zucker=50}", () -> s(k("Mehl", 500, "Zucker", 100).einkauf(m("Mehl", 500, "Zucker", 150, "Hefe", 7))));
        JT.eq("einkauf ändert das Rezept nicht§einkauf does not change the recipe", "{Mehl=5}", () -> { java.util.HashMap<String, Integer> r = m("Mehl", 5); k("Mehl", 100).einkauf(r); return s(r); });
        JT.eq("Leeres Rezept geht immer§An empty recipe always works", true, () -> k().koche(m()));
    }
}
