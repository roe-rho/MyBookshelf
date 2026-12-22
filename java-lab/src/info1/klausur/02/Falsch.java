class Backofen {
    static double mittelwert(int[] t) {
        if (t == null) return 0.0;
        int summe = 0, n = 0;
        for (int i = 0; i < t.length; i++) if (t[i] >= 0) { summe += t[i]; n++; }
        return (double) (summe / n);
    }
    static int heissester(int[] t) {
        if (t == null) return -1;
        int max = 0; for (int i = 0; i < t.length; i++) if (t[i] >= t[max]) max = i;
        return max;
    }
}
