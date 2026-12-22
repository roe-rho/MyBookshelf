class Kekskette {
    static String laengsteFolge(String b) { int s = 0, bs = 0, bl = 0; for (int i = 1; i < b.length(); i++) if (b.charAt(i) != b.charAt(i - 1)) { if (i - s >= bl) { bl = i - s; bs = s; } s = i; } return b.substring(bs, bs + bl); }
}
