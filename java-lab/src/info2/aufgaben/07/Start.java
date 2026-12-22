class Etikett {
    private String text;

    Etikett(String text) {
        // Dein Code
    }

    Etikett(Etikett vorlage) {
        // Dein Code
    }

    int getNummer() {
        // Dein Code
        return 0;
    }

    String getText() { return text; }

    String getCode() {
        // Dein Code
        return "";
    }

    static int getAnzahl() {
        // Dein Code
        return 0;
    }

    static Etikett getNeuestes() {
        // Dein Code
        return null;
    }
}

class Main {
    public static void main(String[] args) {
        Etikett mehl = new Etikett("Mehl");
        Etikett nochmal = new Etikett(mehl);
        System.out.println(nochmal.getCode() + " " + nochmal.getText()); // erwartet: E-002 Mehl
        System.out.println(mehl.getNummer() + " von " + Etikett.getAnzahl()); // erwartet: 1 von 2
    }
}
