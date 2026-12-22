const r = String.raw;
export default {
  titel: { de: 'Verkettete Liste und ArrayList', en: 'Linked list and ArrayList' }, quelle: 'Vorlesung 06: Dynamische Datenstrukturen',
  inhalt: [
    { bild: { de: 'Eine <b>verkettete Liste</b> ist eine Reihe Orchideentöpfe, und an jedem Topf hängt ein Zettel mit dem Standort des nächsten. Am letzten steht „Ende“ (<code>null</code>). Wer einen Zettel überschreibt, bevor er ihn abgeschrieben hat, findet den Rest der Reihe nie wieder.', en: 'A <b>linked list</b> is a row of orchid pots, and each pot carries a note with the location of the next one. The last says “end” (<code>null</code>). Overwrite a note before copying it and you never find the rest of the row again.' } },
    { h: { de: 'Array oder Liste?', en: 'Array or list?' } },
    { t: { de: '<table><tr><th></th><th>Array, ArrayList</th><th>verkettete Liste</th></tr><tr><td>Element Nr. i</td><td>sofort, O(1)</td><td>durchlaufen, O(n)</td></tr><tr><td>vorne einfügen</td><td>alles schieben, O(n)</td><td>zwei Zeiger, O(1)</td></tr><tr><td>Größe</td><td>Array fest, ArrayList wächst</td><td>wächst</td></tr><tr><td>Suchen</td><td>O(n)</td><td>O(n)</td></tr></table>', en: '<table><tr><th></th><th>array, ArrayList</th><th>linked list</th></tr><tr><td>element no. i</td><td>at once, O(1)</td><td>walk there, O(n)</td></tr><tr><td>insert at the front</td><td>shift everything, O(n)</td><td>two pointers, O(1)</td></tr><tr><td>size</td><td>array fixed, ArrayList grows</td><td>grows</td></tr><tr><td>search</td><td>O(n)</td><td>O(n)</td></tr></table>' } },
    { h: { de: 'Zeiger umhängen', en: 'Rewiring pointers' } },
    { viz: 'liste' },
    { t: { de: '<b>Löschen:</b> Ein Knoten kennt seinen Vorgänger nicht („hinten keine Augen“). Deshalb beim Durchlaufen den Vorgänger merken oder immer <code>aktuell.naechster</code> prüfen. Sonderfall: Der Kopf selbst wird gelöscht.', en: '<b>Deleting:</b> a node does not know its predecessor (“no eyes in the back”). So remember the predecessor while walking, or always check <code>aktuell.naechster</code>. Special case: the head itself is deleted.' } },
    { code: { quelle: r`class Liste {
    private static class Knoten {
        int daten; Knoten naechster;
        Knoten(int d, Knoten n) { daten = d; naechster = n; }
    }
    private Knoten kopf;

    void add(int d) {
        Knoten neu = new Knoten(d, null);
        if (kopf == null) { kopf = neu; return; }
        Knoten k = kopf;
        while (k.naechster != null) k = k.naechster;
        k.naechster = neu;
    }
    boolean delete(int d) {
        if (kopf == null) return false;
        if (kopf.daten == d) { kopf = kopf.naechster; return true; }
        for (Knoten k = kopf; k.naechster != null; k = k.naechster) {
            if (k.naechster.daten == d) { k.naechster = k.naechster.naechster; return true; }
        }
        return false;
    }
    @Override public String toString() {
        String s = "";
        for (Knoten k = kopf; k != null; k = k.naechster) s += k.daten + " > ";
        return s + "null";
    }
}
class Main {
    public static void main(String[] args) {
        Liste l = new Liste();
        l.add(42); l.add(4711); l.add(7);
        System.out.println(l);
        l.delete(42); l.delete(7);
        System.out.println(l + " " + l.delete(99));
    }
}`, ausgabe: '42 > 4711 > 7 > null\n4711 > null false' } },
    { h: { de: 'ArrayList', en: 'ArrayList' } },
    { t: { de: '<code>ArrayList&lt;Integer&gt; l = new ArrayList&lt;&gt;();</code> In den spitzen Klammern steht eine <b>Klasse</b>, also <code>Integer</code> statt <code>int</code>. Wichtig: <code>add</code>, <code>get(i)</code>, <code>set(i, x)</code>, <code>remove</code>, <code>contains</code>, <code>size()</code>, <code>isEmpty()</code>, <code>clear()</code>. Durchlaufen mit <code>for (int x : l)</code>.', en: '<code>ArrayList&lt;Integer&gt; l = new ArrayList&lt;&gt;();</code> The angle brackets take a <b>class</b>, so <code>Integer</code> instead of <code>int</code>. Important: <code>add</code>, <code>get(i)</code>, <code>set(i, x)</code>, <code>remove</code>, <code>contains</code>, <code>size()</code>, <code>isEmpty()</code>, <code>clear()</code>. Loop with <code>for (int x : l)</code>.' } },
    { falle: { de: 'Während <code>for (x : liste)</code> darf man nicht <code>liste.remove(…)</code> aufrufen: <code>ConcurrentModificationException</code>. Nehmen Sie den <code>Iterator</code> mit <code>it.remove()</code>. Und <code>liste.remove(3)</code> löscht <b>Index</b> 3, nicht die Zahl 3.', en: 'During <code>for (x : liste)</code> you must not call <code>liste.remove(…)</code>: <code>ConcurrentModificationException</code>. Use the <code>Iterator</code> with <code>it.remove()</code>. And <code>liste.remove(3)</code> deletes <b>index</b> 3, not the number 3.' } },
    { quiz: { quelle: r`import java.util.ArrayList;
class Main {
    public static void main(String[] args) {
        ArrayList<Integer> l = new ArrayList<>();
        l.add(3); l.add(1); l.add(2); l.add(1);
        l.remove(1);
        l.remove(Integer.valueOf(1));
        System.out.println(l);
    }
}`, antwort: '[3, 2]', de: '<code>remove(1)</code> löscht Index 1, übrig bleibt [3, 2, 1]. <code>remove(Integer.valueOf(1))</code> löscht den Wert 1.', en: '<code>remove(1)</code> deletes index 1, leaving [3, 2, 1]. <code>remove(Integer.valueOf(1))</code> deletes the value 1.' } }],
  start: r`import java.util.ArrayList;
import java.util.Iterator;

class Main {
    public static void main(String[] args) {
        ArrayList<String> regal = new ArrayList<>();
        regal.add("Vanda");
        regal.add("Cattleya");
        regal.add("Vanda");
        regal.add("Vanille");

        // sicher loeschen waehrend des Durchlaufens
        Iterator<String> it = regal.iterator();
        while (it.hasNext()) {
            if (it.next().equals("Vanda")) {
                it.remove();
            }
        }
        System.out.println(regal + " " + regal.size());
        System.out.println(regal.contains("Vanille"));
    }
}
`
};
