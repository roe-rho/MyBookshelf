export default {
  art: 'fehler', titel: { de: 'Fehlersuche: Compiler, Laufzeit oder korrekt?', en: 'Bug hunt: compiler, runtime or correct?' }, thema: { de: 'Klassen, Vererbung, ArrayList', en: 'Classes, inheritance, ArrayList' }, minuten: 20, punkte: 18,
  text: {
    de: '<p><b>Teil a (10 Punkte):</b> Zu den unten gezeigten Klassen gibt es zehn Schnipsel. Jeder steht für sich allein in einer statischen Methode einer anderen Klasse. Entscheiden Sie: Meldet der <b>Compiler</b> einen Fehler, bricht das Programm zur <b>Laufzeit</b> ab, oder ist es <b>korrekt</b>?</p><p><b>Teil b (8 Punkte):</b> Die Klassen <code>Samentuete</code> und <code>Samenkiste</code> im Editor lassen sich übersetzen, arbeiten aber falsch. Finden und beheben Sie alle Fehler. Die Kommentare sind die Spezifikation.</p>',
    en: '<p><b>Part a (10 points):</b> There are ten snippets for the classes shown below. Each stands on its own inside a static method of another class. Decide: does the <b>compiler</b> report an error, does the program abort at <b>runtime</b>, or is it <b>correct</b>?</p><p><b>Part b (8 points):</b> The classes <code>Samentuete</code> and <code>Samenkiste</code> in the editor compile but work wrongly. Find and fix all bugs. The comments are the specification.</p><p class="note">Comments, translated: every packet has its own kind; a negative count becomes 0. Sum of the seeds of this kind. Removes all empty packets and returns how many there were. Packet with the most seeds (the first one for ties), null for an empty box. A copy: whoever changes it does not change the box.</p>' },
  hinweise: [
    { de: 'Fragen Sie zuerst: Was weiß der Compiler? Er kennt nur die Typen der Variablen, nicht die Objekte darin.', en: 'Ask first: what does the compiler know? It only knows the types of the variables, not the objects in them.' },
    { de: 'Teil b: Prüfen Sie zuerst die Attribute. Gehört jedes davon wirklich dem einzelnen Objekt? Kommt im Konstruktor jeder Wert an?', en: 'Part b: check the attributes first. Does each of them really belong to the single object? Does every value arrive in the constructor?' },
    { de: 'Teil b: Texte vergleichen, Entfernen beim Durchlaufen, Gleichstand beim Maximum und die Herausgabe der eigenen Liste sind vier klassische Fallen.', en: 'Part b: comparing texts, removing while looping, ties for the maximum and handing out your own list are four classic traps.' }],
  punkteCode: 8,
  klassen: `import java.util.*;

interface Giessbar {
    void giesse(int ml);
}

abstract class Pflanze implements Giessbar {
    private String name;
    private int wasser;

    Pflanze(String name) { this.name = name; }

    @Override
    public void giesse(int ml) { wasser += ml; }

    abstract int bedarf();
}

class Farn extends Pflanze {
    Farn(String name) { super(name); }

    @Override
    int bedarf() { return 50; }
}

final class Orchidee extends Pflanze {
    private boolean blueht;

    Orchidee(String name) { super(name); }

    @Override
    int bedarf() { return 30; }

    void bluehe() { blueht = true; }
}

class TrockenException extends Exception { }`,
  schnipsel: [
    { code: 'Pflanze p = new Pflanze("Vanda");', art: 'C', de: 'Von einer abstrakten Klasse kann man kein Objekt erzeugen.', en: 'You cannot create an object of an abstract class.' },
    { code: `Pflanze p = new Orchidee("Vanda");
p.bluehe();`, art: 'C', de: 'Für den Compiler zählt der Typ der Variablen, und <code>Pflanze</code> kennt <code>bluehe()</code> nicht.', en: 'For the compiler the type of the variable counts, and <code>Pflanze</code> does not know <code>bluehe()</code>.' },
    { code: `Pflanze p = new Farn("Fips");
Orchidee o = (Orchidee) p;
o.bluehe();`, art: 'L', de: '<code>ClassCastException</code>: Der Cast ist erlaubt, weil eine <code>Pflanze</code> eine Orchidee sein <b>könnte</b>. Hier ist sie es nicht.', en: '<code>ClassCastException</code>: the cast is allowed because a <code>Pflanze</code> <b>could</b> be an Orchidee. Here it is not.' },
    { code: `Giessbar g = new Farn("Fips");
g.giesse(100);`, art: 'OK', de: '<code>Farn</code> erbt das Interface von <code>Pflanze</code>, und <code>giesse</code> steht im Interface.', en: '<code>Farn</code> inherits the interface from <code>Pflanze</code>, and <code>giesse</code> is in the interface.' },
    { code: 'Farn f = new Farn();', art: 'C', de: 'Den Standardkonstruktor gibt es nur, wenn man selbst keinen schreibt.', en: 'The default constructor only exists if you write none yourself.' },
    { code: `class Vanda extends Orchidee {
    Vanda() { super("Vanda"); }
}`, art: 'C', de: '<code>Orchidee</code> ist <code>final</code>, von ihr darf niemand erben.', en: '<code>Orchidee</code> is <code>final</code>, nobody may inherit from it.' },
    { code: `Pflanze[] regal = new Pflanze[3];
regal[0] = new Farn("Fips");
System.out.println(regal[1].bedarf());`, art: 'L', de: '<code>NullPointerException</code>: Das Array ist da (und erlaubt, es ist ja kein Pflanzenobjekt), aber auf Platz 1 steht noch <code>null</code>.', en: '<code>NullPointerException</code>: the array exists (and is allowed, since it is no plant object), but place 1 still holds <code>null</code>.' },
    { code: `ArrayList<Pflanze> beet = new ArrayList<>();
beet.add(new Farn("Fips"));
beet.add(new Orchidee("Vanda"));
Pflanze p = beet.get(beet.size());`, art: 'L', de: '<code>IndexOutOfBoundsException</code>: Bei zwei Elementen sind nur 0 und 1 gültig.', en: '<code>IndexOutOfBoundsException</code>: with two elements only 0 and 1 are valid.' },
    { code: `Pflanze p = null;
if (p instanceof Orchidee) {
    ((Orchidee) p).bluehe();
}
System.out.println("fertig");`, art: 'OK', de: '<code>null instanceof …</code> ist immer <code>false</code>. Der Cast wird nie erreicht.', en: '<code>null instanceof …</code> is always <code>false</code>. The cast is never reached.' },
    { code: `int wasser = 0;
if (wasser == 0) {
    throw new TrockenException();
}`, art: 'C', de: 'Eine geprüfte Exception muss man fangen oder mit <code>throws</code> ankündigen. Beides fehlt.', en: 'A checked exception has to be caught or announced with <code>throws</code>. Both are missing.' }],
  erkl: [
    { de: 'Fehler 1: Mit <code>static</code> teilen sich alle Tüten eine einzige Sorte.', en: 'Bug 1: with <code>static</code> all packets share a single kind.' },
    { de: 'Fehler 2: Ohne <code>this.</code> bekam der Parameter seinen eigenen Wert. Das Attribut blieb 0.', en: 'Bug 2: without <code>this.</code> the parameter got its own value. The attribute stayed 0.' },
    { de: 'Fehler 3 und 4: Texte vergleicht man mit <code>equals</code>, und <code>=</code> überschrieb die bisherige Summe.', en: 'Bugs 3 and 4: texts are compared with <code>equals</code>, and <code>=</code> overwrote the sum so far.' },
    { de: 'Fehler 5: Vorwärts wurde nach jedem Entfernen ein Element übersprungen.', en: 'Bug 5: going forwards skipped one element after each removal.' },
    { de: 'Fehler 6: <code>get(0)</code> bei leerer Liste wirft eine <code>IndexOutOfBoundsException</code>.', en: 'Bug 6: <code>get(0)</code> on an empty list throws an <code>IndexOutOfBoundsException</code>.' },
    { de: 'Fehler 7: <code>&gt;=</code> lieferte bei Gleichstand die letzte statt die erste Tüte.', en: 'Bug 7: for ties <code>&gt;=</code> gave the last instead of the first packet.' },
    { de: 'Fehler 8: Die eigene Liste wurde herausgegeben. Jeder konnte sie leeren.', en: 'Bug 8: the internal list was handed out. Anybody could empty it.' }],
  komplex: { de: 'Jede Methode: ein Durchlauf durch die Kiste.', en: 'Every method: one pass through the box.' },
  fallen: [
    { de: '<code>ArrayList&lt;Samentuete&gt; kopie = tueten;</code> ist keine Kopie, sondern ein zweiter Name für dieselbe Liste.', en: '<code>ArrayList&lt;Samentuete&gt; kopie = tueten;</code> is not a copy but a second name for the same list.' }]
};
