class Orchideenregal {

    static int[] raeumeEin(int[] regal, int hoehe) {
        if (regal == null) return new int[]{hoehe}; //@1
        int[] neu = new int[regal.length + 1]; //@2
        int i = 0;
        while (i < regal.length && regal[i] <= hoehe) { //@3
            neu[i] = regal[i];
            i++;
        }
        neu[i] = hoehe; //@4
        while (i < regal.length) {
            neu[i + 1] = regal[i]; //@5
            i++;
        }
        return neu;
    }

    public static void main(String[] args) {
        for (int h : raeumeEin(new int[]{12, 25, 40}, 30)) System.out.print(h + " "); // 12 25 30 40
        System.out.println();
    }
}
