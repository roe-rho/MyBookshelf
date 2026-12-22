import java.util.ArrayDeque;
class Packtisch { static int pruefe(String[] p) { ArrayDeque<String> o = new ArrayDeque<>(); for (int i = 0; i < p.length; i++) { String[] t = p[i].split(" "); if (t[0].equals("auf")) o.offerLast(t[1]); else if (!o.pollFirst().equals(t[1])) return i; } return -1; }
 static int tiefe(String[] p) { int n = 0; for (String s : p) if (s.startsWith("auf")) n++; return n; } }
