class Bluetenkette {
    private class Knoten {
        private String farbe;
        private Knoten naechster;

        Knoten(String farbe) { this.farbe = farbe; }
    }

    private Knoten kopf;

    void add(String farbe) {
        Knoten neu = new Knoten(farbe);
        if (kopf == null) {
            kopf = neu;
            return;
        }
        Knoten k = kopf;
        while (k.naechster != null) k = k.naechster;
        k.naechster = neu;
    }

    void umdrehen() {
        // Dein Code
    }

    int ausduennen() {
        // Dein Code
        return 0;
    }

    @Override
    public String toString() {
        String s = "";
        for (Knoten k = kopf; k != null; k = k.naechster) {
            if (k != kopf) s += " ";
            s += k.farbe;
        }
        return s;
    }
}

class Main {
    public static void main(String[] args) {
        Bluetenkette b = new Bluetenkette();
        b.add("rosa");
        b.add("rosa");
        b.add("weiss");
        b.add("lila");
        b.umdrehen();
        System.out.println(b); // erwartet: lila weiss rosa rosa
        System.out.println(b.ausduennen() + ": " + b); // erwartet: 1: lila weiss rosa
    }
}
