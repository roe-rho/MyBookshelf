class Kassenbon {

    static int summe(int[] mengen, int[] preise) {
        if (mengen == null || preise == null || mengen.length != preise.length) return -1; //@1
        int summe = 0;
        for (int i = 0; i < mengen.length; i++) {
            if (mengen[i] < 0 || preise[i] < 0) continue; //@2
            int position = mengen[i] * preise[i];
            if (mengen[i] >= 6) { //@3
                position -= position / 10; //@4
            }
            summe += position;
        }
        if (summe >= 5000) { //@5
            summe -= 250;
        }
        return summe;
    }

    public static void main(String[] args) {
        System.out.println(summe(new int[]{2, 6}, new int[]{120, 45})); // 483
    }
}
