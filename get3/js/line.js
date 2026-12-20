// Verlustlose Leitung: hinlaufende Welle u⁺ und rücklaufende Welle u⁻.
// Ort x von 0 (Leitungsanfang, Quelle) bis l (Leitungsende, Abschluss Z2); ξ = x/l.
import { C, cadd, csub, cmul, cdiv, cexpj, cscale } from './core.js';

export const OPEN = 'offen';

// Reflexionsfaktor am Ende r = (Z2 − ZW)/(Z2 + ZW); Leerlauf r = +1
export function reflection(Z2, ZW) {
  if (Z2 === OPEN) return C(1);
  return cdiv(csub(Z2, C(ZW)), cadd(Z2, C(ZW)));
}

// Stationärer Sinusbetrieb. Quelle U_q mit Innenwiderstand Ri am Anfang.
// U(x) = U⁺ e^{−jβx} + U⁻ e^{+jβx},  I(x) = (U⁺ e^{−jβx} − U⁻ e^{+jβx}) / ZW
export function steadyLine({ Uq = 1, Ri, ZW, Z2, betaL }) {
  const r2 = reflection(Z2, ZW);
  const rho = cmul(r2, cexpj(-2 * betaL)); // U⁻/U⁺ am Anfang
  // U(0) = Uq − Ri I(0):  U⁺[(1 + ρ) + (Ri/ZW)(1 − ρ)] = Uq
  const den = cadd(cadd(C(1), rho), cscale(csub(C(1), rho), Ri / ZW));
  const Up = cdiv(C(Uq), den);
  const Um = cmul(Up, rho);
  const fw = (xi) => cmul(Up, cexpj(-betaL * xi));
  const bw = (xi) => cmul(Um, cexpj(betaL * xi));
  const U = (xi) => cadd(fw(xi), bw(xi));
  const I = (xi) => cscale(csub(fw(xi), bw(xi)), 1 / ZW);
  return { r2, Up, Um, fw, bw, U, I, Ze: cdiv(U(0), I(0)) };
}

// Kettenform der Formelsammlung (γ = jβ):  [U(l); I(l)] = [[cos βl, −jZW sin βl], [−j sin βl / ZW, cos βl]] · [U(0); I(0)]
export function chainForward(U0, I0, ZW, betaL) {
  const c = Math.cos(betaL), s = Math.sin(betaL);
  return {
    U: csub(cscale(U0, c), cmul(C(0, ZW * s), I0)),
    I: csub(cscale(I0, c), cmul(C(0, s / ZW), U0)),
  };
}

// Einschalten einer Gleichspannung U0 (Innenwiderstand Ri) auf die Leitung mit Laufzeit T = l/v, Abschluss R2.
// Welle k startet zur Zeit kT; gerade k laufen nach rechts (ab x = 0), ungerade nach links (ab x = l).
export function stepLine({ U0, Ri, ZW, R2, T = 1, kmax = 20000 }) {
  const r1 = (Ri - ZW) / (Ri + ZW);
  const r2 = R2 === OPEN ? 1 : (R2 - ZW) / (R2 + ZW);
  const a0 = (U0 * ZW) / (Ri + ZW);
  const amp = [];
  let a = a0;
  for (let k = 0; k < kmax; k++) {
    amp.push(a);
    a *= k % 2 === 0 ? r2 : r1;
    if (Math.abs(a) < 1e-9 * Math.abs(a0) && k > 2) break;
  }
  // Beiträge an Ort ξ zur Zeit t: Summe der hin- (plus) und rücklaufenden (minus) Wellen
  function at(xi, t) {
    let up = 0, um = 0;
    for (let k = 0; k < amp.length; k++) {
      const arrive = k * T + (k % 2 === 0 ? xi : 1 - xi) * T;
      if (t < arrive) break; // spätere Wellen kommen noch später an
      if (k % 2 === 0) up += amp[k]; else um += amp[k];
    }
    return { up, um, u: up + um, i: (up - um) / ZW };
  }
  const uInf = R2 === OPEN ? U0 : (U0 * R2) / (Ri + R2);
  return { r1, r2, a0, amp, at, uInf };
}
