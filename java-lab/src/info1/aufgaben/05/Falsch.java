class Sauerteig {
    static int quersumme(int n) { if (n < 10) return n; return n % 10 + quersumme(n / 10); }
    static int tage(int n) { if (n <= 10) return 0; return 1 + tage(quersumme(n)); }
}
