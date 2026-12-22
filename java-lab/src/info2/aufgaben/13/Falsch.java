import java.util.ArrayList;
class Beet { static boolean nimm(ArrayList<Integer> b, int n) { if (n >= b.size()) return false; b.remove(n); return true; } static int jaete(ArrayList<Integer> b, int n) { int k = 0; for (int i = 0; i < b.size(); i++) if (b.get(i) == n) { b.remove(i); k++; } return k; }
 static ArrayList<Integer> mische(ArrayList<Integer> a, ArrayList<Integer> b) { ArrayList<Integer> r = new ArrayList<>(); for (int i = 0; i < Math.min(a.size(), b.size()); i++) { r.add(a.get(i)); r.add(b.get(i)); } return r; } }
