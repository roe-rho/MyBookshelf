export default {
  titel: { de: 'Gießplan für jede Pflanze', en: 'Watering plan for every plant' }, thema: { de: 'Abstrakte Klassen, final', en: 'Abstract classes, final' }, schwer: 2,
  text: {
    de: `<p>Der Wasserbedarf einer Woche wird für alle Pflanzen gleich berechnet. Nur der Bedarf <b>pro Tag</b> hängt von der Art ab.</p>
<ul><li><code>Pflanze</code> ist abstrakt und verlangt von Unterklassen die abstrakte Methode <code>int mlProTag(int grad)</code>.</li><li><code>final int bedarf(int[] grad)</code> in <code>Pflanze</code>: Summe über alle Tage, höchstens <code>MAX</code>. Unterklassen dürfen sie nicht überschreiben.</li><li><code>MAX</code> ist eine Konstante für alle: 1000 ml.</li><li><code>Orchidee</code>: 30 ml, ab 25 Grad 45 ml.</li><li><code>Kaktus</code>: unter 10 Grad nichts, sonst 5 ml.</li><li><code>Farn</code>: 50 ml und 4 ml mehr für jedes Grad <b>über</b> 20.</li></ul>`,
    en: `<p>The water needed for a week is calculated the same way for all plants. Only the need <b>per day</b> depends on the kind.</p>
<ul><li><code>Pflanze</code> is abstract and requires the abstract method <code>int mlProTag(int grad)</code> from its subclasses.</li><li><code>final int bedarf(int[] grad)</code> in <code>Pflanze</code>: sum over all days, at most <code>MAX</code>. Subclasses must not override it.</li><li><code>MAX</code> is one constant for all: 1000 ml.</li><li><code>Orchidee</code>: 30 ml, from 25 degrees on 45 ml.</li><li><code>Kaktus</code>: below 10 degrees nothing, otherwise 5 ml.</li><li><code>Farn</code>: 50 ml and 4 ml more for each degree <b>above</b> 20.</li></ul>` },
  hinweise: [
    { de: '<code>bedarf</code> darf <code>mlProTag</code> aufrufen, obwohl <code>Pflanze</code> die Methode gar nicht ausfüllt. Zur Laufzeit gibt es immer ein echtes Objekt mit einer echten Version.', en: '<code>bedarf</code> may call <code>mlProTag</code> although <code>Pflanze</code> does not fill in the method. At runtime there is always a real object with a real version.' },
    { de: 'Eine abstrakte Methode besteht nur aus dem Kopf und einem Semikolon. Die Klasse muss dann auch <code>abstract</code> sein.', en: 'An abstract method consists only of the header and a semicolon. The class then has to be <code>abstract</code> too.' },
    { de: 'Konstante für alle: <code>static final</code>. Beim Farn sorgt <code>Math.max(0, grad - 20)</code> dafür, dass Kälte nichts abzieht.', en: 'A constant for all: <code>static final</code>. For the fern <code>Math.max(0, grad - 20)</code> makes sure that cold subtracts nothing.' }],
  erkl: [
    { de: 'Von <code>Pflanze</code> selbst gibt es keine Objekte, nur von ihren Unterklassen.', en: 'There are no objects of <code>Pflanze</code> itself, only of its subclasses.' },
    { de: '<code>static</code>: ein Wert für alle. <code>final</code>: unveränderlich. Üblich in Großbuchstaben.', en: '<code>static</code>: one value for all. <code>final</code>: cannot change. Usually in capitals.' },
    { de: 'Nur der Kopf. Jede konkrete Unterklasse muss die Methode ausfüllen, sonst meldet der Compiler einen Fehler.', en: 'Only the header. Every concrete subclass has to fill in the method, otherwise the compiler reports an error.' },
    { de: '<code>final</code> schützt den gemeinsamen Ablauf vor dem Überschreiben.', en: '<code>final</code> protects the common procedure from being overridden.' },
    { de: 'Hier läuft die Version der echten Pflanze.', en: 'The version of the real plant runs here.' },
    { de: 'Unter 20 Grad kommt nichts dazu, es wird aber auch nichts abgezogen.', en: 'Below 20 degrees nothing is added, but nothing is subtracted either.' }],
  komplex: { de: 'Ein Durchlauf durch die Tage.', en: 'One pass through the days.' },
  fallen: [
    { de: 'Eine Klasse kann nicht <code>abstract</code> und <code>final</code> zugleich sein: Das eine verlangt Unterklassen, das andere verbietet sie.', en: 'A class cannot be <code>abstract</code> and <code>final</code> at once: one requires subclasses, the other forbids them.' }]
};
