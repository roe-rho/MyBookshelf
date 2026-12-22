class Etagentorte {
    static String torte(int n) { String b = ""; for (int e = 1; e <= n; e++) { for (int i = 0; i < n - e; i++) b += " "; for (int i = 0; i < 2 * e - 1; i++) b += "*"; b += "\n"; } for (int i = 0; i < 2 * n - 1; i++) b += "="; return b; }
}
