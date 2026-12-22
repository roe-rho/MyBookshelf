class Lieferschein {
    static String vergleiche(int a, int b) { if (a == b) return "gleich"; return q(a) == q(b) ? "Zahlendreher" : "falsch"; }
    static int q(int n) { int s = 0; while (n > 0) { s += n % 10; n /= 10; } return s; }
}
