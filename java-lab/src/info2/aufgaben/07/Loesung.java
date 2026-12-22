class Etikett {
    private static int anzahl = 0; //@1
    private static Etikett neuestes;

    private final int nummer; //@2
    private String text;

    Etikett(String text) {
        anzahl++;
        this.nummer = anzahl; //@3
        this.text = text;
        neuestes = this; //@4
    }

    Etikett(Etikett vorlage) {
        this(vorlage.text); //@5
    }

    int getNummer() { return nummer; }

    String getText() { return text; }

    String getCode() {
        if (nummer < 10) return "E-00" + nummer; //@6
        if (nummer < 100) return "E-0" + nummer;
        return "E-" + nummer;
    }

    static int getAnzahl() { return anzahl; } //@7

    static Etikett getNeuestes() { return neuestes; }
}

class Main {
    public static void main(String[] args) {
        Etikett mehl = new Etikett("Mehl");
        Etikett nochmal = new Etikett(mehl);
        System.out.println(nochmal.getCode() + " " + nochmal.getText()); // E-002 Mehl
        System.out.println(mehl.getNummer() + " von " + Etikett.getAnzahl()); // 1 von 2
    }
}
