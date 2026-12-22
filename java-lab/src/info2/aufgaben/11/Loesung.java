abstract class Pflanze { //@1
    static final int MAX = 1000; //@2

    abstract int mlProTag(int grad); //@3

    final int bedarf(int[] grad) { //@4
        int summe = 0;
        for (int g : grad) {
            summe += mlProTag(g); //@5
        }
        return Math.min(summe, MAX);
    }
}

class Orchidee extends Pflanze {
    @Override
    int mlProTag(int grad) { return grad >= 25 ? 45 : 30; }
}

class Kaktus extends Pflanze {
    @Override
    int mlProTag(int grad) { return grad < 10 ? 0 : 5; }
}

class Farn extends Pflanze {
    @Override
    int mlProTag(int grad) { return 50 + 4 * Math.max(0, grad - 20); } //@6
}

class Main {
    public static void main(String[] args) {
        int[] woche = {18, 20, 25, 30, 22, 9, 15};
        Pflanze[] regal = {new Orchidee(), new Kaktus(), new Farn()};
        for (Pflanze p : regal) System.out.println(p.bedarf(woche)); // in drei Zeilen: 240, 30, 418
    }
}
