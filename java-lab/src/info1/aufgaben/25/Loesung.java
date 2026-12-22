class Backprotokoll {

    static boolean istZahl(String s) {
        if (s == null || s.length() < 1 || s.length() > 3) return false; //@1
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) < '0' || s.charAt(i) > '9') return false;
        }
        return true;
    }

    static int[] lies(String protokoll) {
        if (protokoll == null) return new int[0];
        String[] teile = protokoll.split(";");
        int anzahl = 0;
        for (int i = 0; i < teile.length; i++) { //@2
            if (istZahl(teile[i])) anzahl++;
        }
        int[] werte = new int[anzahl]; //@3
        int platz = 0;
        for (int i = 0; i < teile.length; i++) {
            if (istZahl(teile[i])) {
                werte[platz] = Integer.parseInt(teile[i]); //@4
                platz++;
            }
        }
        return werte;
    }

    static double median(String protokoll) {
        int[] a = lies(protokoll);
        int n = a.length;
        if (n == 0) return 0.0; //@5
        for (int i = 0; i < n - 1; i++) { //@6
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int merker = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = merker;
                }
            }
        }
        if (n % 2 == 1) return a[n / 2]; //@7
        return (a[n / 2 - 1] + a[n / 2]) / 2.0; //@8
    }

    public static void main(String[] args) {
        String p = "180;x;175;200;;1750";
        System.out.println(lies(p).length); // 3
        System.out.println(median(p));      // 180.0
    }
}
