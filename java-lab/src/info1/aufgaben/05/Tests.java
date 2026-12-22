class JTests {
    static void t(String name, int exp, int ziel, int... g) { JT.eq(name, exp, () -> Tortenwaage.anzahl(g, ziel)); }
    public static void main(String[] args) {
        t("{2,3,5,7} auf 10: 3+7 und 2+3+5§{2,3,5,7} to 10: 3+7 and 2+3+5", 2, 10, 2, 3, 5, 7);
        t("Nicht erreichbar§Not reachable", 0, 4, 5, 6, 7);
        t("Leeres Array, Ziel 0: die leere Auswahl§Empty array, target 0: the empty selection", 1, 0);
        t("Leeres Array, Ziel 5§Empty array, target 5", 0, 5);
        t("Gleiche Gewichte zählen einzeln§Equal weights count separately", 3, 2, 1, 1, 1);
        t("Nullen verdoppeln die Auswahlen§Zeros double the selections", 4, 0, 0, 0);
        t("Null nach dem Treffer: {5,0} auf 5§Zero after the hit: {5,0} to 5", 2, 5, 5, 0);
        t("Negative Gewichte: {-1,1,2} auf 2§Negative weights: {-1,1,2} to 2", 2, 2, -1, 1, 2);
        t("Überlauf ist kein Treffer§Overflow is not a hit", 0, Integer.MIN_VALUE, Integer.MAX_VALUE, 1);
        JT.eq("null§null", 0, () -> Tortenwaage.anzahl(null, 0));
        JT.eq("Eingabe bleibt unverändert§Input stays unchanged", new int[]{3, 1, 2}, () -> { int[] g = {3, 1, 2}; Tortenwaage.anzahl(g, 3); return g; });
        t("16 Einsen auf 8§16 ones to 8", 12870, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);
    }
}
