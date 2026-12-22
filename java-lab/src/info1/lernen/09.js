const r = String.raw;
export default {
  titel: { de: 'Rekursion', en: 'Recursion' }, quelle: 'Klausurrelevant, Einheit 10: Rekursion',
  inhalt: [
    { bild: { de: '<b>Sauerteig</b>: Den Ansatz von heute macht man aus dem Ansatz von gestern, den aus dem von vorgestern, und so weiter. Irgendwann stand am Anfang nur Mehl und Wasser. Das ist der <b>Basisfall</b>. Ohne ihn würde man ewig zurückfragen.', en: '<b>Sourdough</b>: today’s starter is made from yesterday’s, that one from the day before, and so on. At the very beginning there was only flour and water. That is the <b>base case</b>. Without it you would keep asking backwards forever.' } },
    { h: { de: 'Zwei Zutaten', en: 'Two ingredients' } },
    { t: { de: '<ol><li><b>Basisfall:</b> direkt lösbar, kein weiterer Aufruf.</li><li><b>Rekursiver Fall:</b> Aufruf mit einem <b>kleineren</b> Problem, das den Basisfall sicher erreicht.</li></ol>', en: '<ol><li><b>Base case:</b> solved directly, no further call.</li><li><b>Recursive case:</b> a call with a <b>smaller</b> problem that is guaranteed to reach the base case.</li></ol>' } },
    { h: { de: 'Der Aufrufstapel', en: 'The call stack' } },
    { t: { de: 'Jeder Aufruf bekommt einen eigenen Rahmen mit eigenen Variablen. Wie bei einer <b>Etagentorte</b> kommt jeder neue Boden oben drauf, und nur der oberste kann wieder herunter.', en: 'Every call gets its own frame with its own variables. As with a <b>tiered cake</b>, each new tier goes on top, and only the top one can come off again.' } },
    { viz: 'rekursion' },
    { code: { quelle: r`class Main {
    static int fakultaet(int n) {
        if (n <= 1) return 1;
        return n * fakultaet(n - 1);
    }
    static void vorher(int n) {
        if (n == 0) return;
        System.out.print(n + " ");
        vorher(n - 1);
    }
    static void nachher(int n) {
        if (n == 0) return;
        nachher(n - 1);
        System.out.print(n + " ");
    }
    public static void main(String[] args) {
        System.out.println(fakultaet(5));
        vorher(3);
        nachher(3);
        System.out.println();
    }
}`, ausgabe: '120\n3 2 1 1 2 3 ' } },
    { t: { de: 'Steht die Ausgabe <b>vor</b> dem Aufruf, passiert sie beim Hinabsteigen. Steht sie <b>danach</b>, erst beim Zurückkehren, also in umgekehrter Reihenfolge.', en: 'If the output comes <b>before</b> the call, it happens on the way down. If it comes <b>after</b>, it happens on the way back, so in reverse order.' } },
    { falle: { de: 'Fehlt der Basisfall oder wird er übersprungen (<code>n == 0</code> bei Start mit -1), endet das Programm mit <code>StackOverflowError</code>. Sicherer ist <code>n &lt;= 0</code>. Und <code>fakultaet(13)</code> läuft in <code>int</code> bereits über.', en: 'If the base case is missing or skipped (<code>n == 0</code> when starting at -1), the program ends with a <code>StackOverflowError</code>. <code>n &lt;= 0</code> is safer. And <code>fakultaet(13)</code> already overflows an <code>int</code>.' } },
    { quiz: { quelle: r`class Main {
    static int f(int n) {
        if (n < 2) return n;
        return f(n / 2) + n % 2;
    }
    public static void main(String[] args) {
        System.out.println(f(13));
    }
}`, antwort: '3', de: 'f(13) = f(6) + 1, f(6) = f(3) + 0, f(3) = f(1) + 1, f(1) = 1. Zusammen 3: die Anzahl der Einsen in 13 = 1101₂.', en: 'f(13) = f(6) + 1, f(6) = f(3) + 0, f(3) = f(1) + 1, f(1) = 1. Together 3: the number of ones in 13 = 1101₂.' } }],
  start: r`class Main {
    static int tiefe = 0;

    static int summe(int n) {
        System.out.println("  ".repeat(tiefe) + "summe(" + n + ")");
        if (n <= 1) {
            return n;
        }
        tiefe++;
        int rest = summe(n - 1);
        tiefe--;
        System.out.println("  ".repeat(tiefe) + n + " + " + rest);
        return n + rest;
    }

    public static void main(String[] args) {
        System.out.println(summe(4));
    }
}
`
};
