class Waage { private int summe; void lege(int g) { summe += g; } void lege(double kg) { summe += (int) (kg * 1000); } void lege(int g, int n) { summe += g * n; }
 void lege(String t) { String[] x = t.split(" "); lege((int) Double.parseDouble(x[0])); } int getGramm() { return summe; } }
