class Tortenschilder {
    static void ordne(String[] s) { for (int i = 0; i < s.length; i++) for (int j = 0; j < s.length - 1; j++) if (s[j] == null || s[j + 1] != null && s[j].length() >= s[j + 1].length()) { String m = s[j]; s[j] = s[j + 1]; s[j + 1] = m; } }
}
