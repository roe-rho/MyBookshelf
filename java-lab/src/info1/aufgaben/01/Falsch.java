class Artikelpruefung {
    static boolean istGueltig(String artikel) {
        if (artikel == null) return false;
        int s = artikel.indexOf('-');
        if (s < 1) return false;
        int q = 0, p = 0;
        for (int i = 0; i < s; i++) { if (!Character.isDigit(artikel.charAt(i))) return false; q += Character.getNumericValue(artikel.charAt(i)); }
        for (int i = s + 1; i < artikel.length(); i++) { if (!Character.isDigit(artikel.charAt(i))) return false; p = p * 10 + Character.getNumericValue(artikel.charAt(i)); }
        return p == q;
    }
}
