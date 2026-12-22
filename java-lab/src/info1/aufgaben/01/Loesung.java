class Artikelpruefung {

    static boolean istGueltig(String artikel) {
        if (artikel == null) return false; //@1
        int strich = artikel.indexOf('-'); //@2
        if (strich < 1 || strich == artikel.length() - 1) return false; //@3

        int quersumme = 0;
        for (int i = 0; i < strich; i++) {
            char c = artikel.charAt(i);
            if (c < '0' || c > '9') return false; //@4
            quersumme += c - '0'; //@5
        }

        boolean fuehrendeNull = artikel.charAt(strich + 1) == '0';
        if (fuehrendeNull && artikel.length() > strich + 2) return false; //@6

        int pruefzahl = 0;
        for (int i = strich + 1; i < artikel.length(); i++) {
            char c = artikel.charAt(i);
            if (c < '0' || c > '9') return false; //@7
            pruefzahl = pruefzahl * 10 + (c - '0');
            if (pruefzahl > quersumme) return false; //@8
        }
        return pruefzahl == quersumme;
    }

    public static void main(String[] args) {
        System.out.println(istGueltig("4711-13")); // true
        System.out.println(istGueltig("4711-14")); // false
    }
}
