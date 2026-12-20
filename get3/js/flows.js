// Strompfade für die Stromfluss-Animation im Schaltbild.
// Jeder Pfad läuft in Zählpfeilrichtung des Stroms q (Ausgangsgröße oder Funktion der Ausgänge).
// Positiver Strom: Punkte wandern entlang der Punktfolge, negativer Strom: rückwärts.
// Koordinaten gehören zu den draw()-Funktionen in circuits.js.
export const FLOWS = {
  rc: (pos) =>
    pos === '1'
      ? [{ q: 'iC', pts: [[50, 170], [50, 50], [212, 50], [252, 50], [340, 50], [340, 170], [50, 170]] }]
      : [{ q: 'iC', pts: [[212, 170], [212, 88], [252, 50], [340, 50], [340, 170], [212, 170]] }],
  rl: (pos, p) => {
    const load = [
      { q: 'iL', pts: [[300, 50], [300, 170]] },
      { q: 'iR2', pts: [[300, 50], [400, 50], [400, 170], [300, 170]] },
    ];
    if (pos === '1') return [{ q: 'iR1', pts: [[50, 170], [50, 50], [140, 50], [300, 50]] }, ...load, { q: 'iR1', pts: [[300, 170], [50, 170]] }];
    if (p.off === 'offen') return load;
    return [{ q: 'iR1', pts: [[100, 170], [100, 88], [140, 50], [300, 50]] }, ...load, { q: 'iR1', pts: [[300, 170], [100, 170]] }];
  },
  sw3: (pos) => [
    {
      q: 'i',
      pts: pos === '1'
        ? [[50, 190], [50, 42], [175, 42], [212, 62], [255, 62]]
        : [[50, 190], [50, 82], [85, 82], [175, 82], [212, 62], [255, 62]],
    },
    { q: (y) => y.i - y.iC, pts: [[255, 62], [255, 190]] },
    { q: 'iC', pts: [[255, 62], [385, 62], [385, 190], [255, 190]] },
    { q: 'i', pts: [[255, 190], [50, 190]] },
  ],
  rlc: (pos) =>
    pos === '1'
      ? [{ q: 'i', pts: [[50, 170], [50, 50], [140, 50], [370, 50], [370, 170], [50, 170]] }]
      : [{ q: 'i', pts: [[100, 170], [100, 88], [140, 50], [370, 50], [370, 170], [100, 170]] }],
  sin: (pos) =>
    pos === '1'
      ? [{ q: 'i', pts: [[50, 170], [50, 50], [140, 50], [340, 50], [340, 170], [50, 170]] }]
      : [{ q: 'i', pts: [[100, 170], [100, 88], [140, 50], [340, 50], [340, 170], [100, 170]] }],
  rc2: (pos) => [
    { q: 'i1', pts: pos === '1' ? [[50, 170], [50, 50], [140, 50], [260, 50]] : [[100, 170], [100, 88], [140, 50], [260, 50]] },
    { q: (y) => y.i1 - y.i2, pts: [[260, 50], [260, 170]] },
    { q: 'i2', pts: [[260, 50], [410, 50], [410, 170], [260, 170]] },
    { q: 'i1', pts: pos === '1' ? [[260, 170], [50, 170]] : [[260, 170], [100, 170]] },
  ],
};

export const flowValue = (f, y) => (typeof f.q === 'function' ? f.q(y) : y[f.q]);
export const pathLen = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
