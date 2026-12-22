class JTests {
    static Mischung m(int w, int s) { return new Mischung(w, s); }
    static void g(String name, boolean exp, Mischung a, Mischung b) { JT.eq(name, exp, () -> a.schmecktWie(b)); }
    public static void main(String[] args) {
        JT.eq("toString§toString", "200 ml Wasser + 50 ml Sirup", () -> m(200, 50).toString());
        JT.eq("plus§plus", "300 ml Wasser + 120 ml Sirup", () -> "" + m(200, 50).plus(m(100, 70)));
        JT.eq("plus lässt beide Objekte in Ruhe§plus leaves both objects alone", "200 ml Wasser + 50 ml Sirup, 100 ml Wasser + 70 ml Sirup", () -> { Mischung a = m(200, 50), b = m(100, 70); a.plus(b); return a + ", " + b; });
        JT.eq("mal lässt das Objekt in Ruhe§mal leaves the object alone", "200 ml Wasser + 50 ml Sirup", () -> { Mischung a = m(200, 50); a.mal(3); return "" + a; });
        JT.eq("Verkettet: a.mal(2).plus(a)§Chained: a.mal(2).plus(a)", "600 ml Wasser + 150 ml Sirup", () -> { Mischung a = m(200, 50); return "" + a.mal(2).plus(a); });
        JT.eq("mal(0)§mal(0)", "0 ml Wasser + 0 ml Sirup", () -> "" + m(200, 50).mal(0));
        g("200:50 schmeckt wie 400:100§200:50 tastes like 400:100", true, m(200, 50), m(400, 100));
        g("200:50 und 210:50§200:50 and 210:50", false, m(200, 50), m(210, 50));
        g("Reines Wasser und Wasser§Pure water and water", true, m(200, 0), m(5, 0));
        g("Reines Wasser und reiner Sirup§Pure water and pure syrup", false, m(200, 0), m(0, 200));
        g("Leer und 200:50§Empty and 200:50", false, m(0, 0), m(200, 50));
        g("Leer und leer§Empty and empty", true, m(0, 0), m(0, 0));
        g("null§null", false, m(1, 1), null);
        g("Große Mengen§Large amounts", false, m(65536, 65536), m(131072, 65536));
    }
}
