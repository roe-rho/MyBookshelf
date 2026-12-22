const r = String.raw;
export default {
  titel: { de: 'Zeichen, Strings und Arrays', en: 'Characters, strings and arrays' }, quelle: 'Vorlesung 04: Zeichenketten und Arrays',
  inhalt: [
    { bild: { de: 'Eine Objektvariable ist ein <b>Namensschild mit einer Schnur zum Blumentopf</b>, nicht der Topf selbst. <code>b = a</code> bindet ein zweites Schild an denselben Topf. Wer über Schild b gießt, gießt auch die Pflanze von a.', en: 'An object variable is a <b>name tag with a string tied to a flower pot</b>, not the pot itself. <code>b = a</code> ties a second tag to the same pot. Watering via tag b also waters the plant of a.' } },
    { h: { de: 'Wert oder Referenz', en: 'Value or reference' } },
    { t: { de: 'Primitive Werte (<code>int</code>, <code>char</code>, …) liegen direkt in der Variablen. Bei Objekten (Arrays, Strings) liegt in der Variablen nur die <b>Adresse</b>, das Objekt selbst liegt an einer anderen Stelle im Speicher.', en: 'Primitive values (<code>int</code>, <code>char</code>, …) sit directly in the variable. For objects (arrays, strings) the variable only holds the <b>address</b>, the object itself lies elsewhere in memory.' } },
    { viz: 'alias' },
    { t: { de: '<table><tr><th></th><th>primitiv</th><th>Objekt</th></tr><tr><td><code>a = b</code></td><td>kopiert den Wert</td><td>kopiert die Adresse</td></tr><tr><td><code>a == b</code></td><td>vergleicht Werte</td><td>vergleicht Adressen</td></tr><tr><td><code>a.equals(b)</code></td><td>gibt es nicht</td><td>vergleicht den Inhalt (bei String)</td></tr></table>', en: '<table><tr><th></th><th>primitive</th><th>object</th></tr><tr><td><code>a = b</code></td><td>copies the value</td><td>copies the address</td></tr><tr><td><code>a == b</code></td><td>compares values</td><td>compares addresses</td></tr><tr><td><code>a.equals(b)</code></td><td>does not exist</td><td>compares the content (for String)</td></tr></table>' } },
    { h: { de: 'Arrays: das Muffinblech', en: 'Arrays: the muffin tray' } },
    { t: { de: 'Ein Array hat eine <b>feste</b> Anzahl Mulden, nummeriert ab 0. <code>new int[4]</code> hat die Indizes 0 bis 3 und ist mit 0 gefüllt (<code>false</code> bei boolean, <code>null</code> bei Objekten). <code>.length</code> hat bei Arrays keine Klammern, <code>s.length()</code> beim String schon. Ein 2D-Array ist ein Array aus Arrays: <code>m[zeile][spalte]</code>.', en: 'An array has a <b>fixed</b> number of wells, numbered from 0. <code>new int[4]</code> has the indexes 0 to 3 and is filled with 0 (<code>false</code> for boolean, <code>null</code> for objects). <code>.length</code> has no parentheses for arrays, <code>s.length()</code> for strings does. A 2D array is an array of arrays: <code>m[row][column]</code>.' } },
    { h: { de: 'Elemente verschieben', en: 'Shifting elements' } },
    { t: { de: 'Löschen und Einfügen im Array heißt schieben. Verbrannte Muffins (0) sollen weg, die guten rücken auf. Zwei Indizes reichen: <code>lese</code> läuft voran, <code>schreibe</code> bleibt am nächsten freien Platz.', en: 'Deleting and inserting in an array means shifting. Burnt muffins (0) must go, the good ones close up. Two indexes are enough: <code>lese</code> (read) runs ahead, <code>schreibe</code> (write) stays at the next free place.' } },
    { viz: 'arrayshift' },
    { h: { de: 'char und String', en: 'char and String' } },
    { code: { quelle: r`class Main {
    public static void main(String[] args) {
        char c = 'A';
        c++;                                  // bleibt char
        System.out.println(c);
        System.out.println(c + 1);            // char + int = int
        System.out.println((char) (c + 1));   // Cast zurueck

        char[] firma = {'I', 'B', 'M'};
        for (int i = 0; i < firma.length; i++) {
            firma[i]--;
        }
        System.out.println(firma);

        String s = "Orchidee";
        System.out.println(s.length() + " " + s.charAt(0) + " " + s.indexOf("i") + " " + s.substring(0, 3));
    }
}`, ausgabe: 'B\n67\nC\nHAL\n8 O 4 Orc' } },
    { falle: { de: '<code>s.toLowerCase();</code> allein ändert <code>s</code> nicht, sondern liefert einen neuen String. Richtig ist <code>s = s.toLowerCase();</code>. Und <code>==</code> vergleicht bei Strings nur die Adressen, also für den Inhalt immer <code>equals</code>.', en: '<code>s.toLowerCase();</code> alone does not change <code>s</code>, it returns a new string. <code>s = s.toLowerCase();</code> is right. And <code>==</code> on strings only compares the addresses, so always use <code>equals</code> for the content.' } },
    { quiz: { quelle: r`class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;
        b[0] = 9;
        b = new int[]{7, 7, 7};
        b[1] = 0;
        System.out.println(a[0] + "" + a[1] + a[2]);
    }
}`, antwort: '923', de: '<code>b[0] = 9</code> trifft das gemeinsame Array. Danach zeigt b auf ein neues Array, a merkt nichts mehr davon.', en: '<code>b[0] = 9</code> hits the shared array. After that b points to a new array and a is no longer affected.' } }],
  start: r`import java.util.Arrays;

class Main {
    public static void main(String[] args) {
        int[] a = {5, 0, 7, 0, 9};
        int schreibe = 0;
        for (int lese = 0; lese < a.length; lese++) {
            if (a[lese] != 0) {
                a[schreibe] = a[lese];
                schreibe++;
            }
        }
        // Rest mit 0 auffuellen
        while (schreibe < a.length) {
            a[schreibe] = 0;
            schreibe++;
        }
        System.out.println(Arrays.toString(a));

        String x = "Vanille";
        String y = new String("Vanille");
        System.out.println((x == y) + " " + x.equals(y));
    }
}
`
};
