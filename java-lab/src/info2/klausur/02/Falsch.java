import java.util.ArrayList;
class Samentuete { private String s; private int a; Samentuete(String s, int a) { this.s = s; this.a = Math.max(0, a); } String getSorte() { return s; } int getAnzahl() { return a; } }
class Samenkiste { private ArrayList<Samentuete> l = new ArrayList<>(); void add(Samentuete t) { l.add(t); } int samen(String s) { int n = 0; for (Samentuete t : l) if (t.getSorte() == s) n += t.getAnzahl(); return n; }
 int raeumeAuf() { int e = 0; for (int i = 0; i < l.size(); i++) if (l.get(i).getAnzahl() == 0) { l.remove(i); e++; } return e; } Samentuete vollste() { if (l.isEmpty()) return null; Samentuete m = l.get(0); for (Samentuete t : l) if (t.getAnzahl() >= m.getAnzahl()) m = t; return m; } ArrayList<Samentuete> getTueten() { return l; } }
