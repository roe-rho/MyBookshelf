class Kuchenvitrine {

    static int[] sortiere(int[] preise) {
        // Dein Code
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] preise = {250, 400, 180, 320};
        int[] s = sortiere(preise);
        for (int p : preise) System.out.print(p + " ");      // erwartet: 400 320 250 180
        System.out.println("| " + s[0] + " " + s[1]);         // erwartet: | 3 3   (3 Durchgaenge, 3 Tausche)
    }
}
