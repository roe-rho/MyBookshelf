class Giessroboter {
    static int naechste(double[][] p, double x, double y, double r) { int b = 0; double k = 0; for (int i = 0; i < p.length; i++) { double d = p[i][0] - x + p[i][1] - y; if (d < r && d <= k) { k = d; b = i; } } return b; }
}
