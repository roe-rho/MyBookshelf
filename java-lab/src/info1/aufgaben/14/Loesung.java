class Etagentorte {

    static String torte(int etagen) {
        if (etagen < 1) return ""; //@1
        String bild = "";
        for (int e = 0; e < etagen; e++) { //@2
            String zeile = reihe(' ', etagen - e) + reihe('*', 2 * e + 1); //@3
            for (int hoehe = 0; hoehe < 2; hoehe++) { //@4
                bild += zeile + "\n";
            }
        }
        return bild + reihe('=', 2 * etagen + 1); //@5
    }

    static String reihe(char zeichen, int anzahl) { //@6
        String s = "";
        for (int i = 0; i < anzahl; i++) {
            s += zeichen;
        }
        return s;
    }

    public static void main(String[] args) {
        System.out.println(torte(2)); // das Bild aus der Aufgabe
    }
}
