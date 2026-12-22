class Punkterichter {
    static int[] spiegel(int[] punkte) {
        int[] e = new int[6];
        for (int p : punkte) { if (p > 91) e[0]++; else if (p >= 75) e[1]++; else if (p >= 50) e[3]++; else if (p >= 58) e[2]++; else e[4]++; }
        for (int i = 1; i < 5; i++) if (e[i] >= e[e[5]]) e[5] = i;
        return e;
    }
}
