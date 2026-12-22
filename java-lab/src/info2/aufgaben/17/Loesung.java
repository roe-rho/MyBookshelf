import java.util.ArrayDeque;

class Packtisch {
    static int pruefe(String[] protokoll) {
        ArrayDeque<String> offen = new ArrayDeque<>(); //@1
        for (int i = 0; i < protokoll.length; i++) {
            String[] teile = protokoll[i].split(" ");
            if (teile[0].equals("auf")) {
                offen.offerLast(teile[1]); //@2
            } else if (!teile[1].equals(offen.pollLast())) { //@3
                return i;
            }
        }
        return offen.isEmpty() ? -1 : protokoll.length; //@4
    }

    static int tiefe(String[] protokoll) {
        int jetzt = 0;
        int max = 0;
        for (String p : protokoll) {
            if (p.split(" ")[0].equals("auf")) jetzt++; //@5
            else jetzt--;
            max = Math.max(max, jetzt);
        }
        return max;
    }
}

class Main {
    public static void main(String[] args) {
        String[] gut = {"auf rot", "auf gold", "zu gold", "zu rot"};
        String[] falsch = {"auf rot", "auf gold", "zu rot", "zu gold"};
        System.out.println(Packtisch.pruefe(gut) + " " + Packtisch.tiefe(gut)); // -1 2
        System.out.println(Packtisch.pruefe(falsch)); // 2
    }
}
