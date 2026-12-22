import java.io.*; import java.net.*; import java.nio.charset.StandardCharsets; import java.nio.file.*; import java.util.*; import javax.tools.*;
/** Compiles and runs many small programs in one JVM. Job = folder with Main.java and main.txt; writes result.txt (status) and out.txt. */
public class Jvm {
    public static void main(String[] a) throws Exception {
        Locale.setDefault(Locale.ENGLISH); JavaCompiler jc = ToolProvider.getSystemJavaCompiler(); PrintStream real = System.out; InputStream realIn = System.in;
        File[] jobs = new File(a[0]).listFiles(File::isDirectory); Arrays.sort(jobs);
        for (File j : jobs) {
            Path d = j.toPath(); Files.createDirectories(d.resolve("cls"));
            DiagnosticCollector<JavaFileObject> dc = new DiagnosticCollector<>();
            StandardJavaFileManager fm = jc.getStandardFileManager(dc, Locale.ENGLISH, StandardCharsets.UTF_8);
            boolean ok = jc.getTask(null, fm, dc, List.of("-d", d.resolve("cls").toString(), "-Xlint:none", "-proc:none"), null, fm.getJavaFileObjects(d.resolve("Main.java"))).call();
            StringBuilder s = new StringBuilder();
            if (!ok) { s.append("COMPILE\n"); for (var x : dc.getDiagnostics()) if (x.getKind() == Diagnostic.Kind.ERROR) s.append(x.getLineNumber()).append(": ").append(x.getMessage(Locale.ENGLISH).replace('\n', ' ')).append('\n'); Files.writeString(d.resolve("result.txt"), s); continue; }
            ByteArrayOutputStream bo = new ByteArrayOutputStream(); PrintStream ps = new PrintStream(bo, true, "UTF-8"); System.setOut(ps);
            Path in = d.resolve("in.txt"); System.setIn(new ByteArrayInputStream(Files.exists(in) ? Files.readAllBytes(in) : new byte[0]));
            Throwable[] err = new Throwable[1]; String mc = Files.readString(d.resolve("main.txt")).trim();
            URLClassLoader cl = new URLClassLoader(new URL[]{d.resolve("cls").toUri().toURL()}, null);
            Thread t = new Thread(null, () -> { try { var m = cl.loadClass(mc).getDeclaredMethod("main", String[].class); m.setAccessible(true); m.invoke(null, (Object) new String[0]); } catch (java.lang.reflect.InvocationTargetException e) { err[0] = e.getCause(); } catch (Throwable e) { err[0] = e; } }, "job", 1 << 19);
            t.setDaemon(true); long t0 = System.currentTimeMillis(); t.start(); t.join(20000);
            System.setOut(real);
            if (t.isAlive()) s.append("TIMEOUT\n"); else if (err[0] != null) s.append("THROW\n").append(err[0]).append('\n'); else s.append("OK\n");
            s.append(System.currentTimeMillis() - t0).append(" ms\n");
            Files.writeString(d.resolve("result.txt"), s); Files.write(d.resolve("out.txt"), bo.toByteArray());
        }
        System.exit(0);
    }
}
