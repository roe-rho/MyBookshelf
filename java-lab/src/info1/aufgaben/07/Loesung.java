class Geheimrezept {

    static String verschluessle(String text, int k) {
        if (text == null) return null;
        int schritt = (k % 26 + 26) % 26; //@1
        String geheim = "";
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            if (c >= 'A' && c <= 'Z') { //@2
                c = schiebe(c, 'A', schritt);
            } else if (c >= 'a' && c <= 'z') {
                c = schiebe(c, 'a', schritt);
            }
            geheim = geheim + c; //@3
        }
        return geheim;
    }

    static char schiebe(char c, char erster, int schritt) {
        int nummer = c - erster; //@4
        nummer = (nummer + schritt) % 26; //@5
        return (char) (erster + nummer); //@6
    }

    public static void main(String[] args) {
        System.out.println(verschluessle("Zimt & Zucker", 1)); // Ajnu & Avdlfs
        System.out.println(verschluessle("IBM", -1));          // HAL
    }
}
