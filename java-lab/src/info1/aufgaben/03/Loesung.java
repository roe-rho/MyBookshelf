class Punkterichter {

    static int[] spiegel(int[] punkte) {
        int[] ergebnis = new int[6]; //@1
        ergebnis[5] = -1;
        if (punkte == null) return ergebnis;
        for (int i = 0; i < punkte.length; i++) {
            int p = punkte[i];
            if (p < 0 || p > 100) continue; //@2
            if (p >= 91) { //@3
                ergebnis[0]++;
            } else if (p >= 75) {
                ergebnis[1]++;
            } else if (p >= 58) {
                ergebnis[2]++;
            } else if (p >= 50) {
                ergebnis[3]++;
            } else {
                ergebnis[4]++;
            }
        }
        int meiste = 0;
        for (int note = 0; note < 5; note++) { //@4
            if (ergebnis[note] > meiste) { //@5
                meiste = ergebnis[note];
                ergebnis[5] = note;
            }
        }
        return ergebnis;
    }

    public static void main(String[] args) {
        for (int x : spiegel(new int[]{95, 60, 74, 20})) System.out.print(x + " "); // 1 0 2 0 1 2
        System.out.println();
    }
}
