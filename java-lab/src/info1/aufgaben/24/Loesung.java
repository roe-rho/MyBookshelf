class Lichterkette {

    static String binaer(int n) {
        if (n < 0) return ""; //@1
        if (n < 2) return "" + n; //@2
        return binaer(n / 2) + n % 2; //@3
    }

    static int wert(String lichter) {
        if (lichter == null || lichter.length() == 0) return 0; //@4
        int letzter = lichter.length() - 1;
        int licht = lichter.charAt(letzter) - '0'; //@5
        return 2 * wert(lichter.substring(0, letzter)) + licht; //@6
    }

    public static void main(String[] args) {
        System.out.println(binaer(13));   // 1101
        System.out.println(wert("1101")); // 13
    }
}
