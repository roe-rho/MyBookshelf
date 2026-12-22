class Sauerteig {

    static int quersumme(int n) {
        if (n <= 0) return 0; //@1
        return n % 10 + quersumme(n / 10); //@2
    }

    static int tage(int n) {
        if (n < 10) return 0; //@3
        int morgen = quersumme(n); //@4
        return 1 + tage(morgen); //@5
    }

    public static void main(String[] args) {
        System.out.println(quersumme(9875)); // 29
        System.out.println(tage(9875));      // 3
    }
}
