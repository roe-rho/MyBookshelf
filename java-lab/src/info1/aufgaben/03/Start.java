class Punkterichter {

    static int[] spiegel(int[] punkte) {
        // Dein Code
        return new int[6];
    }

    public static void main(String[] args) {
        for (int x : spiegel(new int[]{95, 60, 74, 20})) System.out.print(x + " "); // erwartet: 1 0 2 0 1 2
        System.out.println();
    }
}
