class Gewaechshaus {

    static int[] bereich(int[] hoehen, int h) {
        if (hoehen == null) return new int[]{-1, -1}; //@1
        int erster = suche(hoehen, h, true); //@2
        int letzter = suche(hoehen, h, false);
        return new int[]{erster, letzter};
    }

    /** Binaere Suche nach dem ersten oder dem letzten Vorkommen von h, sonst -1. */
    static int suche(int[] a, int h, boolean erstes) {
        int links = 0;
        int rechts = a.length - 1;
        int treffer = -1; //@3
        while (links <= rechts) { //@4
            int mitte = (links + rechts) / 2;
            if (a[mitte] == h) {
                treffer = mitte; //@5
                if (erstes) {
                    rechts = mitte - 1; //@6
                } else {
                    links = mitte + 1; //@7
                }
            } else if (h > a[mitte]) {
                links = mitte + 1;
            } else {
                rechts = mitte - 1;
            }
        }
        return treffer; //@8
    }

    public static void main(String[] args) {
        int[] hoehen = {12, 18, 25, 25, 25, 31, 40};
        int[] b = bereich(hoehen, 25);
        System.out.println(b[0] + " bis " + b[1]); // 2 bis 4
    }
}
