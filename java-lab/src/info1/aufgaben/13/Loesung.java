class Pralinenschachtel {

    static char[][] drehe(char[][] schachtel) {
        if (schachtel == null) return null;
        int zeilen = schachtel.length;
        if (zeilen == 0) return new char[0][0]; //@1
        int spalten = schachtel[0].length; //@2
        char[][] neu = new char[spalten][zeilen]; //@3
        for (int z = 0; z < zeilen; z++) {
            for (int s = 0; s < spalten; s++) {
                neu[s][zeilen - 1 - z] = schachtel[z][s]; //@4
            }
        }
        return neu; //@5
    }

    public static void main(String[] args) {
        char[][] box = {{'A', 'B', 'C'}, {'D', 'E', 'F'}};
        for (char[] zeile : drehe(box)) System.out.println(zeile); // in drei Zeilen: DA, EB, FC
    }
}
