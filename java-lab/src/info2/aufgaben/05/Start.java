class Mischung {
    private int wasser;
    private int sirup;

    Mischung(int wasser, int sirup) {
        this.wasser = wasser;
        this.sirup = sirup;
    }

    Mischung plus(Mischung m) {
        // Dein Code
        return this;
    }

    Mischung mal(int n) {
        // Dein Code
        return this;
    }

    boolean schmecktWie(Mischung m) {
        // Dein Code
        return false;
    }

    @Override
    public String toString() {
        // Dein Code
        return "";
    }
}

class Main {
    public static void main(String[] args) {
        Mischung glas = new Mischung(200, 50);
        Mischung krug = glas.mal(4).plus(new Mischung(100, 0));
        System.out.println(krug); // erwartet: 900 ml Wasser + 200 ml Sirup
        System.out.println(glas); // erwartet: 200 ml Wasser + 50 ml Sirup
    }
}
