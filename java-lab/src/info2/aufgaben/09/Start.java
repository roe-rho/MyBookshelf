class Ofen {
    private int temperatur;

    Ofen(int temperatur) {
        setTemperatur(temperatur);
    }

    int getTemperatur() { return temperatur; }

    void setTemperatur(int grad) {
        this.temperatur = Math.max(0, Math.min(300, grad));
    }
}

class Dampfofen extends Ofen {
    private int wasser;

    Dampfofen(int temperatur, int wasser) {
        super(temperatur);
        // Dein Code
    }

    int getWasser() { return wasser; }

    void setWasser(int ml) {
        // Dein Code
    }
}

class Main {
    public static void main(String[] args) {
        Dampfofen d = new Dampfofen(180, 500);
        System.out.println(d.getTemperatur()); // erwartet: 180
        d.setWasser(0);
        System.out.println(d.getTemperatur()); // erwartet: 100
    }
}
