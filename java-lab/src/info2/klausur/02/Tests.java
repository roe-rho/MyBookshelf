class JTests {
    static Samenkiste k(Object... o) { Samenkiste k = new Samenkiste(); for (int i = 0; i < o.length; i += 2) k.add(new Samentuete((String) o[i], (Integer) o[i + 1])); return k; }
    public static void main(String[] args) {
        JT.eq("Zwei Tüten behalten ihre Sorte§Two packets keep their kind", "Mohn Vanda", () -> { Samentuete a = new Samentuete("Mohn", 1), b = new Samentuete("Vanda", 2); return a.getSorte() + " " + b.getSorte(); });
        JT.eq("Anzahl kommt an, negativ wird 0§The count arrives, negative becomes 0", new int[]{7, 0}, () -> new int[]{new Samentuete("Mohn", 7).getAnzahl(), new Samentuete("Mohn", -7).getAnzahl()});
        JT.eq("samen: mehrere Tüten§samen: several packets", 50, () -> k("Mohn", 40, "Vanda", 5, "Mohn", 10).samen("Mohn"));
        JT.eq("samen: gleicher Text, anderes Objekt§samen: same text, different object", 40, () -> k("Mohn", 40).samen(new String("Mohn")));
        JT.eq("samen: unbekannte Sorte§samen: unknown kind", 0, () -> k("Mohn", 40).samen("Rose"));
        JT.eq("raeumeAuf: zwei leere nebeneinander§raeumeAuf: two empty ones side by side", new int[]{3, 1}, () -> { Samenkiste k = k("A", 0, "B", 0, "C", 4, "D", 0); int n = k.raeumeAuf(); return new int[]{n, k.getTueten().size()}; });
        JT.eq("vollste§vollste", "B", () -> k("A", 3, "B", 9, "C", 4).vollste().getSorte());
        JT.eq("vollste: Gleichstand§vollste: tie", "A", () -> k("A", 9, "B", 9).vollste().getSorte());
        JT.eq("vollste: leere Kiste§vollste: empty box", null, () -> k().vollste());
        JT.eq("getTueten liefert eine Kopie§getTueten returns a copy", 1, () -> { Samenkiste k = k("A", 3); k.getTueten().clear(); return k.getTueten().size(); });
    }
}
