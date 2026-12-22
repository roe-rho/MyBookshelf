class Waage {
    private int summe;

    void lege(int gramm) {
        if (gramm > 0) summe += gramm; //@1
    }

    void lege(double kilogramm) {
        lege((int) Math.round(kilogramm * 1000)); //@2
    }

    void lege(int gramm, int anzahl) {
        if (gramm > 0 && anzahl > 0) lege(gramm * anzahl); //@3
    }

    void lege(String text) {
        if (text == null) return;
        String[] teile = text.split(" ");
        if (teile.length != 2) return; //@4
        if (teile[1].equals("g")) lege(Integer.parseInt(teile[0])); //@5
        if (teile[1].equals("kg")) lege(Double.parseDouble(teile[0])); //@6
    }

    int getGramm() { return summe; }
}

class Main {
    public static void main(String[] args) {
        Waage w = new Waage();
        w.lege(250);
        w.lege(1.5);
        w.lege(60, 3);
        w.lege("2 kg");
        System.out.println(w.getGramm()); // 3930
    }
}
