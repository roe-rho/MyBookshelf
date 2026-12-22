class Mischung {
    private int wasser;
    private int sirup;

    Mischung(int wasser, int sirup) {
        this.wasser = wasser;
        this.sirup = sirup;
    }

    Mischung plus(Mischung m) {
        return new Mischung(this.wasser + m.wasser, this.sirup + m.sirup); //@1
    }

    Mischung mal(int n) {
        return new Mischung(wasser * n, sirup * n); //@2
    }

    boolean schmecktWie(Mischung m) {
        if (m == null) return false;
        if (this.istLeer() || m.istLeer()) return this.istLeer() && m.istLeer(); //@3
        return (long) this.wasser * m.sirup == (long) this.sirup * m.wasser; //@4
    }

    private boolean istLeer() {
        return wasser == 0 && sirup == 0;
    }

    @Override
    public String toString() { //@5
        return wasser + " ml Wasser + " + sirup + " ml Sirup";
    }
}

class Main {
    public static void main(String[] args) {
        Mischung glas = new Mischung(200, 50);
        Mischung krug = glas.mal(4).plus(new Mischung(100, 0));
        System.out.println(krug); // 900 ml Wasser + 200 ml Sirup
        System.out.println(glas); // 200 ml Wasser + 50 ml Sirup
    }
}
