class Backprotokoll {

    static boolean istZahl(String s) {
        // Dein Code
        return false;
    }

    static int[] lies(String protokoll) {
        // Dein Code
        return new int[1];
    }

    static double median(String protokoll) {
        // Dein Code
        return -1.0;
    }

    public static void main(String[] args) {
        String p = "180;x;175;200;;1750";
        System.out.println(lies(p).length); // erwartet: 3
        System.out.println(median(p));      // erwartet: 180.0
    }
}
