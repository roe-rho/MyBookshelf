class Backform {
    static int passende(int[] f, int w) { int l = 0, r = f.length - 1; while (l <= r) { int m = (l + r) / 2; if (f[m] == w) return m; if (w > f[m]) l = m + 1; else r = m - 1; } return l; }
}
