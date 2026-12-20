import { SCHALT } from './tasks-schalt.js';
import { OTHER } from './tasks-other.js';

export const TOPICS = {
  schalt: 'Schaltvorgänge (Laplace)',
  fourier: 'Fourier-Reihen',
  drehstrom: 'Drehstrom und Leitungsauslegung',
  leitung: 'Leitungstheorie',
  schutz: 'Schutzmaßnahmen und Single Choice',
};

export const TASKS = [...SCHALT, ...OTHER].map((t, i) => ({
  ...t,
  nr: i + 1,
  points: t.parts.reduce((s, p) => s + p.pts, 0),
}));
export const TASK = Object.fromEntries(TASKS.map((t) => [t.id, t]));

// Zwei Probeklausuren im Aufbau der echten Klausur (A1 Fourier, A2 Schaltvorgang, dann Netze)
export const EXAMS = [
  { id: 'A', title: 'Probeklausur A', tasks: ['F1', 'S2', 'P1', 'D1', 'D3', 'L1'] },
  { id: 'B', title: 'Probeklausur B', tasks: ['F2', 'S5', 'P2', 'D4', 'D2', 'L2'] },
].map((x) => ({ ...x, points: x.tasks.reduce((s, id) => s + TASK[id].points, 0) }));
