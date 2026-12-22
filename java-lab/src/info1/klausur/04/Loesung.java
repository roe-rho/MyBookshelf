class Versand {

    static int porto(int gramm, boolean express) {
        if (gramm < 1 || gramm > 20000) return -1; //@1
        int cent;
        if (gramm <= 2000) {
            cent = 450;
        } else if (gramm <= 10000) { //@2
            cent = 750;
        } else {
            int zuViel = gramm - 10000;
            int kilo = zuViel / 1000;
            if (zuViel % 1000 > 0) kilo++; //@3
            cent = 750 + 80 * kilo;
        }
        if (express) cent = cent * 3 / 2; //@4
        return cent;
    }

    static int pakete(int[] gramm, int grenze) {
        if (gramm == null) return 0;
        int anzahl = 0;
        int imPaket = 0;
        for (int i = 0; i < gramm.length; i++) {
            if (gramm[i] > grenze) return -1; //@5
            if (anzahl == 0 || imPaket + gramm[i] > grenze) { //@6
                anzahl++;
                imPaket = 0;
            }
            imPaket += gramm[i];
        }
        return anzahl;
    }

    static int kaeltesterTag(double[][] messung) {
        int kaeltester = -1;
        double tiefstes = 0.0;
        for (int tag = 0; tag < messung.length; tag++) {
            if (messung[tag].length == 0) continue; //@7
            double summe = 0.0; //@8
            for (int i = 0; i < messung[tag].length; i++) {
                summe += messung[tag][i];
            }
            double mittel = summe / messung[tag].length;
            if (kaeltester == -1 || mittel < tiefstes) { //@9
                kaeltester = tag;
                tiefstes = mittel;
            }
        }
        return kaeltester;
    }

    static String zeile(String kunde, int cent) {
        if (kunde == null) kunde = "Unbekannt";
        int rest = cent % 100;
        String stellen = rest < 10 ? "0" + rest : "" + rest; //@10
        return kunde + ": " + cent / 100 + "," + stellen + " Euro";
    }

    public static void main(String[] args) {
        System.out.println(porto(12500, false));                              // 990
        System.out.println(pakete(new int[]{900, 800, 400, 1500}, 2000));     // 2
        System.out.println(kaeltesterTag(new double[][]{{18, 20}, {}, {17}})); // 2
        System.out.println(zeile("Mia", 1205));                               // Mia: 12,05 Euro
    }
}
