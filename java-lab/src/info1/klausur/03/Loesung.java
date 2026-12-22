class Klausur3 {

    static boolean istPalindrom(String s) {
        if (s == null) return false;
        return pruefe(s.toLowerCase(), 0, s.length() - 1); //@1
    }

    static boolean pruefe(String s, int links, int rechts) {
        if (links >= rechts) return true; //@2
        if (s.charAt(links) == ' ') return pruefe(s, links + 1, rechts); //@3
        if (s.charAt(rechts) == ' ') return pruefe(s, links, rechts - 1); //@4
        return s.charAt(links) == s.charAt(rechts) && pruefe(s, links + 1, rechts - 1); //@5
    }

    static void ordne(char[] blueten) {
        if (blueten == null) return;
        for (int i = 0; i < blueten.length - 1; i++) { //@6
            for (int j = 0; j < blueten.length - 1 - i; j++) { //@7
                if (rang(blueten[j]) > rang(blueten[j + 1])) { //@8
                    char merker = blueten[j]; //@9
                    blueten[j] = blueten[j + 1];
                    blueten[j + 1] = merker;
                }
            }
        }
    }

    static int rang(char farbe) { //@10
        if (farbe == 'W') return 0;
        if (farbe == 'R') return 1;
        return 2;
    }

    public static void main(String[] args) {
        System.out.println(istPalindrom("Ein Esel lese nie")); // true
        char[] b = {'V', 'W', 'R', 'W', 'V'};
        ordne(b);
        System.out.println(new String(b));                     // WWRVV
    }
}
