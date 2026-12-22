class Pralinenschachtel {

    static char[][] drehe(char[][] schachtel) {
        // Dein Code
        return schachtel;
    }

    public static void main(String[] args) {
        char[][] box = {{'A', 'B', 'C'}, {'D', 'E', 'F'}};
        for (char[] zeile : drehe(box)) System.out.println(zeile); // erwartet in drei Zeilen: DA, EB, FC
    }
}
