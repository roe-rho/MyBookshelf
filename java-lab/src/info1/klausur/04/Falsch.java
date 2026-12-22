class Versand {
    static int porto(int g, boolean x) { int c = g < 2000 ? 450 : g < 10000 ? 750 : 750 + 80 * ((g - 10000) / 1000 + 1); return x ? c * (3 / 2) : c; }
    static int pakete(int[] g, int max) { int s = 0; for (int x : g) s += x; return s / max + 1; }
    static int kaeltesterTag(double[][] m) { int k = 0; double t = 0, s = 0; for (int i = 0; i < m.length; i++) { for (double x : m[i]) s += x; if (s / m[i].length < t) { k = i; t = s / m[i].length; } } return k; }
    static String zeile(String k, int c) { return k + ": " + c / 100 + "," + c % 100 + " Euro"; }
}
