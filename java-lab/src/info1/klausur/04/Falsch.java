class Etikett {
    static boolean gleich(String a, String b) { return a == b; }
    static int vergleiche(String a, String b) {
        for (int i = 0; i < a.length() && i < b.length(); i++) if (a.charAt(i) != b.charAt(i)) return a.charAt(i) - b.charAt(i);
        return a.length() - b.length();
    }
    static int streuwert(String s) { int h = 0; for (int i = 0; i < s.length(); i++) h += s.charAt(i); return h; }
    static boolean istSortiert(String[] e) { for (int i = 0; i < e.length - 1; i++) if (vergleiche(e[i], e[i + 1]) >= 0) return false; return true; }
}
