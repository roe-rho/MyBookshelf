class Kuchenvitrine {
    static int[] sortiere(int[] a) { int d = 0, t = 0; for (int i = 0; i < a.length - 1; i++) { d++; for (int j = 0; j < a.length - 1; j++) if (a[j] <= a[j + 1]) { int m = a[j]; a[j] = a[j + 1]; a[j + 1] = m; t++; } } return new int[]{d, t}; }
}
