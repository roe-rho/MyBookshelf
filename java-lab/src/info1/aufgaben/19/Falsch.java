class Etikettenrolle {
    static int entferneDoppelte(int[] a) { int k = 0; for (int i = 0; i < a.length - 1; i++) if (a[i] != a[i + 1]) a[k++] = a[i]; for (int i = k; i < a.length; i++) a[i] = 0; return k; }
}
