class Tortenschilder {

    static void ordne(String[] schilder) {
        // Dein Code
    }

    public static void main(String[] args) {
        String[] s = {"Schwarzwald", null, "Nuss", "Mohn"};
        ordne(s);
        for (String x : s) System.out.print(x + " "); // erwartet: Nuss Mohn Schwarzwald null
        System.out.println();
    }
}
