class Baeckerei {

    /** "Name;Menge;PreisInCent" -> {menge, preis}, bei ungueltiger Zeile null. */
    static int[] lies(String zeile) {
        // Dein Code
        return null;
    }

    static long umsatz(String[] zeilen) {
        // Dein Code
        return -1;
    }

    static void sortiere(String[] namen, int[] mengen) {
        // Dein Code
    }

    static String bestseller(String[] zeilen) {
        // Dein Code
        return "";
    }

    public static void main(String[] args) {
        String[] tag = {"Croissant;3;120", "Brezel;5;80", "kaputt", "Croissant;4;120"};
        System.out.println(umsatz(tag));     // erwartet: 1240
        System.out.println(bestseller(tag)); // erwartet: Croissant
    }
}
