class Etikettenrolle {

    static int entferneDoppelte(int[] rolle) {
        // Dein Code
        return -1;
    }

    public static void main(String[] args) {
        int[] rolle = {3, 3, 5, 8, 8, 8};
        System.out.println(entferneDoppelte(rolle)); // erwartet: 3
        for (int x : rolle) System.out.print(x + " "); // erwartet: 3 5 8 0 0 0
        System.out.println();
    }
}
