class Kuechenwaage {

    static int inGramm(String text) {
        if (text == null || text.isEmpty()) return 0; //@1
        boolean negativ = text.charAt(0) == '-';
        int start = negativ || text.charAt(0) == '+' ? 1 : 0; //@2
        if (start == text.length()) return 0; //@3

        int wert = 0; //@4
        boolean voll = false;
        for (int i = start; i < text.length(); i++) {
            char c = text.charAt(i);
            if (c < '0' || c > '9') return 0; //@5
            int ziffer = c - '0';
            if (voll || wert < (Integer.MIN_VALUE + ziffer) / 10) { //@6
                voll = true; //@7
            } else {
                wert = wert * 10 - ziffer; //@8
            }
        }
        if (negativ) return voll ? Integer.MIN_VALUE : wert;
        if (voll || wert == Integer.MIN_VALUE) return Integer.MAX_VALUE; //@9
        return -wert;
    }

    public static void main(String[] args) {
        System.out.println(inGramm("250"));         // 250
        System.out.println(inGramm("3000000000"));  // 2147483647
    }
}
