class Baeckerei {

    /** "Name;Menge;PreisInCent" -> {menge, preis}, bei ungueltiger Zeile null. */
    static int[] lies(String zeile) {
        return null;
    }

    static long umsatz(String[] zeilen) {
        return -1;
    }

    static void sortiere(String[] namen, int[] mengen) {
    }

    static String bestseller(String[] zeilen) {
        return "";
    }

    public static void main(String[] args) {
        String[] tag = {"Croissant;3;120", "Brezel;5;80", "kaputt", "Croissant;4;120"};
        System.out.println(umsatz(tag));     // erwartet: 1240
        System.out.println(bestseller(tag)); // erwartet: Croissant
    }
}
