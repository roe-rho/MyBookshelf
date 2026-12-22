class JTests {
    public static void main(String[] args) {
        JT.eq("Werte kommen an§Values arrive", new int[]{180, 200, 190}, () -> new Messreihe(new int[]{180, 200, 190}).getWerte());
        JT.eq("Array von außen geändert§Array changed from outside", new int[]{180, 200}, () -> { int[] a = {180, 200}; Messreihe m = new Messreihe(a); a[0] = 999; return m.getWerte(); });
        JT.eq("Ergebnis von getWerte geändert§Result of getWerte changed", new int[]{180, 200}, () -> { Messreihe m = new Messreihe(new int[]{180, 200}); m.getWerte()[1] = 999; return m.getWerte(); });
        JT.eq("null ergibt leere Messreihe§null gives an empty series", new int[]{}, () -> new Messreihe(null).getWerte());
        JT.eq("korrigiere klappt§korrigiere works", new Object[]{true, new int[]{180, 0}}, () -> { Messreihe m = new Messreihe(new int[]{180, 200}); boolean b = m.korrigiere(1, 0); return new Object[]{b, m.getWerte()}; });
        JT.eq("korrigiere: Index hinter dem Ende§korrigiere: index past the end", false, () -> new Messreihe(new int[]{180, 200}).korrigiere(2, 100));
        JT.eq("korrigiere: Index -1§korrigiere: index -1", false, () -> new Messreihe(new int[]{180, 200}).korrigiere(-1, 100));
        JT.eq("korrigiere: 301 Grad§korrigiere: 301 degrees", new Object[]{false, new int[]{180}}, () -> { Messreihe m = new Messreihe(new int[]{180}); boolean b = m.korrigiere(0, 301); return new Object[]{b, m.getWerte()}; });
        JT.eq("korrigiere ändert das fremde Array nicht§korrigiere does not change the outside array", 180, () -> { int[] a = {180}; new Messreihe(a).korrigiere(0, 5); return a[0]; });
        JT.eq("getMax mit negativen Werten§getMax with negative values", -3, () -> new Messreihe(new int[]{-8, -3, -5}).getMax());
        JT.eq("getMax, leer§getMax, empty", -1, () -> new Messreihe(new int[0]).getMax());
    }
}
