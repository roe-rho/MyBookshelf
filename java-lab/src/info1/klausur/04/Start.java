class Etikett {

    static boolean gleich(String a, String b) {
        return false;
    }

    static int vergleiche(String a, String b) {
        return 0;
    }

    static int streuwert(String s) {
        return -1;
    }

    static boolean istSortiert(String[] etiketten) {
        return false;
    }

    public static void main(String[] args) {
        System.out.println(gleich("Vanda", new String("Vanda"))); // erwartet: true
        System.out.println(vergleiche("Mehl", "Mehlsack"));       // erwartet: -1
    }
}
