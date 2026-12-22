class Klausur3 {

    // a) rekursiv, ohne Schleife
    static boolean istPalindrom(String s) {
        // Dein Code
        return false;
    }

    static boolean pruefe(String s, int links, int rechts) {
        // Dein Code
        return false;
    }

    // b) in-place: alle 'W' vor allen 'R' vor allen 'V'
    static void ordne(char[] blueten) {
        // Dein Code
    }

    public static void main(String[] args) {
        System.out.println(istPalindrom("Ein Esel lese nie")); // erwartet: true
        char[] b = {'V', 'W', 'R', 'W', 'V'};
        ordne(b);
        System.out.println(new String(b));                     // erwartet: WWRVV
    }
}
