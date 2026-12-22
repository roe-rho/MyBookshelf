class Backofen {

    static double mittelwert(int[] t) {
        if (t == null) return 0.0; //@1
        long summe = 0; //@2
        int n = 0;
        for (int i = 0; i < t.length; i++) { //@3
            if (t[i] >= 0) { //@4
                summe += t[i];
                n++;
            }
        }
        return n == 0 ? 0.0 : (double) summe / n; //@5
    }

    static int heissester(int[] t) {
        if (t == null || t.length == 0) return -1; //@6
        int max = 0;
        for (int i = 1; i < t.length; i++) {
            if (t[i] > t[max]) { //@7
                max = i;
            }
        }
        return max;
    }

    public static void main(String[] args) {
        int[] messung = {180, 175, -1, 200, 200};
        System.out.println(mittelwert(messung)); // 188.75
        System.out.println(heissester(messung)); // 3
    }
}
