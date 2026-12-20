// Mathematischer Kern: komplexe Zahlen, geschlossene Lösung linearer Netzwerke
// (Zustandsraum, bis 2 Energiespeicher), RK4 als unabhängige Gegenprobe,
// Fourier-Hilfen, Drehstrom und Leitungstheorie.
// Reine Funktionen ohne DOM, damit Browser und Tests denselben Code nutzen.

// ---------- komplexe Zahlen ----------
export const C = (re, im = 0) => ({ re, im });
export const cadd = (a, b) => C(a.re + b.re, a.im + b.im);
export const csub = (a, b) => C(a.re - b.re, a.im - b.im);
export const cmul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
export const cdiv = (a, b) => {
  const d = b.re * b.re + b.im * b.im;
  if (d === 0) throw new Error('Division durch 0');
  return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
export const cabs = (a) => Math.hypot(a.re, a.im);
export const carg = (a) => Math.atan2(a.im, a.re);
export const cexpj = (phi) => C(Math.cos(phi), Math.sin(phi));
export const cpolar = (r, phi) => C(r * Math.cos(phi), r * Math.sin(phi));
export const cscale = (a, k) => C(a.re * k, a.im * k);
export const cconj = (a) => C(a.re, -a.im);
export const cpar = (a, b) => cdiv(cmul(a, b), cadd(a, b));
export const deg = (rad) => (rad * 180) / Math.PI;
export const rad = (d) => (d * Math.PI) / 180;

// ---------- kleine Matrixhilfen (n <= 2) ----------
const zeros = (n) => Array.from({ length: n }, () => 0);
const matvec = (A, x) => A.map((row) => row.reduce((s, a, j) => s + a * x[j], 0));
export function solve(A, b) {
  const n = A.length;
  if (n === 1) {
    if (A[0][0] === 0) throw new Error('singulär');
    return [b[0] / A[0][0]];
  }
  if (n === 2) {
    const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    if (det === 0) throw new Error('singulär');
    return [(b[0] * A[1][1] - A[0][1] * b[1]) / det, (A[0][0] * b[1] - b[0] * A[1][0]) / det];
  }
  throw new Error('nur n <= 2');
}
// komplexes System (jωI - A) X = b·E
function solveComplexShift(A, w, bE) {
  const n = A.length;
  if (n === 1) return [cdiv(C(bE[0]), C(-A[0][0], w))];
  const m = [
    [C(-A[0][0], w), C(-A[0][1])],
    [C(-A[1][0]), C(-A[1][1], w)],
  ];
  const det = csub(cmul(m[0][0], m[1][1]), cmul(m[0][1], m[1][0]));
  const b0 = C(bE[0]);
  const b1 = C(bE[1]);
  return [
    cdiv(csub(cmul(b0, m[1][1]), cmul(m[0][1], b1)), det),
    cdiv(csub(cmul(m[0][0], b1), cmul(b0, m[1][0])), det),
  ];
}

// Eigenwerte einer reellen 1x1- oder 2x2-Matrix
export function eigen(A) {
  if (A.length === 1) return { kind: 'real1', l: [A[0][0]] };
  const tr = A[0][0] + A[1][1];
  const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
  const disc = (tr * tr) / 4 - det;
  const scale = Math.max((tr * tr) / 4, Math.abs(det), 1e-300);
  if (Math.abs(disc) <= 1e-12 * scale) return { kind: 'double', l: [tr / 2, tr / 2], tr, det };
  if (disc > 0) {
    const s = Math.sqrt(disc);
    return { kind: 'real2', l: [tr / 2 + s, tr / 2 - s], tr, det };
  }
  return { kind: 'complex', alpha: tr / 2, beta: Math.sqrt(-disc), tr, det };
}

// Übergangsmatrix Φ(τ) = e^{Aτ} in geschlossener Form
export function expm(A, t) {
  if (A.length === 1) return [[Math.exp(A[0][0] * t)]];
  const e = eigen(A);
  const I = [[1, 0], [0, 1]];
  const lin = (a, M, b, N) => M.map((r, i) => r.map((v, j) => a * v + b * N[i][j]));
  if (e.kind === 'real2') {
    const [l1, l2] = e.l;
    const AmL2 = lin(1, A, -l2, I);
    const AmL1 = lin(1, A, -l1, I);
    return lin(Math.exp(l1 * t) / (l1 - l2), AmL2, -Math.exp(l2 * t) / (l1 - l2), AmL1);
  }
  if (e.kind === 'double') {
    const l = e.l[0];
    const AmL = lin(1, A, -l, I);
    const f = Math.exp(l * t);
    return lin(f, I, f * t, AmL);
  }
  const { alpha, beta } = e;
  const f = Math.exp(alpha * t);
  const AmA = lin(1, A, -alpha, I);
  return lin(f * Math.cos(beta * t), I, (f * Math.sin(beta * t)) / beta, AmA);
}

// ---------- Zeitverlauf eines geschalteten linearen Netzwerks ----------
// Jede Schalterstellung liefert ein System  x' = A x + b e(t),  y = c x + d e(t).
// e(t) ist eine Gleichgröße E oder eine Sinusgröße  û·cos(ωt + φ).
// Zustände (u_C, i_L) sind stetig; Ausgänge dürfen springen.

export function excitation(src, t) {
  if (!src || src.kind === 'dc') return src ? src.E : 0;
  return src.amp * Math.cos(src.w * t + src.phi);
}

// stationäre (partikuläre) Lösung x_p(t)
export function particular(sys, src) {
  const n = sys.A.length;
  const bnz = sys.b.some((v) => v !== 0);
  if (!src || src.kind === 'dc') {
    const E = src ? src.E : 0;
    if (!bnz || E === 0) {
      return { at: () => zeros(n), dc: zeros(n) };
    }
    const xinf = solve(sys.A, sys.b.map((v) => -v * E));
    return { at: () => xinf.slice(), dc: xinf };
  }
  if (!bnz) return { at: () => zeros(n), ph: null };
  // Zeiger: x_p(t) = Re{ X e^{j(ωt+φ)} },  X = (jωI - A)^{-1} b û
  const X = solveComplexShift(sys.A, src.w, sys.b.map((v) => v * src.amp));
  return {
    ph: X,
    at: (t) => X.map((Xi) => cabs(Xi) * Math.cos(src.w * t + src.phi + carg(Xi))),
  };
}

// Zustand zur Zeit t innerhalb eines Abschnitts, der bei t0 mit x0 beginnt
export function stateAt(sys, src, t0, x0, t) {
  const p = particular(sys, src);
  const xp0 = p.at(t0);
  const Phi = expm(sys.A, t - t0);
  const dx = matvec(Phi, x0.map((v, i) => v - xp0[i]));
  const xp = p.at(t);
  return xp.map((v, i) => v + dx[i]);
}

export function outputs(sys, src, x, t) {
  const e = excitation(src, t);
  const res = {};
  for (const [k, o] of Object.entries(sys.out)) {
    res[k] = o.c.reduce((s, c, i) => s + c * x[i], 0) + (o.d || 0) * e;
  }
  return res;
}

// Simulation über mehrere Schaltzeitpunkte.
// model.system(params, pos) -> sys;  model.source(params, pos) -> src
// events: [{t, pos}] aufsteigend; pos0: Stellung für t < erstes Ereignis; x0: Zustand bei t = tStart
export function piecewise(model, params, pos0, x0, events) {
  const segs = [];
  let pos = pos0;
  let x = x0.slice();
  let t0 = -Infinity;
  const evs = events.slice().sort((a, b) => a.t - b.t);
  const mk = (tStart, xStart, p) => {
    const sys = model.system(params, p);
    const src = model.source ? model.source(params, p) : { kind: 'dc', E: 0 };
    return { t0: tStart, x0: xStart.slice(), pos: p, sys, src };
  };
  // Abschnitt vor dem ersten Ereignis: Anfangszustand x0 gilt dort als "seit langer Zeit"
  segs.push({ ...mk(t0, x, pos), frozen: true });
  for (const ev of evs) {
    const prev = segs[segs.length - 1];
    const xEnd = prev.frozen ? prev.x0.slice() : stateAt(prev.sys, prev.src, prev.t0, prev.x0, ev.t);
    prev.t1 = ev.t;
    pos = ev.pos;
    segs.push(mk(ev.t, xEnd, pos));
  }
  segs[segs.length - 1].t1 = Infinity;
  const segAt = (t) => {
    for (let i = segs.length - 1; i >= 0; i--) if (t >= segs[i].t0) return segs[i];
    return segs[0];
  };
  const xAt = (t) => {
    const s = segAt(t);
    if (s.frozen) return s.x0.slice();
    return stateAt(s.sys, s.src, s.t0, s.x0, t);
  };
  const yAt = (t) => {
    const s = segAt(t);
    return outputs(s.sys, s.src, xAt(t), t);
  };
  // Werte unmittelbar vor bzw. nach einem Schaltzeitpunkt
  const yLeft = (t) => {
    const i = segs.findIndex((s) => s.t0 === t && !s.frozen);
    const s = i > 0 ? segs[i - 1] : segAt(t);
    const xs = s.frozen ? s.x0 : stateAt(s.sys, s.src, s.t0, s.x0, t);
    return outputs(s.sys, s.src, xs, t);
  };
  return { segs, segAt, xAt, yAt, yLeft };
}

// Kennwerte eines Abschnitts
export function characterize(sys) {
  const e = eigen(sys.A);
  if (sys.A.length === 1) {
    const l = e.l[0];
    return { order: 1, lambda: l, tau: l < 0 ? -1 / l : Infinity };
  }
  const w0 = Math.sqrt(e.det);
  const D = -e.tr / (2 * w0);
  const out = { order: 2, w0, D, kind: e.kind };
  if (e.kind === 'complex') {
    out.wD = e.beta;
    out.tauEnv = -1 / e.alpha;
  } else {
    out.T = e.l.map((l) => -1 / l).sort((a, b) => b - a);
  }
  return out;
}

// ---------- RK4 (Gegenprobe) ----------
export function rk4(model, params, pos0, x0, events, tEnd, h) {
  const evs = events.slice().sort((a, b) => a.t - b.t);
  let t = evs.length ? evs[0].t : 0;
  let pos = pos0;
  let x = x0.slice();
  const f = (sys, src, tt, xx) => {
    const ax = matvec(sys.A, xx);
    const e = excitation(src, tt);
    return ax.map((v, i) => v + sys.b[i] * e);
  };
  let k = 0;
  const marks = [];
  while (t < tEnd - 1e-15) {
    while (k < evs.length && evs[k].t <= t + 1e-15) {
      pos = evs[k].pos;
      k++;
    }
    const sys = model.system(params, pos);
    const src = model.source ? model.source(params, pos) : { kind: 'dc', E: 0 };
    const nextEv = k < evs.length ? evs[k].t : Infinity;
    const step = Math.min(h, nextEv - t, tEnd - t);
    const k1 = f(sys, src, t, x);
    const k2 = f(sys, src, t + step / 2, x.map((v, i) => v + (step / 2) * k1[i]));
    const k3 = f(sys, src, t + step / 2, x.map((v, i) => v + (step / 2) * k2[i]));
    const k4 = f(sys, src, t + step, x.map((v, i) => v + step * k3[i]));
    x = x.map((v, i) => v + (step / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    t += step;
    marks.push({ t, x: x.slice() });
  }
  return { x, marks };
}

// ---------- Erster Ordnung: die Standardformel der Vorlesung ----------
// x(t) = x(∞) + (x(+0) − x(∞)) · e^{−(t−t0)/τ}
export const firstOrder = (x0, xinf, tau, t, t0 = 0) =>
  t < t0 ? x0 : xinf + (x0 - xinf) * Math.exp(-(t - t0) / tau);
// Zeit bis zum Erreichen eines Anteils p des Sprungs
export const timeToFraction = (tau, p) => -tau * Math.log(1 - p);

// ---------- Zweiter Ordnung: N(s) = s²/ω0² + 2D s/ω0 + 1 ----------
export function secondOrderParams(a2, a1, a0 = 1) {
  // a2 s² + a1 s + a0  ->  ω0, D
  const w0 = Math.sqrt(a0 / a2);
  const D = a1 / (2 * Math.sqrt(a0 * a2));
  return { w0, D, wD: D < 1 ? w0 * Math.sqrt(1 - D * D) : NaN };
}
// Sprungantwort 1 − e^{−Dω0t}(cos ωDt + D/√(1−D²) sin ωDt), |D|<1 (Korrespondenztabelle)
export const stepUnderdamped = (w0, D, t) => {
  const wD = w0 * Math.sqrt(1 - D * D);
  return 1 - Math.exp(-D * w0 * t) * (Math.cos(wD * t) + (D / Math.sqrt(1 - D * D)) * Math.sin(wD * t));
};
// 1 − 1/(T1−T2)·(T1 e^{−t/T1} − T2 e^{−t/T2})  ↔  1/(s(T1 s+1)(T2 s+1))
export const stepTwoReal = (T1, T2, t) => 1 - (T1 * Math.exp(-t / T1) - T2 * Math.exp(-t / T2)) / (T1 - T2);

// ---------- Fourier ----------
// numerische Fourier-Koeffizienten (Simpson), Normalform: a0 = Mittelwert
export function fourierNumeric(f, T, k, N = 20000) {
  const w = (2 * Math.PI) / T;
  if (N % 2) N++;
  const h = T / N;
  let sa = 0;
  let sb = 0;
  let s0 = 0;
  for (let i = 0; i <= N; i++) {
    const t = i * h;
    const wgt = i === 0 || i === N ? 1 : i % 2 ? 4 : 2;
    const v = f(t);
    s0 += wgt * v;
    sa += wgt * v * Math.cos(k * w * t);
    sb += wgt * v * Math.sin(k * w * t);
  }
  const I = (s) => (s * h) / 3;
  return { a0: I(s0) / T, a: (2 * I(sa)) / T, b: (2 * I(sb)) / T, c: C(I(sa) / T, -I(sb) / T) };
}

// ---------- Drehstrom ----------
// Sternpunktspannung (Millman) einer Sternlast ohne N-Leiter
export function starPointVoltage(U, Z) {
  let num = C(0);
  let den = C(0);
  for (let i = 0; i < 3; i++) {
    const Y = cdiv(C(1), Z[i]);
    num = cadd(num, cmul(U[i], Y));
    den = cadd(den, Y);
  }
  return cdiv(num, den);
}
export const phaseVoltages = (UL, phi0 = 0) => {
  const Us = UL / Math.sqrt(3);
  return [0, -120, 120].map((d) => cpolar(Us, rad(d) + phi0));
};
export const chainFactor = (m) => 2 * Math.sin(Math.PI / m);

// Spannungsfall einer Drehstromleitung (Bezug Leiterspannung): ΔU = √3·I·R_L·cosφ = P·l/(κ·S·U)
export const voltageDrop3ph = (P, l, kappa, S, U) => (P * l) / (kappa * S * U);

// ---------- Leitungstheorie (verlustlos) ----------
export function lineInputImpedance(Z2, ZW, betaL) {
  // Ze = ZW (Z2 + j ZW tan βl) / (ZW + j Z2 tan βl)
  const tn = Math.tan(betaL);
  if (!Number.isFinite(tn) || Math.abs(Math.cos(betaL)) < 1e-12) return cdiv(C(ZW * ZW), Z2);
  const num = cadd(Z2, C(0, ZW * tn));
  const den = cadd(C(ZW), cmul(C(0, tn), Z2));
  return cmul(C(ZW), cdiv(num, den));
}

// ---------- Zahlen anzeigen (deutsch) ----------
export function fmt(x, sig = 4) {
  if (!Number.isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '–';
  if (x === 0) return '0';
  const a = Math.abs(x);
  let s;
  if (a >= 1e-3 && a < 1e6) {
    const dec = Math.max(0, sig - 1 - Math.floor(Math.log10(a)));
    s = x.toFixed(Math.min(dec, 8));
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  } else {
    s = x.toExponential(sig - 1).replace(/e\+?/, '·10^');
  }
  return s.replace('-', '−').replace('.', ',');
}
const PREFIX = [
  [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'],
];
export function fmtUnit(x, unit, sig = 4) {
  if (!Number.isFinite(x) || x === 0) return `${fmt(x, sig)} ${unit}`;
  const a = Math.abs(x);
  for (const [f, p] of PREFIX) {
    if (a >= f * 0.9995) return `${fmt(x / f, sig)} ${p}${unit}`;
  }
  return `${fmt(x / 1e-12, sig)} p${unit}`;
}
// Eingabe parsen: Komma oder Punkt, optional Präfix
export function parseNum(str) {
  if (typeof str !== 'string') return NaN;
  let s = str.trim().replace(/\s+/g, '').replace('−', '-').replace(',', '.');
  if (!s) return NaN;
  const m = s.match(/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([GMkmuµnp]?)/i);
  if (!m) return NaN;
  const v = parseFloat(m[1]);
  const pre = { G: 1e9, M: 1e6, k: 1e3, m: 1e-3, u: 1e-6, µ: 1e-6, n: 1e-9, p: 1e-12 }[m[2]] || 1;
  return v * pre;
}
export const close = (a, b, rel = 0.01, abs = 1e-12) => Math.abs(a - b) <= Math.max(abs, rel * Math.abs(b));
