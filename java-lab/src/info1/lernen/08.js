const r = String.raw;
export default {
  titel: { de: 'Sortieren: Bubble Sort', en: 'Sorting: bubble sort' }, quelle: 'Klausurrelevant, Einheit 9: Sortieren',
  inhalt: [
    { bild: { de: 'Orchideen im Regal nach Größe ordnen, aber immer nur <b>zwei Nachbarn</b> vertauschen. Nach dem ersten Durchgang steht die größte ganz rechts, nach dem zweiten auch die zweitgrößte.', en: 'Arrange orchids on a shelf by height, but only ever swap <b>two neighbours</b>. After the first pass the tallest stands at the far right, after the second pass the second tallest too.' } },
    { h: { de: 'Tauschen braucht eine dritte Schüssel', en: 'Swapping needs a third bowl' } },
    { t: { de: 'Zucker und Salz tauschen die Schüssel nur mit Hilfe einer dritten: <code>int merker = a[i]; a[i] = a[j]; a[j] = merker;</code>. Ohne Hilfsvariable wäre ein Wert verloren.', en: 'Sugar and salt can only swap bowls with the help of a third one: <code>int merker = a[i]; a[i] = a[j]; a[j] = merker;</code>. Without the helper variable one value would be lost.' } },
    { h: { de: 'Der Ablauf', en: 'How it works' } },
    { viz: 'bubble' },
    { t: { de: 'Äußere Schleife: Durchgänge. Innere Schleife: Nachbarn vergleichen, jedes Mal eine Stelle weniger (<code>- i</code>), weil hinten schon alles stimmt. Vergleiche: n · (n - 1) / 2, also O(n²). Absteigend wird es, wenn Sie <code>&gt;</code> durch <code>&lt;</code> ersetzen.', en: 'Outer loop: passes. Inner loop: compare neighbours, one position less each time (<code>- i</code>), because the end is already right. Comparisons: n · (n - 1) / 2, so O(n²). Replace <code>&gt;</code> with <code>&lt;</code> to sort descending.' } },
    { code: { quelle: r`import java.util.Arrays;

class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 8, 4, 1};
        int vergleiche = 0, tausche = 0;
        for (int i = 0; i < a.length - 1; i++) {
            for (int j = 0; j < a.length - 1 - i; j++) {
                vergleiche++;
                if (a[j] > a[j + 1]) {
                    int merker = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = merker;
                    tausche++;
                }
            }
            System.out.println(Arrays.toString(a));
        }
        System.out.println(vergleiche + " Vergleiche, " + tausche + " Tausche");
    }
}`, ausgabe: '[2, 5, 4, 1, 8]\n[2, 4, 1, 5, 8]\n[2, 1, 4, 5, 8]\n[1, 2, 4, 5, 8]\n10 Vergleiche, 7 Tausche' } },
    { falle: { de: 'Innere Grenze <code>j &lt; a.length</code> greift mit <code>a[j + 1]</code> über das Ende hinaus: <code>ArrayIndexOutOfBoundsException</code>. Mit <code>&gt;=</code> statt <code>&gt;</code> tauschen gleiche Werte, die Sortierung ist dann nicht mehr <b>stabil</b>.', en: 'With the inner limit <code>j &lt; a.length</code>, <code>a[j + 1]</code> reaches past the end: <code>ArrayIndexOutOfBoundsException</code>. With <code>&gt;=</code> instead of <code>&gt;</code> equal values swap and the sort is no longer <b>stable</b>.' } },
    { quiz: { quelle: r`class Main {
    public static void main(String[] args) {
        int[] a = {4, 3, 2, 1};
        for (int j = 0; j < a.length - 1; j++) {
            if (a[j] > a[j + 1]) {
                int m = a[j]; a[j] = a[j + 1]; a[j + 1] = m;
            }
        }
        System.out.println("" + a[0] + a[1] + a[2] + a[3]);
    }
}`, antwort: '3214', de: 'Ein einziger Durchgang trägt nur die 4 nach hinten.', en: 'A single pass only carries the 4 to the end.' } }],
  start: r`import java.util.Arrays;

class Main {
    static void bubbleSort(int[] a) {
        boolean getauscht = true;
        for (int i = 0; getauscht && i < a.length - 1; i++) {
            getauscht = false;             // frueher Abbruch, wenn schon sortiert
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int merker = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = merker;
                    getauscht = true;
                }
            }
        }
    }

    public static void main(String[] args) {
        int[] hoehen = {31, 12, 25, 40, 18};
        bubbleSort(hoehen);
        System.out.println(Arrays.toString(hoehen));
    }
}
`
};
