class Main {
    static int zaehler = 0;

    static void wert(int x) {
        x += 10;
        zaehler++;
    }

    static void feld(int[] f) {
        f[0] += 10;
        f = new int[]{99, 99};
        f[1] = 5;
        zaehler++;
    }

    static boolean pruefe(int x) {
        zaehler += x;
        return x > 1;
    }

    static int stufe(int n) {
        if (n <= 0) return 0;
        zaehler = n;
        int x = stufe(n - 2);
        return x + n;
    }

    static void schatten() {
        int zaehler = 100;
        zaehler++;
        Main.zaehler--;
    }

    public static void main(String[] args) {
        int n = 1;
        int[] a = {1, 2};
        int[] b = a;
        wert(n);
        feld(b);
        System.out.println(n + " " + a[0] + " " + a[1]);          // Zeile 1

        b = new int[]{7, 8};
        b[0] = 0;
        System.out.println(a[0] + b[0] + " " + a[0] + b[0]);      // Zeile 2

        boolean p = pruefe(1) && pruefe(5) || pruefe(2);
        System.out.println(p + " " + zaehler);                    // Zeile 3

        boolean q = pruefe(3) | pruefe(4);
        System.out.println(q + " " + zaehler);                    // Zeile 4

        String s = "Vanille";
        String t = "Van" + "ille";
        String u = new String(s);
        System.out.println((s == t) + " " + (s == u) + " " + s.equals(u)); // Zeile 5

        s.concat("eis");
        s.toUpperCase();
        System.out.println(s);                                    // Zeile 6

        int i = 3;
        int j = i++ + ++i;
        System.out.println(i + " " + j);                          // Zeile 7

        System.out.println((byte) 200 + " " + (int) 3.99 + " " + 7 / 2 * 2.0); // Zeile 8

        char c = 'A';
        c += 2;
        System.out.println((c + 1) + " " + c + 1);                // Zeile 9

        int k = 0;
        switch (a[1]) {
            case 1: k += 1;
            case 2: k += 10;
            case 3: k += 100; break;
            default: k += 1000;
        }
        System.out.println(k);                                    // Zeile 10

        System.out.println(stufe(5) + " " + zaehler);             // Zeile 11

        schatten();
        System.out.println(zaehler);                              // Zeile 12
    }
}
