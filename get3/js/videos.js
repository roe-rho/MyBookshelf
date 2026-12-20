// Kuratierte Videos. Jede ID wurde am 21.12.2026 über den oEmbed-Endpunkt von YouTube
// geprüft; Titel und Kanal stammen von dort. Videos, die nicht prüfbar oder nicht
// einbettbar waren, sind nicht enthalten.
export const VIDEOS = [
  {
    topic: 'Laden und Entladen, Zeitkonstante τ', lesson: 'stetig',
    items: [
      { id: 'iuXZXKOAkUI', title: 'Ladekurve Kondensator erklärt | Kapazität, Widerstand, Zeitkonstante', ch: 'Christian Martin | Elektrotechnik mit Gefühl', why: 'Ruhige Herleitung der Ladekurve und was τ anschaulich bedeutet.' },
      { id: 'M5nib8THZiE', title: 'Entladekurve Kondensator erklärt | Kapazität, Widerstand, Zeitkonstante', ch: 'Christian Martin | Elektrotechnik mit Gefühl', why: 'Gegenstück zum Laden: gleiche e-Funktion, anderer Endwert.' },
      { id: 'etOEnohDkYw', title: 'Kondensator im Gleichstromkreis: Ladezeit und Zeitkonstante Tau erklärt', ch: '#Sogeht by Sven Stemmler', why: 'Kurz und praktisch: 1τ, 3τ, 5τ als Faustregeln.' },
    ],
  },
  {
    topic: 'Spule ein- und ausschalten', lesson: 'stetig',
    items: [
      { id: 'AuJaOK4c6pc', title: '#Selbstinduktion an einer #Spule beim Einschalten und Ausschalten', ch: 'WebPhysik', why: 'Warum der Spulenstrom nicht springen kann (Lenz), mit Experiment.' },
      { id: 'FGjoEKe85w4', title: 'Entladevorgang einer Spule, Ausschaltvorgang, Strom und Spannung | Gleichstromtechnik #19', ch: 'Elektrotechnik einfach erklärt', why: 'Spannungsumkehr beim Ausschalten; passt zur Spannungsspitze in der Simulation.' },
      { id: '2SRNwWS0qKE', title: 'Ausführliche Lösung der Aufgabe 164 zum Einschalten und Ausschalten einer Spule', ch: 'Mathias Magdowski', why: 'Uni-Übungsaufgabe mit zwei Widerständen, Schritt für Schritt (OVGU Magdeburg).' },
    ],
  },
  {
    topic: 'Laplace-Transformation und Anfangswertprobleme', lesson: 'laplace',
    items: [
      { id: 'Ak4f1KSQx4w', title: 'Laplace Transformation Einstieg #1 [Technische Mechanik] |StudyHelp', ch: 'StudyHelpTV', why: 'Steht auch in den Vorlesungsfolien (Videos zur Wiederholung).' },
      { id: 'soXt2nQmh5E', title: 'Differentationsregel der Laplace Transformation #1 [Technische Mechanik] |StudyHelp', ch: 'StudyHelpTV', why: 'Woher der Term −y(−0) kommt. Ebenfalls aus den Folien.' },
      { id: 'u88cwm69ZnY', title: 'Differentationsregel der Laplace Transformation #2 [Technische Mechanik] |StudyHelp', ch: 'StudyHelpTV', why: 'Zweite Ableitung mit zwei Anfangswerten. Aus den Folien.' },
      { id: 'gockI6f7n6Y', title: 'Rücktransformation in den Zeitbereich [Technische Mechanik] |StudyHelp', ch: 'StudyHelpTV', why: 'Korrespondenztabelle und Partialbruchzerlegung. Aus den Folien.' },
      { id: 'MeSqLKCtOps', title: 'Differentialgleichungen 34- Anfangswertproblem mit Laplace-Transformation', ch: 'Differentialgleichungen für Einsteiger', why: 'Ein komplettes Beispiel 2. Ordnung von vorne bis hinten.' },
      { id: 'YmEHarm4NrE', title: 'Die Selbstinduktion der Spule und die Laplace Transformation', ch: 'Michael Koch', why: 'Spule im Bildbereich: sL und die Quelle L·i_L0.' },
    ],
  },
  {
    topic: 'Zwei Energiespeicher: Schwingkreis, Dämpfung', lesson: 'zwei',
    items: [
      { id: 't-YX1nf217g', title: 'Numerische Simulation des Einschaltvorgangs eines Reihenschwingkreises (aus Aufg. 169) in GNU Octave', ch: 'Mathias Magdowski', why: 'Genau unser RLC-Einschaltvorgang, numerisch nachgerechnet.' },
      { id: 'abqt2TC-p7A', title: 'Versuch Umschaltvorgang an einem RLC Schwingkreis', ch: 'Mesysto', why: 'Echte Oszilloskop-Kurven eines gedämpften Schwingkreises.' },
      { id: '8K-9HCSxzDg', title: 'Aperiodischer Grenzfall', ch: 'hans cycon', why: 'Kurz: was beim Übergang D = 1 passiert.' },
    ],
  },
  {
    topic: 'Fourier-Reihen (Aufgabe 1 der Klausur)', lesson: 'fourier',
    items: [
      { id: 'K_QPuUmPAYI', title: 'Bestimmung der Fourierreihe einer Rechteckpulsfolge mit Berechnung der Fourierkoeffizienten a und b', ch: 'Mathias Magdowski', why: 'ET-Notation, Rechteckpulsfolge wie in den Klausuren.' },
      { id: 'zy2SO_8tV9k', title: 'Konkret berechnet: Fourier-Reihe der Rechtecksfunktion', ch: 'heyprof', why: 'Kurzes Rechenbeispiel mit Symmetrie-Argumenten.' },
    ],
  },
  {
    topic: 'Drehstrom', lesson: 'drehstrom',
    items: [
      { id: 'Gwwmgh_6XnY', title: 'Drehstrom einfach erklärt!', ch: 'Elektrotechnik fürs Studium by "Elektro-Nik"', why: 'Woher der Faktor √3 kommt.' },
      { id: '7ZA1F2LxMRs', title: '3.4.4 Sternschaltung vs. Dreieckschaltung (Sehr wichtig!!!)', ch: 'Elektrotechnik24', why: 'Ströme und Leistungen in Stern und Dreieck im Vergleich.' },
      { id: '5vdrDF2M0co', title: 'Teil 4 Drehstromsystem 400V-Außenleiterspannung mit komplexer Rechnung auf dem Casio fx-991DE', ch: 'Andreas Blomberg', why: 'Drehstrom-Zeiger direkt im Taschenrechner (ClassWiz-Vorgänger, gleiche Logik).' },
    ],
  },
  {
    topic: 'Leitungstheorie', lesson: 'leitung',
    items: [
      { id: 'sr-SAhf-b-Y', title: 'Prof. Dr.-Ing. Obermann (THM) - Leitungstheorie', ch: 'THM - Technische Hochschule Mittelhessen', why: 'Hochschulvortrag: Wellenwiderstand, Leitungsgleichungen.' },
      { id: '_S54EELTKqA', title: 'HF-Technik 2017 Smithdiagramm 2 Leitungen', ch: 'Gerald Oberschmidt', why: 'Leerlauf, Kurzschluss, λ/4-Transformator.' },
    ],
  },
  {
    topic: 'Netzformen und Schutzmaßnahmen', lesson: 'schutz',
    items: [
      { id: 'TrVxgUM8OGg', title: 'Netzsysteme erklärt! (TN-S, TN-C, TN-C-S, TT) ElektroM', ch: 'ElektroM', why: 'Die Kennbuchstaben und wo PE und N getrennt sind.' },
    ],
  },
  {
    topic: 'Taschenrechner', lesson: 'tipps',
    items: [
      { id: 'AeXdGdacc-k', title: 'CASIO fx-991DE X: Mit komplexen Zahlen rechnen – Grundrechenarten', ch: '#Sogeht by Sven Stemmler', why: 'Der Komplex-Modus der ClassWiz, Polar- und Normalform.' },
    ],
  },
];
