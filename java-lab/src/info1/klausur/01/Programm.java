class Main {
    static void wert(int x) {
        x += 10;
    }

    static void feld(int[] f) {
        f[0] += 10;
        f = new int[]{99, 99};
        f[1] = 5;
    }

    static boolean pruefe(int[] z, int x) {
        z[0] += x;
        return x > 1;
    }

    static int stufe(int[] z, int n) {
        if (n <= 0) return 0;
        z[0] = n;
        int x = stufe(z, n - 2);
        return x + n;
    }

    static void senke(int[] z, int k) {
        k = 100;
        z[0]--;
    }

    public static void main(String[] args) {
        int n = 1;
        int[] a = {1, 2};
        int[] b = a;
        int[] z = {2};
        wert(n);
        feld(b);
        System.out.println(n + " " + a[0] + " " + a[1]);          // Zeile 1

        b = new int[]{7, 8};
        b[0] = 0;
        System.out.println(a[0] + b[0] + " " + a[0] + b[0]);      // Zeile 2

        boolean p = pruefe(z, 1) && pruefe(z, 5) || pruefe(z, 2);
        System.out.println(p + " " + z[0]);                       // Zeile 3

        boolean q = pruefe(z, 3) | pruefe(z, 4);
        System.out.println(q + " " + z[0]);                       // Zeile 4

        String s = "Vanille";
        String t = s;
        String u = new String(s);
        System.out.println((s == t) + " " + (s == u) + " " + s.equals(u)); // Zeile 5

        s.concat("eis");
        s.toLowerCase();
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

        System.out.println(stufe(z, 5) + " " + z[0]);             // Zeile 11

        senke(z, z[0]);
        System.out.println(z[0]);                                 // Zeile 12
    }
}
