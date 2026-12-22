import java.util.ArrayDeque;

class Packtisch {
    static int pruefe(String[] protokoll) {
        ArrayDeque<String> offen = new ArrayDeque<>();
        // Dein Code
        return 0;
    }

    static int tiefe(String[] protokoll) {
        // Dein Code
        return 0;
    }
}

class Main {
    public static void main(String[] args) {
        String[] gut = {"auf rot", "auf gold", "zu gold", "zu rot"};
        String[] falsch = {"auf rot", "auf gold", "zu rot", "zu gold"};
        System.out.println(Packtisch.pruefe(gut) + " " + Packtisch.tiefe(gut)); // erwartet: -1 2
        System.out.println(Packtisch.pruefe(falsch)); // erwartet: 2
    }
}
