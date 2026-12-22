class Gewaechshaus {

    /** Erster und letzter Index von h im aufsteigend sortierten Array, sonst {-1, -1}. */
    static int[] bereich(int[] hoehen, int h) {
        // Dein Code
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] hoehen = {12, 18, 25, 25, 25, 31, 40};
        int[] b = bereich(hoehen, 25);
        System.out.println(b[0] + " bis " + b[1]); // erwartet: 2 bis 4
    }
}
