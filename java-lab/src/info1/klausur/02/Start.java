class Backofen {

    // Mittelwert aller gueltigen Messwerte (>= 0). Gibt es keine, ist das Ergebnis 0.0. Bei null auch.
    static double mittelwert(int[] t) {
        int summe = 0;
        int n = 0;
        for (int i = 1; i < t.length; i++) {
            if (t[i] > 0)
                summe += t[i];
                n++;
        }
        return summe / n;
    }

    // Index des hoechsten Wertes (erstes Vorkommen). Leer oder null: -1.
    static int heissester(int[] t) {
        int max = 0;
        for (int i = 0; i < t.length; i++) {
            if (t[i] >= max) {
                max = i;
            }
        }
        return max;
    }

    public static void main(String[] args) {
        int[] messung = {180, 175, -1, 200, 200};
        System.out.println(mittelwert(messung)); // erwartet: 188.75
        System.out.println(heissester(messung)); // erwartet: 3
    }
}
