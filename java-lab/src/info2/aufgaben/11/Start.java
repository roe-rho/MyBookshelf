abstract class Pflanze {
    static final int MAX = 1000;

    abstract int mlProTag(int grad);

    final int bedarf(int[] grad) {
        // Dein Code
        return 0;
    }
}

class Orchidee extends Pflanze {
    @Override
    int mlProTag(int grad) {
        // Dein Code
        return 0;
    }
}

class Kaktus extends Pflanze {
    @Override
    int mlProTag(int grad) {
        // Dein Code
        return 0;
    }
}

class Farn extends Pflanze {
    @Override
    int mlProTag(int grad) {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        int[] woche = {18, 20, 25, 30, 22, 9, 15};
        Pflanze[] regal = {new Orchidee(), new Kaktus(), new Farn()};
        for (Pflanze p : regal) System.out.println(p.bedarf(woche)); // erwartet in drei Zeilen: 240, 30, 418
    }
}
