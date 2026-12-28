// Alle durchgerechneten Beispiele, nach Themen der Klausur und der Vorlesung geordnet (je 3 pro Thema).
import { EX_FOURIER } from './ex-fourier.js';
import { EX_ANALYSE } from './ex-analyse.js';
import { EX_SCHALT } from './ex-schalt.js';
import { EX_NETZ } from './ex-netz.js';
import { EX_DREH } from './ex-dreh.js';
import { EX_DIM } from './ex-dim.js';
import { EX_LEITUNG } from './ex-leitung.js';

export const EX_TOPICS = [
  { k: 'fourier', label: 'Fourier-Reihe', exam: 'Klausur A1', lec: 'Teil 2, Folien 4–57 und 111–122', lessons: ['fourier'], list: EX_FOURIER },
  { k: 'analyse', label: 'Netzwerk mit periodischer Anregung', exam: 'Klausur A1', lec: 'Teil 2, Folien 58–78', lessons: ['analyse'], list: EX_ANALYSE },
  { k: 'schalt', label: 'Schaltvorgänge mit Laplace', exam: 'Klausur A2', lec: 'Teil 3', lessons: ['laplace', 'zwei'], list: EX_SCHALT },
  { k: 'netz', label: 'Netzformen und Schutzmaßnahmen', exam: 'Klausur A3, A4', lec: 'Kapitel 4 und 5', lessons: ['schutz'], list: EX_NETZ },
  { k: 'dreh', label: 'Drehstrom', exam: 'Klausur A5', lec: 'Kapitel 4 (Übung Aufgabe 4)', lessons: ['drehstrom'], list: EX_DREH },
  { k: 'dim', label: 'Leitungsdimensionierung', exam: 'Klausur A6', lec: 'Kapitel 5', lessons: ['dim'], list: EX_DIM },
  { k: 'leitung', label: 'Leitungstheorie', exam: 'Klausur A7', lec: 'Kapitel 6', lessons: ['leitung'], list: EX_LEITUNG },
];
export const EXAMPLES = EX_TOPICS.flatMap((t) => t.list);
export const EXAMPLE = Object.fromEntries(EXAMPLES.map((e) => [e.id, e]));
export const topicOf = (e) => EX_TOPICS.find((t) => t.k === e.topic);
