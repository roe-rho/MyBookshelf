class Kuchenvitrine {

    static int[] sortiere(int[] preise) {
        if (preise == null || preise.length < 2) return new int[]{0, 0};
        int durchgaenge = 0;
        int tausche = 0;
        boolean getauscht;
        do { //@1
            getauscht = false; //@2
            for (int j = 0; j < preise.length - 1 - durchgaenge; j++) { //@3
                if (preise[j] < preise[j + 1]) { //@4
                    int merker = preise[j]; //@5
                    preise[j] = preise[j + 1];
                    preise[j + 1] = merker;
                    tausche++;
                    getauscht = true;
                }
            }
            durchgaenge++;
        } while (getauscht); //@6
        return new int[]{durchgaenge, tausche};
    }

    public static void main(String[] args) {
        int[] preise = {250, 400, 180, 320};
        int[] s = sortiere(preise);
        for (int p : preise) System.out.print(p + " ");      // 400 320 250 180
        System.out.println("| " + s[0] + " " + s[1]);         // | 3 3   (3 Durchgaenge, 3 Tausche)
    }
}
