class Giessroboter {

    static int naechste(double[][] pflanzen, double x, double y, double reichweite) {
        if (pflanzen == null) return -1;
        int bester = -1; //@1
        double kleinster = 0;
        for (int i = 0; i < pflanzen.length; i++) {
            double d = abstand(pflanzen[i], x, y); //@2
            if (d > reichweite) continue; //@3
            if (bester == -1 || d < kleinster) { //@4
                bester = i;
                kleinster = d;
            }
        }
        return bester;
    }

    static double abstand(double[] pflanze, double x, double y) {
        double dx = pflanze[0] - x;
        double dy = pflanze[1] - y;
        return Math.sqrt(dx * dx + dy * dy); //@5
    }

    public static void main(String[] args) {
        double[][] haus = {{6, 8}, {3, 4}, {0, 9}};
        System.out.println(naechste(haus, 0, 0, 20)); // 1
    }
}
