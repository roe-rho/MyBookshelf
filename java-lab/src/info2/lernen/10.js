const r = String.raw;
export default {
  titel: { de: 'GUI im Überblick', en: 'GUI overview' }, quelle: 'Klausurrelevant, Einheit 7: GUI',
  inhalt: [
    { bild: { de: 'Ein Fenster ist wie eine <b>Kuchenplatte</b>: Der <code>JFrame</code> ist die Platte, ein <code>JPanel</code> ein Tortenboden, und darauf liegen die einzelnen Stücke: Knöpfe, Texte, Eingabefelder.', en: 'A window is like a <b>cake board</b>: the <code>JFrame</code> is the board, a <code>JPanel</code> a cake layer, and on it sit the single pieces: buttons, labels, text fields.' } },
    { h: { de: 'Bausteine von Swing', en: 'Swing building blocks' } },
    { t: { de: '<table><tr><th>Klasse</th><th>Aufgabe</th></tr><tr><td><code>JFrame</code></td><td>Fenster</td></tr><tr><td><code>JPanel</code></td><td>Container für andere Komponenten</td></tr><tr><td><code>JButton</code></td><td>Knopf</td></tr><tr><td><code>JLabel</code></td><td>Text oder Bild</td></tr><tr><td><code>JTextField</code></td><td>einzeilige Eingabe</td></tr></table><p>Layouts ordnen an: <code>FlowLayout</code> nebeneinander, <code>BorderLayout</code> in fünf Bereichen (Nord, Süd, West, Ost, Mitte).</p>', en: '<table><tr><th>Class</th><th>Job</th></tr><tr><td><code>JFrame</code></td><td>window</td></tr><tr><td><code>JPanel</code></td><td>container for other components</td></tr><tr><td><code>JButton</code></td><td>button</td></tr><tr><td><code>JLabel</code></td><td>text or image</td></tr><tr><td><code>JTextField</code></td><td>single-line input</td></tr></table><p>Layouts arrange things: <code>FlowLayout</code> side by side, <code>BorderLayout</code> in five areas (north, south, west, east, centre).</p>' } },
    { h: { de: 'Ereignisse sind Interfaces', en: 'Events are interfaces' } },
    { t: { de: 'Ein Knopf weiß nicht, was beim Klick passieren soll. Er ruft nur eine Methode aus einem <b>Interface</b> auf (<code>ActionListener</code>), und Sie liefern die Implementierung, oft als Lambda. Echte Swing-Fenster lassen sich im Browser nicht öffnen, das Prinzip zeigt dieses Modell:', en: 'A button does not know what a click should do. It only calls a method from an <b>interface</b> (<code>ActionListener</code>), and you supply the implementation, often as a lambda. Real Swing windows cannot open in a browser, but this model shows the principle:' } },
    { code: { quelle: r`import java.util.*;

interface KlickListener { void geklickt(String quelle); }

class Knopf {
    private final String text;
    private final List<KlickListener> hoerer = new ArrayList<>();
    Knopf(String text) { this.text = text; }
    void addKlickListener(KlickListener k) { hoerer.add(k); }
    void klick() { for (KlickListener k : hoerer) k.geklickt(text); }
}
class Main {
    static int zaehler = 0;
    public static void main(String[] args) {
        Knopf k = new Knopf("Giessen");
        k.addKlickListener(q -> zaehler++);
        k.addKlickListener(q -> System.out.println(q + " Nr. " + zaehler));
        k.klick();
        k.klick();
    }
}`, ausgabe: 'Giessen Nr. 1\nGiessen Nr. 2' } },
    { falle: { de: 'Das Fenster bleibt unsichtbar, solange <code>frame.setVisible(true)</code> fehlt. Und ohne <code>setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)</code> läuft das Programm nach dem Schließen weiter.', en: 'The window stays invisible as long as <code>frame.setVisible(true)</code> is missing. And without <code>setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)</code> the program keeps running after closing.' } }],
  start: r`import java.util.*;

interface KlickListener {
    void geklickt(String quelle);
}

class Knopf {
    private final String text;
    private final List<KlickListener> hoerer = new ArrayList<>();

    Knopf(String text) { this.text = text; }

    void addKlickListener(KlickListener k) { hoerer.add(k); }

    void klick() {
        for (KlickListener k : hoerer) {
            k.geklickt(text);
        }
    }
}

class Main {
    public static void main(String[] args) {
        Knopf backen = new Knopf("Backen");
        backen.addKlickListener(q -> System.out.println(q + ": Ofen an"));
        backen.addKlickListener(q -> System.out.println(q + ": Timer gestartet"));
        backen.klick();
    }
}
`
};
