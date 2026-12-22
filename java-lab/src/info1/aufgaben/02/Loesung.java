class Karussell {

    static void rotiere(int[] a, int k) {
        if (a == null || a.length < 2) return; //@1
        int n = a.length;
        int schritt = (k % n + n) % n; //@2
        kehreUm(a, 0, n - 1); //@3
        kehreUm(a, 0, schritt - 1); //@4
        kehreUm(a, schritt, n - 1); //@5
    }

    static void kehreUm(int[] a, int links, int rechts) {
        while (links < rechts) { //@6
            int merker = a[links]; //@7
            a[links] = a[rechts];
            a[rechts] = merker;
            links++;
            rechts--;
        }
    }

    public static void main(String[] args) {
        int[] blech = {1, 2, 3, 4, 5};
        rotiere(blech, 2);
        for (int muffin : blech) System.out.print(muffin + " "); // 4 5 1 2 3
        System.out.println();
    }
}
