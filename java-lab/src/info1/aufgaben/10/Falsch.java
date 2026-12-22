class Backtemperatur {
    static double bereinigt(double[] w) { double s = 0, min = 0, max = 0; for (double x : w) { s += x; if (x < min) min = x; else if (x > max) max = x; } return (s - min - max) / w.length - 2; }
}
