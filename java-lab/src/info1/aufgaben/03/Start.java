class Kuechenwaage {

    /** Liest eine ganze Zahl aus Text. Zu grosse Werte werden begrenzt, ungueltiger Text ergibt 0. */
    static int inGramm(String text) {
        // Dein Code
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(inGramm("250"));         // erwartet: 250
        System.out.println(inGramm("3000000000"));  // erwartet: 2147483647
    }
}
