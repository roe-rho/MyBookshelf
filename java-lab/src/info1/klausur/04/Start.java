class Versand {

    static int porto(int gramm, boolean express) {
        // Dein Code
        return 0;
    }

    static int pakete(int[] gramm, int grenze) {
        // Dein Code
        return -2;
    }

    static int kaeltesterTag(double[][] messung) {
        // Dein Code
        return -2;
    }

    static String zeile(String kunde, int cent) {
        // Dein Code
        return "";
    }

    public static void main(String[] args) {
        System.out.println(porto(12500, false));                              // erwartet: 990
        System.out.println(pakete(new int[]{900, 800, 400, 1500}, 2000));     // erwartet: 2
        System.out.println(kaeltesterTag(new double[][]{{18, 20}, {}, {17}})); // erwartet: 2
        System.out.println(zeile("Mia", 1205));                               // erwartet: Mia: 12,05 Euro
    }
}
