class Preisregal {

    static int suche(int[] preise, int preis) {
        if (preise == null) return -1;
        return halbiere(preise, preis, 0, preise.length - 1); //@1
    }

    static int halbiere(int[] preise, int preis, int links, int rechts) {
        if (links > rechts) return -1; //@2
        int mitte = (links + rechts) / 2;
        if (preise[mitte] == preis) return mitte; //@3
        if (preis > preise[mitte]) { //@4
            return halbiere(preise, preis, links, mitte - 1); //@5
        }
        return halbiere(preise, preis, mitte + 1, rechts); //@6
    }

    public static void main(String[] args) {
        int[] preise = {89, 60, 45, 30, 25, 12};
        System.out.println(suche(preise, 45)); // 2
        System.out.println(suche(preise, 50)); // -1
    }
}
