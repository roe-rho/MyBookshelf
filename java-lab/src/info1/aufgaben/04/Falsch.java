class Gewaechshaus {
    static int[] bereich(int[] a, int h) {
        if (a == null) return new int[]{-1, -1};
        int l = 0, r = a.length - 1;
        while (l <= r) {
            int m = (l + r) / 2;
            if (a[m] == h) { int x = m, y = m; while (x > 0 && a[x - 1] == h) x--; while (y < a.length - 1 && a[y + 1] == h) y++; return new int[]{x, y}; }
            if (a[m] < h) l = m + 1; else r = m - 1;
        }
        return new int[]{-1, -1};
    }
}
