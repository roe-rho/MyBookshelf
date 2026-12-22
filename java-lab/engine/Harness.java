class JT {
    interface S { Object get() throws Throwable; }
    interface R { void run() throws Throwable; }
    static final char X = (char) 1;
    static String show(Object o) {
        if (o == null) return "null";
        if (o instanceof String) return "\"" + o + "\"";
        if (o instanceof Character) return "'" + o + "'";
        StringBuilder b = new StringBuilder("["); String c = "";
        if (o instanceof int[]) { for (int v : (int[]) o) { b.append(c).append(v); c = ", "; } return b.append("]").toString(); }
        if (o instanceof long[]) { for (long v : (long[]) o) { b.append(c).append(v); c = ", "; } return b.append("]").toString(); }
        if (o instanceof double[]) { for (double v : (double[]) o) { b.append(c).append(v); c = ", "; } return b.append("]").toString(); }
        if (o instanceof boolean[]) { for (boolean v : (boolean[]) o) { b.append(c).append(v); c = ", "; } return b.append("]").toString(); }
        if (o instanceof char[]) { for (char v : (char[]) o) { b.append(c).append("'").append(v).append("'"); c = ", "; } return b.append("]").toString(); }
        if (o instanceof byte[]) { for (byte v : (byte[]) o) { b.append(c).append(v); c = ", "; } return b.append("]").toString(); }
        if (o instanceof Object[]) { for (Object v : (Object[]) o) { b.append(c).append(show(v)); c = ", "; } return b.append("]").toString(); }
        return String.valueOf(o);
    }
    static String esc(String s) { return s == null ? "null" : s.replace("\r", "").replace("\n", "\\n"); }
    static void line(boolean ok, String name, String exp, String act) {
        System.out.println(X + "T" + X + (ok ? "1" : "0") + X + esc(name) + X + esc(exp) + X + esc(act) + X);
        System.out.flush();
    }
    static String ex(Throwable e) { String n = e.toString(); return n.length() > 300 ? n.substring(0, 300) : n; }
    static void eq(String name, Object exp, S s) {
        String e = show(exp), a; boolean ok;
        try { a = show(s.get()); ok = e.equals(a); } catch (Throwable t) { a = ex(t); ok = false; }
        line(ok, name, e, a);
    }
    static void near(String name, double exp, S s) {
        String a; boolean ok;
        try { Object o = s.get(); a = show(o); ok = o instanceof Number && Math.abs(((Number) o).doubleValue() - exp) < 1e-9; } catch (Throwable t) { a = ex(t); ok = false; }
        line(ok, name, String.valueOf(exp), a);
    }
    static void raises(String name, Class<? extends Throwable> c, S s) {
        String a; boolean ok;
        try { a = show(s.get()); ok = false; } catch (Throwable t) { a = ex(t); ok = c.isInstance(t); }
        line(ok, name, c.getName(), a);
    }
}
