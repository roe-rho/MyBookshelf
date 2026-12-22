import java.util.*;
class Gartenfest { private HashMap<String, HashSet<String>> g = new HashMap<>(); private ArrayList<String> alle = new ArrayList<>(); void einladen(String x) { g.put(x, new HashSet<>()); } void melde(String x, String z) { if (!g.containsKey(x)) einladen(x); g.get(x).add(z); alle.add(z); }
 boolean darfEssen(String x, String[] z) { if (!g.containsKey(x)) return true; for (String y : z) if (!g.get(x).contains(y)) return true; return false; } boolean fuerAlle(String[] z) { for (String x : g.keySet()) if (darfEssen(x, z)) return true; return false; }
 HashSet<String> haeufig() { HashSet<String> s = new HashSet<>(), m = new HashSet<>(); for (String z : alle) if (!s.add(z)) m.add(z); return m; } }
