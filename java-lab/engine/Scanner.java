package jlab;
import java.util.NoSuchElementException;
/** Small stand-in for java.util.Scanner, which the built-in engine does not ship. */
public final class Scanner implements AutoCloseable {
    private String buf = "";
    private int pos = 0;
    private java.io.InputStream in;
    public Scanner(java.io.InputStream in) { if (in == null) throw new NullPointerException("source"); this.in = in; }
    public Scanner(String text) { this.buf = text; }
    private void fill() {
        if (in == null) return;
        try {
            java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream(); int b;
            while ((b = in.read()) >= 0) o.write(b);
            buf = buf + new String(o.toByteArray(), "UTF-8");
        } catch (java.io.IOException e) { throw new IllegalStateException(e); }
        in = null;
    }
    private int skip() { fill(); int p = pos; while (p < buf.length() && Character.isWhitespace(buf.charAt(p))) p++; return p; }
    private String peek() { int p = skip(), q = p; while (q < buf.length() && !Character.isWhitespace(buf.charAt(q))) q++; return p == q ? null : buf.substring(p, q); }
    private void eat(String t) { pos = skip() + t.length(); }
    public boolean hasNext() { return peek() != null; }
    public String next() { String t = peek(); if (t == null) throw new NoSuchElementException(); eat(t); return t; }
    public boolean hasNextLine() { fill(); return pos < buf.length(); }
    public String nextLine() {
        fill(); if (pos >= buf.length()) throw new NoSuchElementException("No line found");
        int e = buf.indexOf('\n', pos); String l = e < 0 ? buf.substring(pos) : buf.substring(pos, e); pos = e < 0 ? buf.length() : e + 1;
        return l.endsWith("\r") ? l.substring(0, l.length() - 1) : l;
    }
    private String need() { String t = peek(); if (t == null) throw new NoSuchElementException(); return t; }
    private static InputMismatchException bad(String t) { return new InputMismatchException("For input string: \"" + t + "\""); }
    public int nextInt() { String t = need(); try { int v = Integer.parseInt(t); eat(t); return v; } catch (NumberFormatException e) { throw bad(t); } }
    public long nextLong() { String t = need(); try { long v = Long.parseLong(t); eat(t); return v; } catch (NumberFormatException e) { throw bad(t); } }
    public double nextDouble() { String t = need(); try { double v = Double.parseDouble(t); eat(t); return v; } catch (NumberFormatException e) { throw bad(t); } }
    public boolean nextBoolean() { String t = need(); if (t.equalsIgnoreCase("true")) { eat(t); return true; } if (t.equalsIgnoreCase("false")) { eat(t); return false; } throw bad(t); }
    public boolean hasNextInt() { String t = peek(); if (t == null) return false; try { Integer.parseInt(t); return true; } catch (NumberFormatException e) { return false; } }
    public boolean hasNextDouble() { String t = peek(); if (t == null) return false; try { Double.parseDouble(t); return true; } catch (NumberFormatException e) { return false; } }
    public boolean hasNextBoolean() { String t = peek(); return t != null && (t.equalsIgnoreCase("true") || t.equalsIgnoreCase("false")); }
    public void close() { }
}
