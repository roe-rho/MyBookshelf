class Preisregal {
    static int suche(int[] p, int x) { return halbiere(p, x, 0, p.length - 1); }
    static int halbiere(int[] p, int x, int l, int r) { if (l >= r) return -1; int m = (l + r) / 2; if (p[m] == x) return m; return x > p[m] ? halbiere(p, x, l, m - 1) : halbiere(p, x, m + 1, r); }
}
