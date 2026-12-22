import java.util.HashMap;
abstract class Artikel { private String n; private int p; Artikel(String n, int p) { this.n = n; this.p = p; } String getName() { return n; } int getPreis() { return p; } abstract int kosten(int m); }
class StueckWare extends Artikel { StueckWare(String n, int p) { super(n, p); } int kosten(int m) { return getPreis() * m; } } class MengenWare extends Artikel { MengenWare(String n, int p) { super(n, p); } int kosten(int m) { return m >= 10 ? getPreis() * (m - 1) : getPreis() * m; } }
class AusverkauftException extends Exception { int f; AusverkauftException(String n, int f) { this.f = f; } int getFehlmenge() { return f; } }
class Hofladen { HashMap<String, Artikel> s = new HashMap<>(); HashMap<String, Integer> b = new HashMap<>(); void liefere(Artikel a, int m) { s.put(a.getName(), a); b.put(a.getName(), m); } int bestand(String n) { return b.containsKey(n) ? b.get(n) : 0; }
 int verkaufe(String n, int m) throws AusverkauftException { if (!s.containsKey(n)) throw new IllegalArgumentException("Unbekannt: " + n); b.put(n, bestand(n) - m); if (bestand(n) < 0) throw new AusverkauftException(n, -bestand(n)); return s.get(n).kosten(m); }
 int tagesumsatz(String[] z) { int u = 0; try { for (String x : z) { String[] t = x.split(" "); u += verkaufe(t[0], Integer.parseInt(t[1])); } } catch (AusverkauftException | IllegalArgumentException e) { } return u; } }
