const r = String.raw;
export default {
  titel: { de: 'Rekursion', en: 'Recursion' }, quelle: 'Klausurrelevant, Einheit 10: Rekursion',
  inhalt: [
    { bild: { de: '<b>Sauerteig</b>: Den Ansatz von heute macht man aus dem Ansatz von gestern, den aus dem von vorgestern, und so weiter. Irgendwann stand am Anfang nur Mehl und Wasser. Das ist der <b>Basisfall</b>. Ohne ihn würde man ewig zurückfragen.', en: '<b>Sourdough</b>: today’s starter is made from yesterday’s, that one from the day before, and so on. At the very beginning there was only flour and water. That is the <b>base case</b>. Without it you would keep asking backwards forever.' } },
    { h: { de: 'Zwei Zutaten', en: 'Two ingredients' } },
    { t: { de: '<ol><li><b>Basisfall:</b> direkt lösbar, kein weiterer Aufruf.</li><li><b>Rekursiver Fall:</b> Aufruf mit einem <b>kleineren</b> Problem, das den Basisfall sicher erreicht.</li></ol>', en: '<ol><li><b>Base case:</b> solved directly, no further call.</li><li><b>Recursive case:</b> a call with a <b>smaller</b> problem that is guaranteed to reach the base case.</li></ol>' } },
    { h: { de: 'Aufruf für Aufruf', en: 'Call by call' } },
    { t: { de: 'Jeder Aufruf hat seine eigenen Variablen und wartet auf den nächsten. Das ist wie eine <b>Treppe</b>: mit jedem Aufruf eine Stufe tiefer bis zum Basisfall, dann mit den Ergebnissen Stufe für Stufe zurück nach oben.', en: 'Every call has its own variables and waits for the next one. It is like a <b>staircase</b>: one step down with every call until the base case, then back up step by step with the results.' } },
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
    { falle: { de: 'Fehlt der Basisfall oder wird er übersprungen (<code>n == 0</code> bei Start mit -1), ruft sich die Methode immer weiter auf, bis das Programm abbricht. Sicherer ist <code>n &lt;= 0</code>. Und <code>fakultaet(13)</code> ist größer als der größte <code>int</code>.', en: 'If the base case is missing or skipped (<code>n == 0</code> when starting at -1), the method keeps calling itself until the program aborts. <code>n &lt;= 0</code> is safer. And <code>fakultaet(13)</code> is larger than the largest <code>int</code>.' } },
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
    static int summe(int n) {
        System.out.println("summe(" + n + ") startet");
        if (n <= 1) {
            return n;
        }
        int rest = summe(n - 1);
        System.out.println("summe(" + n + ") = " + n + " + " + rest);
        return n + rest;
    }

    public static void main(String[] args) {
        System.out.println(summe(4));
    }
}
`
};
