class Geheimrezept {
    static String verschluessle(String text, int k) { String s = ""; for (int i = 0; i < text.length(); i++) { char c = text.charAt(i); if (c != ' ') c += k; s += c; } return s; }
}
