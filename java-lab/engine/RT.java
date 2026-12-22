package jlab;
public final class RT {
    public static java.io.InputStream in;
    static int depth = 0;
    static final int LIMIT = 2600;
    static String n(Object o) { return o.getClass().getName(); }
    static void ix(int i, int l) { if (i < 0 || i >= l) throw new ArrayIndexOutOfBoundsException("Index " + i + " out of bounds for length " + l); }
    static void nul(Object a) { if (a == null) throw new NullPointerException(); }
    public static int enter() { if (depth >= LIMIT) throw new StackOverflowError(); return ++depth; }
    public static void leave(int d) { depth = d - 1; }
    public static void back(int d) { depth = d; }
    public static Object cast(Object o, Class<?> c) {
        if (o != null && !c.isInstance(o)) throw new ClassCastException("class " + n(o) + " cannot be cast to class " + c.getName());
        return o;
    }
    public static int len(int l) { if (l < 0) throw new NegativeArraySizeException("" + l); return l; }
    public static void chk(Object[] a, int i) { nul(a); ix(i, a.length); }
    public static int iaload(int[] a, int i) { nul(a); ix(i, a.length); return a[i]; }
    public static long laload(long[] a, int i) { nul(a); ix(i, a.length); return a[i]; }
    public static float faload(float[] a, int i) { nul(a); ix(i, a.length); return a[i]; }
    public static double daload(double[] a, int i) { nul(a); ix(i, a.length); return a[i]; }
    public static char caload(char[] a, int i) { nul(a); ix(i, a.length); return a[i]; }
    public static short saload(short[] a, int i) { nul(a); ix(i, a.length); return a[i]; }
    public static int baload(Object a, int i) {
        nul(a);
        if (a instanceof boolean[]) { boolean[] b = (boolean[]) a; ix(i, b.length); return b[i] ? 1 : 0; }
        byte[] b = (byte[]) a; ix(i, b.length); return b[i];
    }
    public static void iastore(int[] a, int i, int v) { nul(a); ix(i, a.length); a[i] = v; }
    public static void lastore(long[] a, int i, long v) { nul(a); ix(i, a.length); a[i] = v; }
    public static void fastore(float[] a, int i, float v) { nul(a); ix(i, a.length); a[i] = v; }
    public static void dastore(double[] a, int i, double v) { nul(a); ix(i, a.length); a[i] = v; }
    public static void castore(char[] a, int i, char v) { nul(a); ix(i, a.length); a[i] = v; }
    public static void sastore(short[] a, int i, short v) { nul(a); ix(i, a.length); a[i] = v; }
    public static void bastore(Object a, int i, int v) {
        nul(a);
        if (a instanceof boolean[]) { boolean[] b = (boolean[]) a; ix(i, b.length); b[i] = v != 0; return; }
        byte[] b = (byte[]) a; ix(i, b.length); b[i] = (byte) v;
    }
    public static void aastore(Object[] a, int i, Object v) {
        nul(a); ix(i, a.length);
        if (v != null && !a.getClass().getComponentType().isInstance(v)) throw new ArrayStoreException(n(v));
        a[i] = v;
    }
    public static char charAt(String s, int i) {
        nul(s); if (i < 0 || i >= s.length()) throw new StringIndexOutOfBoundsException("Index " + i + " out of bounds for length " + s.length());
        return s.charAt(i);
    }
    public static String substring(String s, int b, int e) {
        nul(s); if (b < 0 || b > e || e > s.length()) throw new StringIndexOutOfBoundsException("begin " + b + ", end " + e + ", length " + s.length());
        return s.substring(b, e);
    }
    public static String substring(String s, int b) { nul(s); return substring(s, b, s.length()); }
    /* TeaVM has no println(char[]), so the compiler falls back to println(Object). */
    public static void println(java.io.PrintStream p, Object a) { if (a instanceof char[]) p.println(new String((char[]) a)); else p.println(a); }
    public static void print(java.io.PrintStream p, Object a) { if (a instanceof char[]) p.print(new String((char[]) a)); else p.print(a); }
    public static java.io.PrintStream printf(java.io.PrintStream p, String f, Object[] a) { p.print(format(f, a)); return p; }
    public static java.io.PrintStream printf(java.io.PrintStream p, java.util.Locale l, String f, Object[] a) { p.print(format(f, a)); return p; }
    public static String format(java.util.Locale l, String f, Object[] a) { return format(f, a); }
    public static String format(String f, Object[] args) {
        StringBuilder sb = new StringBuilder(); int k = 0, n = f.length();
        for (int i = 0; i < n; i++) {
            char c = f.charAt(i);
            if (c != '%') { sb.append(c); continue; }
            String spec = "%"; i++;
            boolean left = false, zero = false, plus = false, group = false; int w = 0, p = -1;
            for (; i < n && "-0+,".indexOf(f.charAt(i)) >= 0; i++) {
                char g = f.charAt(i); spec += g; if (g == '-') left = true; if (g == '0') zero = true; if (g == '+') plus = true; if (g == ',') group = true;
            }
            for (; i < n && Character.isDigit(f.charAt(i)); i++) { spec += f.charAt(i); w = w * 10 + f.charAt(i) - '0'; }
            if (i < n && f.charAt(i) == '.') { spec += '.'; p = 0; for (i++; i < n && Character.isDigit(f.charAt(i)); i++) { spec += f.charAt(i); p = p * 10 + f.charAt(i) - '0'; } }
            if (i >= n) throw new IllegalArgumentException("Conversion = '%'");
            char t = f.charAt(i); spec += t;
            if (t == 'n') { sb.append('\n'); continue; }
            String s;
            if (t == '%') s = "%";
            else {
                if ("dsSfcbxXe".indexOf(t) < 0) throw new IllegalArgumentException("Conversion = '" + t + "'");
                if (args == null || k >= args.length) throw new MissingArg(spec);
                Object v = args[k++];
                if (t == 'b') s = v == null ? "false" : v instanceof Boolean ? v.toString() : "true";
                else if (v == null || t == 's' || t == 'S') { s = String.valueOf(v); if (p >= 0 && p < s.length() && (t == 's' || t == 'S')) s = s.substring(0, p); if (t == 'S') s = s.toUpperCase(); }
                else if (t == 'c') { if (!(v instanceof Character) && !(v instanceof Integer)) throw new BadArg(t, v); s = v instanceof Integer ? String.valueOf((char) ((Integer) v).intValue()) : v.toString(); }
                else if (t == 'f' || t == 'e') {
                    if (!(v instanceof Double) && !(v instanceof Float)) throw new BadArg(t, v);
                    double d = ((Number) v).doubleValue(); int q = p < 0 ? 6 : p;
                    if (Double.isNaN(d) || Double.isInfinite(d)) { s = Double.isNaN(d) ? "NaN" : d > 0 ? "Infinity" : "-Infinity"; zero = false; }
                    else {
                        java.math.BigDecimal b = new java.math.BigDecimal(v.toString()); int x = 0;
                        if (t == 'e' && b.signum() != 0) { x = b.precision() - b.scale() - 1; b = b.movePointLeft(x).setScale(q, java.math.RoundingMode.HALF_UP); if (b.precision() - b.scale() > 1) { x++; b = b.movePointLeft(1).setScale(q, java.math.RoundingMode.HALF_UP); } }
                        else b = b.setScale(q, java.math.RoundingMode.HALF_UP);
                        s = b.abs().toPlainString(); if (group && t == 'f') s = grp(s);
                        if (t == 'e') s += (x < 0 ? "e-" : "e+") + (Math.abs(x) < 10 ? "0" : "") + Math.abs(x);
                        if (d < 0 || 1 / d < 0) s = "-" + s; else if (plus) s = "+" + s;
                    }
                } else {
                    if (!(v instanceof Integer) && !(v instanceof Long) && !(v instanceof Short) && !(v instanceof Byte)) throw new BadArg(t, v);
                    long l = ((Number) v).longValue();
                    if (t == 'd') { s = Long.toString(l); boolean neg = s.startsWith("-"); if (neg) s = s.substring(1); if (group) s = grp(s); s = neg ? "-" + s : plus ? "+" + s : s; }
                    else { s = v instanceof Long ? Long.toHexString(l) : Integer.toHexString(v instanceof Byte ? (int) l & 255 : v instanceof Short ? (int) l & 65535 : (int) l); if (t == 'X') s = s.toUpperCase(); }
                }
            }
            while (s.length() < w) {
                if (left) s = s + " ";
                else if (zero && "dfxXe".indexOf(t) >= 0) { int at = s.startsWith("-") || s.startsWith("+") ? 1 : 0; s = s.substring(0, at) + "0" + s.substring(at); }
                else s = " " + s;
            }
            sb.append(s);
        }
        return sb.toString();
    }
    private static String grp(String s) { int e = s.indexOf('.'); if (e < 0) e = s.length(); for (int i = e - 3; i > 0; i -= 3) s = s.substring(0, i) + "," + s.substring(i); return s; }
    static final class MissingArg extends IllegalArgumentException {
        MissingArg(String s) { super("Format specifier '" + s + "'"); }
        public String toString() { return "java.util.MissingFormatArgumentException: " + getMessage(); }
    }
    static final class BadArg extends IllegalArgumentException {
        BadArg(char c, Object v) { super(c + " != " + v.getClass().getName()); }
        public String toString() { return "java.util.IllegalFormatConversionException: " + getMessage(); }
    }
    static ArithmeticException zero() { return new ArithmeticException("/ by zero"); }
    public static int idiv(int a, int b) { if (b == 0) throw zero(); return a / b; }
    public static int irem(int a, int b) { if (b == 0) throw zero(); return a % b; }
    public static long ldiv(long a, long b) { if (b == 0) throw zero(); return a / b; }
    public static long lrem(long a, long b) { if (b == 0) throw zero(); return a % b; }
    public static int parseInt(String s) {
        if (s == null) throw new NumberFormatException("Cannot parse null string: null");
        try { return Integer.parseInt(s); } catch (NumberFormatException e) { throw new NumberFormatException("For input string: \"" + s + "\""); }
    }
    public static double parseDouble(String s) {
        nul(s);
        if (s.trim().isEmpty()) throw new NumberFormatException("empty String");
        try { return Double.parseDouble(s); } catch (NumberFormatException e) { throw new NumberFormatException("For input string: \"" + s + "\""); }
    }
}
