class Backblech {

    static int[] vollsteReihe(int[][] blech) {
        int[] best = {-1, 0, 0}; //@1
        if (blech == null) return best;
        for (int z = 0; z < blech.length; z++) {
            if (blech[z] == null) continue; //@2
            int kekse = 0; //@3
            int gramm = 0;
            for (int s = 0; s < blech[z].length; s++) { //@4
                if (blech[z][s] > 0) {
                    kekse++;
                    gramm += blech[z][s];
                }
            }
            if (kekse > best[1] || kekse == best[1] && gramm > best[2]) { //@5
                best = new int[]{z, kekse, gramm}; //@6
            }
        }
        return best;
    }

    public static void main(String[] args) {
        int[][] blech = {{20, 0, 25}, {30, 30}, {0}};
        int[] v = vollsteReihe(blech);
        System.out.println(v[0] + " " + v[1] + " " + v[2]); // 1 2 60
    }
}
