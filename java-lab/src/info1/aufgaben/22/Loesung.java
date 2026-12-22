class Backform {

    static int passende(int[] formen, int wunsch) {
        if (formen == null || formen.length == 0) return -1;
        int links = 0;
        int rechts = formen.length - 1;
        while (links <= rechts) { //@1
            int mitte = (links + rechts) / 2;
            if (formen[mitte] == wunsch) return mitte; //@2
            if (wunsch > formen[mitte]) {
                links = mitte + 1;
            } else {
                rechts = mitte - 1;
            }
        }
        if (rechts < 0) return 0; //@3
        if (links == formen.length) return rechts; //@4
        int zuKlein = wunsch - formen[rechts]; //@5
        int zuGross = formen[links] - wunsch;
        return zuKlein <= zuGross ? rechts : links; //@6
    }

    public static void main(String[] args) {
        int[] formen = {18, 20, 24, 26, 28, 32};
        System.out.println(passende(formen, 25)); // 2
        System.out.println(passende(formen, 31)); // 5
    }
}
