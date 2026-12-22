class Waagenpaar {

    static int[] paar(int[] gramm, int ziel) {
        int[] best = {-1, -1};
        if (gramm == null) return best;
        int bestesGewicht = 0; //@1
        for (int i = 0; i < gramm.length; i++) {
            for (int j = i + 1; j < gramm.length; j++) { //@2
                int summe = gramm[i] + gramm[j];
                if (summe == ziel) { //@3
                    return new int[]{i, j};
                }
                if (summe < ziel && summe > bestesGewicht) { //@4
                    bestesGewicht = summe;
                    best[0] = i;
                    best[1] = j;
                }
            }
        }
        return best; //@5
    }

    public static void main(String[] args) {
        int[] p = paar(new int[]{300, 500, 200, 700}, 1000);
        System.out.println(p[0] + " " + p[1]); // 0 3
    }
}
