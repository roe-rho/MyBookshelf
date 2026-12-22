class Backblech {

    static int[] vollsteReihe(int[][] blech) {
        // Dein Code
        return new int[3];
    }

    public static void main(String[] args) {
        int[][] blech = {{20, 0, 25}, {30, 30}, {0}};
        int[] v = vollsteReihe(blech);
        System.out.println(v[0] + " " + v[1] + " " + v[2]); // erwartet: 1 2 60
    }
}
