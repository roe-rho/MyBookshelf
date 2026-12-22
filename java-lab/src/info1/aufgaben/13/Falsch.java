class Pralinenschachtel {
    static char[][] drehe(char[][] a) { char[][] n = new char[a[0].length][a.length]; for (int z = 0; z < a.length; z++) for (int s = 0; s < a[0].length; s++) n[s][z] = a[z][s]; return n; }
}
