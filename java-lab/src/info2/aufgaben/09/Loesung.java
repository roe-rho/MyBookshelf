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
        super(temperatur); //@1
        setWasser(wasser);
        setTemperatur(temperatur); //@2
    }

    int getWasser() { return wasser; }

    void setWasser(int ml) {
        this.wasser = Math.max(0, ml);
        setTemperatur(getTemperatur()); //@3
    }

    @Override
    void setTemperatur(int grad) {
        int grenze = wasser > 0 ? 230 : 100; //@4
        super.setTemperatur(Math.min(grenze, grad)); //@5
    }
}

class Main {
    public static void main(String[] args) {
        Dampfofen d = new Dampfofen(180, 500);
        System.out.println(d.getTemperatur()); // 180
        d.setWasser(0);
        System.out.println(d.getTemperatur()); // 100
    }
}
