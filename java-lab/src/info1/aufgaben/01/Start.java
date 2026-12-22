class Artikelpruefung {

    /** true, wenn "Nummer-Pruefzahl" gueltig ist, z. B. "4711-13". */
    static boolean istGueltig(String artikel) {
        // Dein Code
        return false;
    }

    public static void main(String[] args) {
        System.out.println(istGueltig("4711-13")); // erwartet: true
        System.out.println(istGueltig("4711-14")); // erwartet: false
    }
}
