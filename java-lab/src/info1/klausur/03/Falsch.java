class Klausur3 {
    static boolean istPalindrom(String s) { return s != null && pruefe(s, 0, s.length() - 1); }
    static boolean pruefe(String s, int l, int r) {
        if (l == r) return true;
        return Character.toLowerCase(s.charAt(l)) == Character.toLowerCase(s.charAt(r)) && pruefe(s, l + 1, r - 1);
    }
    static void ordne(char[] a) {
        int w = 0, i = 0, v = a.length - 1;
        while (i < v) {
            if (a[i] == 'W') { char m = a[i]; a[i++] = a[w]; a[w++] = m; }
            else if (a[i] == 'V') { char m = a[i]; a[i++] = a[v]; a[v--] = m; }
            else i++;
        }
    }
}
