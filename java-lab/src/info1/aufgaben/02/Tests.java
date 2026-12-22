class JTests {
    static void t(String name, int[] in, int k, int... exp) {
        JT.eq(name, exp, () -> { Karussell.rotiere(in, k); return in; });
    }
    public static void main(String[] args) {
        t("{1,2,3,4,5} um 2 nach rechts§{1,2,3,4,5} by 2 to the right", new int[]{1, 2, 3, 4, 5}, 2, 4, 5, 1, 2, 3);
        t("k größer als die Länge: 7§k larger than the length: 7", new int[]{1, 2, 3, 4, 5}, 7, 4, 5, 1, 2, 3);
        t("k = -1 dreht nach links§k = -1 rotates left", new int[]{1, 2, 3, 4, 5}, -1, 2, 3, 4, 5, 1);
        t("k = 0 ändert nichts§k = 0 changes nothing", new int[]{3, 1, 2}, 0, 3, 1, 2);
        t("k = Länge ändert nichts§k = length changes nothing", new int[]{3, 1, 2}, 3, 3, 1, 2);
        t("k = Integer.MIN_VALUE§k = Integer.MIN_VALUE", new int[]{1, 2, 3, 4, 5}, Integer.MIN_VALUE, 4, 5, 1, 2, 3);
        t("Leeres Array§Empty array", new int[]{}, 3);
        t("Ein Element§One element", new int[]{9}, 100, 9);
        JT.eq("null löst keine Exception aus§null does not throw", "ok", () -> { Karussell.rotiere(null, 1); return "ok"; });
        JT.eq("Zweite Referenz auf dasselbe Array sieht die Änderung§A second reference to the same array sees the change", new int[]{2, 1}, () -> { int[] a = {1, 2}; int[] alias = a; Karussell.rotiere(a, 1); return alias; });
        JT.eq("200000 Elemente in Linearzeit§200000 elements in linear time", "ok", () -> {
            int[] a = new int[200000]; for (int i = 0; i < a.length; i++) a[i] = i;
            long start = System.currentTimeMillis();
            for (int runde = 0; runde < 5; runde++) {
                Karussell.rotiere(a, 20000);
                if (System.currentTimeMillis() - start > 1500) return "zu langsam: n * k Schritte?";
            }
            return a[0] == 100000 && a[100000] == 0 && a[199999] == 99999 ? "ok" : "a[0] = " + a[0];
        });
    }
}
