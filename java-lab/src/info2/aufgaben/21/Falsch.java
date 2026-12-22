import java.util.HashMap;
class Speisekammer { private HashMap<String, Integer> v = new HashMap<>(); void einlagern(String z, int g) { v.put(z, g); } int bestand(String z) { return v.get(z); }
 boolean koche(HashMap<String, Integer> r) { for (String z : r.keySet()) { if (!v.containsKey(z) || v.get(z) < r.get(z)) return false; v.put(z, v.get(z) - r.get(z)); } return true; }
 HashMap<String, Integer> einkauf(HashMap<String, Integer> r) { HashMap<String, Integer> f = new HashMap<>(); for (String z : r.keySet()) f.put(z, r.get(z) - (v.containsKey(z) ? v.get(z) : 0)); return f; } int sorten() { return v.size(); } }
