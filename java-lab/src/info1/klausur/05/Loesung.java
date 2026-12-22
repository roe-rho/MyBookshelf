class Baeckerei {

    static int[] lies(String zeile) {
        if (zeile == null) return null;
        String[] teile = zeile.split(";", -1); //@1
        if (teile.length != 3 || teile[0].trim().isEmpty()) return null; //@2
        int menge = zahl(teile[1]);
        int preis = zahl(teile[2]);
        if (menge < 1 || preis < 0) return null; //@3
        return new int[]{menge, preis};
    }

    static int zahl(String s) {
        if (s.isEmpty() || s.length() > 6) return -1; //@4
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) < '0' || s.charAt(i) > '9') return -1;
        }
        return Integer.parseInt(s); //@5
    }

    static long umsatz(String[] zeilen) {
        long summe = 0;
        if (zeilen == null) return summe;
        for (String zeile : zeilen) {
            int[] werte = lies(zeile);
            if (werte != null) summe += (long) werte[0] * werte[1]; //@6
        }
        return summe;
    }

    static void sortiere(String[] namen, int[] mengen) {
        for (int i = 0; i < mengen.length - 1; i++) {
            for (int j = 0; j < mengen.length - 1 - i; j++) {
                if (mengen[j] < mengen[j + 1]) { //@7
                    int m = mengen[j];
                    mengen[j] = mengen[j + 1];
                    mengen[j + 1] = m;
                    String n = namen[j]; //@8
                    namen[j] = namen[j + 1];
                    namen[j + 1] = n;
                }
            }
        }
    }

    static String bestseller(String[] zeilen) {
        if (zeilen == null) return "-";
        String bester = "-";
        long meiste = 0;
        for (int i = 0; i < zeilen.length; i++) {
            if (lies(zeilen[i]) == null) continue; //@9
            String name = name(zeilen[i]);
            long summe = 0;
            for (int j = 0; j < zeilen.length; j++) { //@10
                int[] werte = lies(zeilen[j]);
                if (werte != null && name(zeilen[j]).equals(name)) summe += werte[0];
            }
            if (summe > meiste) { //@11
                meiste = summe;
                bester = name;
            }
        }
        return bester;
    }

    static String name(String zeile) {
        return zeile.split(";", -1)[0].trim();
    }

    public static void main(String[] args) {
        String[] tag = {"Croissant;3;120", "Brezel;5;80", "kaputt", "Croissant;4;120"};
        System.out.println(umsatz(tag));     // 1240
        System.out.println(bestseller(tag)); // Croissant
    }
}
