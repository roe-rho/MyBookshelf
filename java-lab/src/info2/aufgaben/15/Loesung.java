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
        Knoten fertig = null; //@1
        Knoten k = kopf;
        while (k != null) {
            Knoten rest = k.naechster; //@2
            k.naechster = fertig; //@3
            fertig = k;
            k = rest;
        }
        kopf = fertig; //@4
    }

    int ausduennen() {
        int entfernt = 0;
        Knoten k = kopf;
        while (k != null && k.naechster != null) { //@5
            if (k.farbe.equals(k.naechster.farbe)) {
                k.naechster = k.naechster.naechster; //@6
                entfernt++;
            } else {
                k = k.naechster; //@7
            }
        }
        return entfernt;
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
        System.out.println(b); // lila weiss rosa rosa
        System.out.println(b.ausduennen() + ": " + b); // 1: lila weiss rosa
    }
}
