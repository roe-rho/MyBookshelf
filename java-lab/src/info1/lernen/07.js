const r = String.raw;
export default {
  titel: { de: 'Suchen: linear und binär', en: 'Searching: linear and binary' }, quelle: 'Vorlesung 08: Suchen',
  inhalt: [
    { bild: { de: 'Orchideen stehen nach <b>Höhe sortiert</b> im Regal. Um die 42 cm hohe zu finden, schaut man in die Mitte: zu klein? Dann ist die ganze linke Hälfte erledigt. Unsortiert müsste man jede einzeln messen.', en: 'Orchids stand on the shelf <b>sorted by height</b>. To find the 42 cm one you look in the middle: too small? Then the whole left half is done. Unsorted, you would have to measure every single one.' } },
    { h: { de: 'Lineare Suche', en: 'Linear search' } },
    { t: { de: 'Ein Element nach dem anderen prüfen. Beim ersten Treffer <code>return i</code>, nach der Schleife <code>return -1</code>. Funktioniert immer, braucht im schlechtesten Fall n Vergleiche: O(n).', en: 'Check one element after the other. On the first hit <code>return i</code>, after the loop <code>return -1</code>. Always works, needs n comparisons in the worst case: O(n).' } },
    { h: { de: 'Binäre Suche', en: 'Binary search' } },
    { t: { de: '<b>Voraussetzung: sortiert.</b> Linke Grenze 0, rechte n - 1. Solange <code>links &lt;= rechts</code>: Mitte prüfen, dann <code>links = mitte + 1</code> oder <code>rechts = mitte - 1</code>. Überkreuzen sich die Grenzen, gibt es den Wert nicht. Probieren Sie 42, 28 und 27.', en: '<b>Requirement: sorted.</b> Left limit 0, right limit n - 1. While <code>links &lt;= rechts</code>: check the middle, then <code>links = mitte + 1</code> or <code>rechts = mitte - 1</code>. If the limits cross, the value does not exist. Try 42, 28 and 27.' } },
    { viz: 'binsuche' },
    { t: { de: 'Höchstens ⌊log₂ n⌋ + 1 Vergleiche. Für 83,6 Millionen Einträge sind das nur 27, linear wären es im schlechtesten Fall 83,6 Millionen.', en: 'At most ⌊log₂ n⌋ + 1 comparisons. For 83.6 million entries that is only 27, a linear search needs up to 83.6 million.' } },
    { code: { quelle: r`class Main {
    static int suche(int[] a, int key) {
        int links = 0, rechts = a.length - 1, schritte = 0;
        while (links <= rechts) {
            schritte++;
            int mitte = links + (rechts - links) / 2;
            if (a[mitte] == key) {
                System.out.println(key + " in " + schritte + " Schritten");
                return mitte;
            }
            if (key > a[mitte]) links = mitte + 1;
            else rechts = mitte - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] a = {4, 8, 13, 18, 24, 28, 33, 40, 42, 49};
        System.out.println(suche(a, 42));
        System.out.println(suche(a, 28));
        System.out.println(suche(a, 27));
    }
}`, ausgabe: '42 in 3 Schritten\n8\n28 in 3 Schritten\n5\n-1' } },
    { falle: { de: '<code>links = mitte</code> statt <code>mitte + 1</code> führt zur Endlosschleife. Und <code>(links + rechts) / 2</code> kann bei riesigen Arrays überlaufen, <code>links + (rechts - links) / 2</code> nicht.', en: '<code>links = mitte</code> instead of <code>mitte + 1</code> causes an endless loop. And <code>(links + rechts) / 2</code> can overflow for huge arrays, <code>links + (rechts - links) / 2</code> cannot.' } },
    { quiz: { quelle: r`class Main {
    public static void main(String[] args) {
        int n = 1000, schritte = 0;
        while (n > 0) {
            n /= 2;
            schritte++;
        }
        System.out.println(schritte);
    }
}`, antwort: '10', de: '1000, 500, 250, 125, 62, 31, 15, 7, 3, 1: zehn Halbierungen bis 0. Das ist ⌊log₂ 1000⌋ + 1 = 9 + 1.', en: '1000, 500, 250, 125, 62, 31, 15, 7, 3, 1: ten halvings until 0. That is ⌊log₂ 1000⌋ + 1 = 9 + 1.' } }],
  start: r`class Main {
    /** Index des ersten Vorkommens, sonst -1. */
    static int findeErsten(int schluessel, int[] suchraum) {
        for (int i = 0; i < suchraum.length; i++) {
            if (suchraum[i] == schluessel) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] suchraum = {3, 6, 2, 1, 2, 5, 4};
        System.out.println(findeErsten(2, suchraum));
        System.out.println(findeErsten(42, suchraum));
        // Aendern Sie die Methode so, dass sie den LETZTEN Index liefert.
    }
}
`
};
