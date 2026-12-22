class Baeckerei {
    static int[] lies(String z) {
        if (z == null) return null;
        String[] t = z.split(";"); if (t.length != 3) return null;
        return new int[]{Integer.parseInt(t[1]), Integer.parseInt(t[2])};
    }
    static long umsatz(String[] zs) { long s = 0; for (String z : zs) { int[] w = lies(z); if (w != null) s += w[0] * w[1]; } return s; }
    static void sortiere(String[] n, int[] m) {
        for (int i = 0; i < m.length; i++) for (int j = 0; j < m.length - 1; j++) if (m[j] <= m[j + 1]) { int x = m[j]; m[j] = m[j + 1]; m[j + 1] = x; String s = n[j]; n[j] = n[j + 1]; n[j + 1] = s; }
    }
    static String bestseller(String[] zs) { String b = "-"; int m = 0; for (String z : zs) { int[] w = lies(z); if (w != null && w[0] >= m) { m = w[0]; b = z.split(";")[0]; } } return b; }
}
