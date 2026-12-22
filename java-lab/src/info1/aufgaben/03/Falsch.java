class Kuechenwaage {
    static int inGramm(String text) {
        if (text == null || text.isEmpty()) return 0;
        boolean neg = text.charAt(0) == '-'; int w = 0;
        for (int i = neg || text.charAt(0) == '+' ? 1 : 0; i < text.length(); i++) {
            char c = text.charAt(i); if (c < '0' || c > '9') return 0;
            int neu = w * 10 + (c - '0');
            if (neu < w) return neg ? Integer.MIN_VALUE : Integer.MAX_VALUE;
            w = neu;
        }
        return neg ? -w : w;
    }
}
