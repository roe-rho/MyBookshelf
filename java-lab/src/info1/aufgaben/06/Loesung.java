class Lieferschein {

    static String vergleiche(int bestellt, int geliefert) {
        if (bestellt < 0 || geliefert < 0) return "falsch"; //@1
        if (bestellt == geliefert) return "gleich";
        int[] a = zaehleZiffern(bestellt);
        int[] b = zaehleZiffern(geliefert);
        for (int ziffer = 0; ziffer < 10; ziffer++) {
            if (a[ziffer] != b[ziffer]) return "falsch"; //@2
        }
        return "Zahlendreher"; //@3
    }

    static int[] zaehleZiffern(int n) {
        int[] anzahl = new int[10]; //@4
        do { //@5
            anzahl[n % 10]++; //@6
            n /= 10;
        } while (n > 0);
        return anzahl;
    }

    public static void main(String[] args) {
        System.out.println(vergleiche(4711, 7411)); // Zahlendreher
        System.out.println(vergleiche(13, 22));     // falsch
    }
}
