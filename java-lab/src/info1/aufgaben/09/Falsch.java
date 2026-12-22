class Kassenbon {
    static int summe(int[] m, int[] p) { int s = 0; for (int i = 0; i < m.length; i++) { int x = m[i] * p[i]; if (m[i] > 5) x = x * 9 / 10; s += x; if (s > 5000) s -= 250; } return s; }
}
