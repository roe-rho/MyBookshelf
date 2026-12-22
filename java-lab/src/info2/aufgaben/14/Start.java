class Weckplan {
    private class Knoten {
        private int minute;
        private Knoten naechster;

        Knoten(int minute, Knoten naechster) {
            this.minute = minute;
            this.naechster = naechster;
        }
    }

    private Knoten kopf;

    boolean add(int minute) {
        // Dein Code
        return false;
    }

    boolean delete(int minute) {
        // Dein Code
        return false;
    }

    int naechste(int minute) {
        // Dein Code
        return -1;
    }

    @Override
    public String toString() {
        String s = "";
        for (Knoten k = kopf; k != null; k = k.naechster) {
            s += k.minute + " -> ";
        }
        return s + "null";
    }
}

class Main {
    public static void main(String[] args) {
        Weckplan p = new Weckplan();
        p.add(30);
        p.add(10);
        p.add(20);
        System.out.println(p); // erwartet: 10 -> 20 -> 30 -> null
        p.delete(10);
        System.out.println(p.naechste(20) + " " + p); // erwartet: 30 20 -> 30 -> null
    }
}
