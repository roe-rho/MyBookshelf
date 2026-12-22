class Ernteroboter { private int b, h, x, y, r; Ernteroboter(int b, int h) { this.b = b; this.h = h; } void drehe(int v) { r = (r + v) % 4; }
 void fahre(int s) { if (r == 0) x = (x + s) % b; if (r == 1) y = (y + s) % h; if (r == 2) x = (x - s) % b; if (r == 3) y = (y - s) % h; } int[] getOrt() { return new int[]{x, y, r}; } }
