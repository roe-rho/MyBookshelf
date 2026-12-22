class Kekskette {

    static String laengsteFolge(String band) {
        if (band == null) return "";
        int start = 0; //@1
        int besterStart = 0;
        int besteLaenge = 0;
        for (int i = 0; i < band.length(); i++) {
            if (i > 0 && band.charAt(i) != band.charAt(i - 1)) { //@2
                start = i; //@3
            }
            int laenge = i - start + 1; //@4
            if (laenge > besteLaenge) { //@5
                besteLaenge = laenge;
                besterStart = start;
            }
        }
        return band.substring(besterStart, besterStart + besteLaenge); //@6
    }

    public static void main(String[] args) {
        System.out.println(laengsteFolge("aabbbca")); // bbb
    }
}
