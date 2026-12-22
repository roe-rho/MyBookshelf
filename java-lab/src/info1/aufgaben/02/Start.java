class Karussell {

    /** Dreht a um k Plaetze nach rechts (k negativ: nach links), ohne zweites Array. */
    static void rotiere(int[] a, int k) {
        // Dein Code
    }

    public static void main(String[] args) {
        int[] blech = {1, 2, 3, 4, 5};
        rotiere(blech, 2);
        for (int muffin : blech) System.out.print(muffin + " "); // erwartet: 4 5 1 2 3
        System.out.println();
    }
}
