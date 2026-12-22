class JTests {
    static void t(String name, String exp, String s) { JT.eq(name, exp, () -> Kekskette.laengsteFolge(s)); }
    public static void main(String[] args) {
        t("\"aabbbca\"§\"aabbbca\"", "bbb", "aabbbca");
        t("Folge am Ende: \"abccc\"§Run at the end: \"abccc\"", "ccc", "abccc");
        t("Folge am Anfang: \"xxxyy\"§Run at the start: \"xxxyy\"", "xxx", "xxxyy");
        t("Gleichstand: \"aabb\"§Tie: \"aabb\"", "aa", "aabb");
        t("Alle verschieden: \"abc\"§All different: \"abc\"", "a", "abc");
        t("Alle gleich: \"zzzz\"§All equal: \"zzzz\"", "zzzz", "zzzz");
        t("Groß und klein: \"aAAa\"§Upper and lower case: \"aAAa\"", "AA", "aAAa");
        t("Ein Keks§One cookie", "k", "k");
        t("Leer§Empty", "", "");
        t("null§null", "", null);
    }
}
