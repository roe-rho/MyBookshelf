class Backblech {
    static int[] vollsteReihe(int[][] b) { int[] r = {0, 0, 0}; int k = 0, g = 0; for (int z = 0; z < b.length; z++) { for (int s = 0; s < b.length; s++) { if (b[z][s] > 0) { k++; g += b[z][s]; } } if (k >= r[1]) r = new int[]{z, k, g}; } return r; }
}
