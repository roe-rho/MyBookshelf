class Tortenwaage {
    static int anzahl(int[] g, int ziel) { return g == null ? 0 : z(g, 0, ziel); }
    static int z(int[] g, int i, int rest) {
        if (rest == 0) return 1;
        if (i == g.length || rest < 0) return 0;
        return z(g, i + 1, rest) + z(g, i + 1, rest - g[i]);
    }
}
