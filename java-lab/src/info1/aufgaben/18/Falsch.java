class Orchideenregal {
    static int[] raeumeEin(int[] a, int h) { int[] n = new int[a.length + 1]; int k = 0; for (int i = 0; i < a.length; i++) { if (a[i] > h && k == i) n[k++] = h; n[k++] = a[i]; } return n; }
}
