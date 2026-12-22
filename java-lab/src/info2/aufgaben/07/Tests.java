class JTests {
    public static void main(String[] args) {
        JT.eq("Noch kein Etikett: Anzahl 0, neuestes null§No label yet: count 0, newest null", true, () -> Etikett.getAnzahl() == 0 && Etikett.getNeuestes() == null);
        JT.eq("Das erste hat Nummer 1§The first has number 1", new int[]{1, 1}, () -> new int[]{new Etikett("Mehl").getNummer(), Etikett.getAnzahl()});
        JT.eq("Alte Nummer bleibt nach neuem Etikett§Old number stays after a new label", 1, () -> { Etikett a = new Etikett("A"); int n = a.getNummer(); new Etikett("B"); return a.getNummer() - n + 1; });
        JT.eq("Codes 9, 10, 99, 100 und 1000§Codes 9, 10, 99, 100 and 1000", "E-009 E-010 E-099 E-100 E-1000", () -> { String s = ""; Etikett e = new Etikett("Start"); if (e.getNummer() != Etikett.getAnzahl() || e.getNummer() > 9) return "Nummer " + e.getNummer(); for (int i = 0; i < 1000 && Etikett.getAnzahl() < 1000; i++) { if (e.getNummer() != Etikett.getAnzahl()) return "Nummer " + e.getNummer(); int n = e.getNummer(); if (n == 9 || n == 10 || n == 99 || n == 100) s += e.getCode() + " "; e = new Etikett("Glas"); } return s + e.getCode(); });
        JT.eq("Vorlage: gleicher Text, nächste Nummer§Template: same text, next number", new Object[]{"Zimt", 1}, () -> { Etikett a = new Etikett("Zimt"); Etikett b = new Etikett(a); return new Object[]{b.getText(), b.getNummer() - a.getNummer()}; });
        JT.eq("Vorlage zählt nur einmal§A template counts only once", 2, () -> { int n = Etikett.getAnzahl(); new Etikett(new Etikett("Salz")); return Etikett.getAnzahl() - n; });
        JT.eq("getNeuestes, auch nach einer Vorlage§getNeuestes, also after a template", true, () -> { Etikett a = new Etikett("X"); boolean ok = Etikett.getNeuestes() == a; Etikett b = new Etikett(a); return ok && Etikett.getNeuestes() == b; });
    }
}
