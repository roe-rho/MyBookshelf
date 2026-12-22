class Waagenpaar {
    static int[] paar(int[] g, int z) { int[] b = {-1, -1}; int m = 0; for (int i = 0; i < g.length; i++) for (int j = 0; j < g.length; j++) { int s = g[i] + g[j]; if (s == z) { b = new int[]{i, j}; m = s; break; } if (s < z && s >= m) { m = s; b = new int[]{i, j}; } } return b; }
}
