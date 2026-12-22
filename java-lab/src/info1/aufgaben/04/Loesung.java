class Gewaechshaus {

    static int[] bereich(int[] hoehen, int h) {
        if (hoehen == null) return new int[]{-1, -1};
        int erster = grenze(hoehen, h, false); //@1
        if (erster == hoehen.length || hoehen[erster] != h) { //@2
            return new int[]{-1, -1};
        }
        int letzter = grenze(hoehen, h, true) - 1; //@3
        return new int[]{erster, letzter};
    }

    /** Kleinster Index i mit a[i] >= h, bei echtGroesser mit a[i] > h. Sonst a.length. */
    static int grenze(int[] a, int h, boolean echtGroesser) {
        int links = 0;
        int rechts = a.length; //@4
        while (links < rechts) { //@5
            int mitte = links + (rechts - links) / 2; //@6
            boolean passt = echtGroesser ? a[mitte] > h : a[mitte] >= h;
            if (passt) {
                rechts = mitte; //@7
            } else {
                links = mitte + 1; //@8
            }
        }
        return links;
    }

    public static void main(String[] args) {
        int[] hoehen = {12, 18, 25, 25, 25, 31, 40};
        int[] b = bereich(hoehen, 25);
        System.out.println(b[0] + " bis " + b[1]); // 2 bis 4
    }
}
