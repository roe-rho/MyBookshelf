class Karussell {
    static void rotiere(int[] a, int k) {
        if (a == null) return;
        int n = a.length;
        k = Math.abs(k) % n;
        for (int r = 0; r < k; r++) { int m = a[n - 1]; for (int i = n - 1; i > 0; i--) a[i] = a[i - 1]; a[0] = m; }
    }
}
