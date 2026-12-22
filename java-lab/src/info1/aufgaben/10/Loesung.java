class Backtemperatur {

    static double bereinigt(double[] werte) {
        if (werte == null || werte.length < 3) return 0.0; //@1
        double summe = 0;
        double min = werte[0]; //@2
        double max = werte[0];
        for (int i = 0; i < werte.length; i++) {
            summe += werte[i];
            if (werte[i] < min) min = werte[i]; //@3
            if (werte[i] > max) max = werte[i];
        }
        summe = summe - min - max; //@4
        return summe / (werte.length - 2); //@5
    }

    public static void main(String[] args) {
        System.out.println(bereinigt(new double[]{180.0, 20.0, 182.0, 999.0})); // 181.0
    }
}
