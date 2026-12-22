class Tortenschilder {

    static void ordne(String[] schilder) {
        if (schilder == null) return; //@1
        for (int i = 0; i < schilder.length - 1; i++) {
            for (int j = 0; j < schilder.length - 1 - i; j++) {
                if (falsch(schilder[j], schilder[j + 1])) { //@2
                    String merker = schilder[j]; //@3
                    schilder[j] = schilder[j + 1];
                    schilder[j + 1] = merker;
                }
            }
        }
    }

    static boolean falsch(String links, String rechts) {
        if (rechts == null) return false; //@4
        if (links == null) return true; //@5
        return links.length() > rechts.length(); //@6
    }

    public static void main(String[] args) {
        String[] s = {"Schwarzwald", null, "Nuss", "Mohn"};
        ordne(s);
        for (String x : s) System.out.print(x + " "); // Nuss Mohn Schwarzwald null
        System.out.println();
    }
}
