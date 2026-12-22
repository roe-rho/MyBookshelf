class Klausur3 {

    static boolean istPalindrom(String s) {
        if (s == null) return false;
        return pruefe(s, 0, s.length() - 1); //@1
    }

    static boolean pruefe(String s, int links, int rechts) {
        if (links >= rechts) return true; //@2
        char l = Character.toLowerCase(s.charAt(links));
        char r = Character.toLowerCase(s.charAt(rechts));
        if (!Character.isLetter(l)) return pruefe(s, links + 1, rechts); //@3
        if (!Character.isLetter(r)) return pruefe(s, links, rechts - 1); //@4
        return l == r && pruefe(s, links + 1, rechts - 1); //@5
    }

    static void ordne(char[] blueten) {
        if (blueten == null) return;
        int w = 0; //@6
        int i = 0;
        int v = blueten.length - 1; //@7
        while (i <= v) { //@8
            if (blueten[i] == 'W') {
                tausche(blueten, i, w); //@9
                w++;
                i++;
            } else if (blueten[i] == 'V') {
                tausche(blueten, i, v); //@10
                v--;
            } else {
                i++; //@11
            }
        }
    }

    static void tausche(char[] a, int x, int y) {
        char merker = a[x];
        a[x] = a[y];
        a[y] = merker;
    }

    public static void main(String[] args) {
        System.out.println(istPalindrom("Ein Esel lese nie")); // true
        char[] b = {'V', 'W', 'R', 'W', 'V'};
        ordne(b);
        System.out.println(b);                                 // WWRVV
    }
}
