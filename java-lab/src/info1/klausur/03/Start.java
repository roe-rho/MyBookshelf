class Klausur3 {

    // a) rekursiv, ohne Schleife
    static boolean istPalindrom(String s) {
        return false;
    }

    static boolean pruefe(String s, int links, int rechts) {
        return false;
    }

    // b) in-place: alle 'W' vor allen 'R' vor allen 'V'
    static void ordne(char[] blueten) {
    }

    public static void main(String[] args) {
        System.out.println(istPalindrom("Ein Esel lese nie")); // erwartet: true
        char[] b = {'V', 'W', 'R', 'W', 'V'};
        ordne(b);
        System.out.println(b);                                 // erwartet: WWRVV
    }
}
