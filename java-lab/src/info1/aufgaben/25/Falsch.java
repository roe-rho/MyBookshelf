class Backprotokoll {
    static boolean istZahl(String s) { for (int i = 0; i < s.length(); i++) if (s.charAt(i) < '0' || s.charAt(i) > '9') return false; return true; }
    static int[] lies(String p) { String[] t = p.split(";"); int[] w = new int[t.length]; int k = 0; for (String x : t) if (istZahl(x) && x.length() > 0) w[k++] = Integer.parseInt(x); return w; }
    static double median(String p) { int[] a = lies(p); return (a[(a.length - 1) / 2] + a[a.length / 2]) / 2; }
}
