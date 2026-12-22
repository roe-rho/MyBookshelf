import java.util.ArrayList;
interface Verkaeuflich { int preis(); } interface Verderblich { boolean istFrisch(int tag); }
class Brot implements Verkaeuflich, Verderblich { int p, g; Brot(int p, int g) { this.p = p; this.g = g; } public int preis() { return p; } public boolean istFrisch(int t) { return t < g + 2; } }
class Kerze implements Verkaeuflich { int p; Kerze(int p) { this.p = p; } public int preis() { return p; } } class Teigprobe implements Verderblich { int b; Teigprobe(int b) { this.b = b; } public boolean istFrisch(int t) { return t < b; } }
class Theke { static int wert(ArrayList<Verkaeuflich> w, int t) { int s = 0; for (Verkaeuflich v : w) if (((Verderblich) v).istFrisch(t)) s += v.preis(); return s; }
 static int entsorge(ArrayList<Object> a, int t) { int n = 0; for (int i = 0; i < a.size(); i++) if (a.get(i) instanceof Verderblich && !((Verderblich) a.get(i)).istFrisch(t)) { a.remove(i); n++; } return n; } }
