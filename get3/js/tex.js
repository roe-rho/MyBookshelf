// Zahlen für KaTeX: Dezimalkomma als {,}, Zehnerpotenzen, SI-Präfixe.
import { fmt, fmtUnit } from './core.js';

export const S = String.raw;

export function tn(x, sig = 4) {
  return fmt(x, sig)
    .replace(/−/g, '-')
    .replace(/,/g, '{,}')
    .replace(/·10\^(-)?(\d+)/, (_, m, e) => `\\cdot 10^{${m ? '-' : ''}${e}}`);
}
// Größe mit automatisch gewähltem Präfix
export function tq(x, unit, sig = 4) {
  const s = fmtUnit(x, unit, sig);
  const i = s.lastIndexOf(' ');
  const num = s.slice(0, i);
  const u = s.slice(i + 1);
  return `${tn(Number(num.replace('−', '-').replace(',', '.')), sig)}\\,\\text{${u}}`;
}
// Größe in fester Einheit (z. B. 'ms' mit Faktor 1e-3)
export const tu = (x, unit, f = 1, sig = 4) => `${tn(x / f, sig)}\\,\\text{${unit}}`;

// Antwortfeld: Wert in SI, Anzeige-Einheit mit Faktor
export const ans = (k, tex, v, unit = '', f = 1, tol = 0.01) => ({ k, tex, v, unit, f, tol });
