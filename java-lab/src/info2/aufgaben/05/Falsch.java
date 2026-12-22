class Mischung { private int w, s; Mischung(int w, int s) { this.w = w; this.s = s; } Mischung plus(Mischung m) { w += m.w; s += m.s; return this; } Mischung mal(int n) { w *= n; s *= n; return this; }
 boolean schmecktWie(Mischung m) { return w / s == m.w / m.s; } public String toString() { return w + " ml Wasser + " + s + " ml Sirup"; } }
