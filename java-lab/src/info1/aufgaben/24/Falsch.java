class Lichterkette {
    static String binaer(int n) { if (n == 0) return ""; return n % 2 + binaer(n / 2); }
    static int wert(String s) { if (s.length() == 0) return 0; return s.charAt(s.length() - 1) + 2 * wert(s.substring(0, s.length() - 1)); }
}
