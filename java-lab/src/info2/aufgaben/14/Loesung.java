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
        Knoten vorher = null;
        Knoten k = kopf;
        while (k != null && k.minute < minute) { //@1
            vorher = k; //@2
            k = k.naechster;
        }
        if (k != null && k.minute == minute) return false; //@3
        Knoten neu = new Knoten(minute, k); //@4
        if (vorher == null) kopf = neu; //@5
        else vorher.naechster = neu;
        return true;
    }

    boolean delete(int minute) {
        Knoten vorher = null;
        Knoten k = kopf;
        while (k != null && k.minute != minute) {
            vorher = k;
            k = k.naechster;
        }
        if (k == null) return false;
        if (vorher == null) kopf = k.naechster; //@6
        else vorher.naechster = k.naechster;
        return true;
    }

    int naechste(int minute) {
        for (Knoten k = kopf; k != null; k = k.naechster) {
            if (k.minute > minute) return k.minute; //@7
        }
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
        System.out.println(p); // 10 -> 20 -> 30 -> null
        p.delete(10);
        System.out.println(p.naechste(20) + " " + p); // 30 20 -> 30 -> null
    }
}
