class Etikett {

    static boolean gleich(String a, String b) {
        return vergleiche(a, b) == 0; //@1
    }

    static int vergleiche(String a, String b) {
        if (a == b) return 0; //@2
        if (a == null) return -1; //@3
        if (b == null) return 1;
        int kurz = Math.min(a.length(), b.length()); //@4
        for (int i = 0; i < kurz; i++) {
            char x = a.charAt(i);
            char y = b.charAt(i);
            if (x != y) return x < y ? -1 : 1; //@5
        }
        if (a.length() == b.length()) return 0;
        return a.length() < b.length() ? -1 : 1; //@6
    }

    static int streuwert(String s) {
        if (s == null) return 0;
        int h = 7; //@7
        for (int i = 0; i < s.length(); i++) {
            h = 31 * h + s.charAt(i); //@8
        }
        return h;
    }

    static boolean istSortiert(String[] etiketten) {
        if (etiketten == null) return true;
        for (int i = 1; i < etiketten.length; i++) { //@9
            if (vergleiche(etiketten[i - 1], etiketten[i]) > 0) return false; //@10
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(gleich("Vanda", new String("Vanda"))); // true
        System.out.println(vergleiche("Mehl", "Mehlsack"));       // -1
    }
}
