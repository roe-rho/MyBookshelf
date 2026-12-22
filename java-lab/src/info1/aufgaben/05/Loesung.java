class Tortenwaage {

    static int anzahl(int[] g, int ziel) {
        if (g == null) return 0;
        return zaehle(g, 0, ziel); //@1
    }

    static int zaehle(int[] g, int i, long rest) { //@2
        if (i == g.length) { //@3
            return rest == 0 ? 1 : 0; //@4
        }
        int ohne = zaehle(g, i + 1, rest); //@5
        int mit = zaehle(g, i + 1, rest - g[i]); //@6
        return ohne + mit; //@7
    }

    public static void main(String[] args) {
        System.out.println(anzahl(new int[]{2, 3, 5, 7}, 10)); // 2
    }
}
