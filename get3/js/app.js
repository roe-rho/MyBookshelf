// GET 3 Lernheft: Router und Ansichten.
import { LESSONS, LESSON } from './lessons.js';
import { MODELS, MODEL, FIG } from './circuits.js';
import { TASKS, TASK, TOPICS, EXAMS } from './tasks.js';
import { VIDEOS } from './videos.js';
import { COMPLEX, MATH, LAPLACE, CASIO, CASIO_NOTE } from './tips.js';
import { mountSim } from './sim.js';
import { mountLine } from './linesim.js';
import { plot } from './plot.js';
import { parseNum, fmt } from './core.js';
import { esc } from './schem.js';
import { EX_TOPICS, EXAMPLE, topicOf } from './examples.js';
import { mountPlayer, playerHTML, prose } from './player.js';

const main = document.getElementById('main');
const K = (s, d = false) => window.katex.renderToString(s, { throwOnError: false, displayMode: d });
const math = (el) => window.renderMathInElement && window.renderMathInElement(el, {
  delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }],
  throwOnError: false,
});
let cleanup = null;

// ---------------------------------------------------------------- Fortschritt (localStorage)
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('get3.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('get3.' + k, JSON.stringify(v)); } catch { /* privat */ } },
};
const progress = () => store.get('progress', {});
const taskScore = (id) => Object.values(progress()[id] || {}).reduce((s, v) => s + v, 0);

const SIMS = [...MODELS.map((m) => ({ id: m.id, title: m.title, intro: m.intro })),
  { id: 'leitung', title: 'Leitung: hin- und rücklaufende Welle', intro: 'Wie u⁺ zum Ende läuft, was der Abschlusswiderstand zurückschickt und wie daraus Stehwellen und die Eingangsimpedanz entstehen.' }];

// ---------------------------------------------------------------- Bausteine
function figure(t) {
  if (!t.fig) return '';
  const s = t.fig.type === 'model' ? MODEL[t.fig.id].draw(t.fig.pos, null, t.fig.o || {}) : FIG[t.fig.id]();
  return `<figure class="tfig">${s}</figure>`;
}
function signal(sig) {
  if (!sig) return '';
  let t0, t1, f, vl = [];
  if (sig.kind === 'periodic') {
    t0 = sig.from ?? 0; t1 = t0 + 2 * sig.T; f = sig.f;
    vl = (sig.tlabels || []).map(([t, l]) => ({ t, label: l, cls: 'evl' }));
  } else if (sig.kind === 'pulse') {
    t0 = -0.4 * sig.t1; t1 = 2.6 * sig.t1; f = (t) => (t >= 0 && t < sig.t1 ? sig.U0 : 0);
    vl = [{ t: 0, label: '0', cls: 'evl' }, { t: sig.t1, label: sig.label.replace('^*', '*'), cls: 'evl' }];
  } else {
    t0 = -0.2 * sig.T; t1 = 1.5 * sig.T; f = (t) => (t > 0 ? (sig.U0 * t) / sig.T : 0);
    vl = [{ t: sig.T, label: 'T', cls: 'evl' }];
  }
  const N = 1200;
  const pts = Array.from({ length: N + 1 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / N; return [t, f(t)]; });
  const P = plot({ W: 560, H: 170, t0, t1, series: [{ k: 'u', cls: 'c1', pts }], marks: { vlines: vl }, unit: 'V', ylo: sig.ymin ?? null });
  return `<figure class="tsig"><div class="legend"><span class="lg c1">${K('u_E(t)')}</span></div>${P.svg}</figure>`;
}

function checkAnswer(a, raw) {
  const x0 = parseNum(String(raw).replace(a.unit, '').trim());
  if (!Number.isFinite(x0)) return { ok: false, msg: 'Keine Zahl erkannt.' };
  const x = x0 * a.f;
  const ok = a.v === 0 ? Math.abs(x) <= 0.005 * a.f : Math.abs(x - a.v) <= a.tol * Math.abs(a.v);
  if (ok) return { ok: true, msg: '✓' };
  const near = (y) => a.v !== 0 && Math.abs(y - a.v) <= a.tol * Math.abs(a.v);
  if (near(-x)) return { ok: false, msg: 'Vorzeichen prüfen.' };
  if ([1e3, 1e-3, 1e6, 1e-6].some((k) => near(x * k))) return { ok: false, msg: `Betrag stimmt, Präfix nicht. Gefragt ist ${a.unit || 'ohne Einheit'}.` };
  return { ok: false, msg: 'Noch nicht. Rechne die Zwischenschritte nach oder öffne die Lösung schrittweise.' };
}

function partHTML(t, p, mode) {
  const key = `${t.id}.${p.l}`;
  const saved = store.get('ans', {});
  const sc = (progress()[t.id] || {})[p.l];
  let inputs = '';
  if (mode === 'work') {
    if (p.choice) {
      inputs += `<div class="choice" data-part="${p.l}">${p.choice.opts.map((o, i) => `<label class="opt"><input type="radio" name="${key}" value="${i}"${saved[key + '.c'] === i ? ' checked' : ''}> <span>${o}</span></label>`).join('')}</div>`;
    }
    if (p.answers) {
      inputs += `<div class="answers">${p.answers.map((a) => `<label class="ans"><span class="al">${K(a.tex)} =</span><input type="text" inputmode="decimal" data-k="${a.k}" value="${esc(saved[key + '.' + a.k] || '')}" aria-label="${esc(a.k)}"><span class="au">${esc(a.unit)}</span><span class="fb" data-fb="${a.k}"></span></label>`).join('')}</div>`;
    }
    inputs += `<div class="pact">${p.answers || p.choice ? '<button type="button" class="btn small" data-check>Prüfen</button>' : ''}
      <button type="button" class="btn small" data-step>Lösung: nächster Schritt</button>
      <button type="button" class="btn small ghost" data-all>alle Schritte</button>
      <label class="self">Punkte <select data-score>${Array.from({ length: p.pts + 1 }, (_, i) => `<option${sc === i ? ' selected' : ''}>${i}</option>`).join('')}</select> / ${p.pts}</label></div>`;
  } else if (mode === 'paper') {
    inputs = `<div class="lines" style="height:${Math.min(14, 3 + p.pts) * 1.4}em"></div>`;
  }
  const sol = `<ol class="sol${mode === 'solution' ? ' open' : ''}">${p.sol.map((s, i) => `<li data-i="${i}"${mode === 'solution' ? '' : ' hidden'}>${s}</li>`).join('')}</ol>`;
  return `<section class="part" data-l="${p.l}"><h4><span class="pl">(${p.l})</span> <span class="pts">${p.pts} P.</span></h4><div class="q">${p.q}</div>${inputs}${mode === 'paper' ? '' : sol}</section>`;
}

function taskHTML(t, mode, nr) {
  const simLink = t.sim && mode === 'work' ? `<a class="btn small" href="#/sim/${t.sim.id}/${t.id}">Diese Schaltung im Simulator öffnen</a>` : '';
  return `<article class="task" data-id="${t.id}">
    <header class="th"><h2>Aufgabe ${nr ?? t.nr} <span class="mut">· ${esc(TOPICS[t.topic])}</span></h2><span class="tp">${t.points} Punkte</span></header>
    <h3 class="tt">${esc(t.title)}</h3>
    <div class="ttext">${t.text}</div>
    <div class="tfigs">${figure(t)}${signal(t.sig)}</div>${simLink}
    ${t.parts.map((p) => partHTML(t, p, mode)).join('')}
  </article>`;
}

function wireTask(root, t) {
  root.querySelectorAll('.part').forEach((sec) => {
    const p = t.parts.find((x) => x.l === sec.dataset.l);
    const key = `${t.id}.${p.l}`;
    const sol = sec.querySelectorAll('.sol li');
    const setScore = (v) => {
      const pr = progress();
      pr[t.id] = { ...(pr[t.id] || {}), [p.l]: v };
      store.set('progress', pr);
      const sel = sec.querySelector('[data-score]');
      if (sel) sel.value = String(v);
    };
    sec.querySelectorAll('input[type=text]').forEach((el) => el.addEventListener('change', () => {
      const s = store.get('ans', {}); s[`${key}.${el.dataset.k}`] = el.value; store.set('ans', s);
    }));
    sec.querySelectorAll('input[type=radio]').forEach((el) => el.addEventListener('change', () => {
      const s = store.get('ans', {}); s[`${key}.c`] = Number(el.value); store.set('ans', s);
    }));
    const chk = sec.querySelector('[data-check]');
    if (chk) chk.addEventListener('click', () => {
      let n = 0, ok = 0;
      for (const a of p.answers || []) {
        const el = sec.querySelector(`input[data-k="${a.k}"]`);
        const r = checkAnswer(a, el.value);
        n++; if (r.ok) ok++;
        const fb = sec.querySelector(`[data-fb="${a.k}"]`);
        fb.textContent = r.msg; fb.className = 'fb ' + (r.ok ? 'ok' : 'no');
        el.classList.toggle('ok', r.ok); el.classList.toggle('no', !r.ok);
      }
      if (p.choice) {
        const sel = sec.querySelector('input[type=radio]:checked');
        n++;
        const good = sel && Number(sel.value) === p.choice.ok;
        if (good) ok++;
        sec.querySelectorAll('.opt').forEach((o, i) => {
          o.classList.toggle('ok', i === p.choice.ok && !!sel);
          o.classList.toggle('no', !!sel && Number(sel.value) === i && i !== p.choice.ok);
        });
      }
      setScore(Math.round((p.pts * ok) / n));
    });
    const step = sec.querySelector('[data-step]');
    if (step) step.addEventListener('click', () => {
      const hid = [...sol].find((li) => li.hidden);
      if (hid) hid.hidden = false;
      if (![...sol].some((li) => li.hidden)) step.disabled = true;
    });
    const all = sec.querySelector('[data-all]');
    if (all) all.addEventListener('click', () => { sol.forEach((li) => { li.hidden = false; }); if (step) step.disabled = true; });
    const sc = sec.querySelector('[data-score]');
    if (sc) sc.addEventListener('change', () => setScore(Number(sc.value)));
  });
}

// ---------------------------------------------------------------- Ansichten
const views = {
  home() {
    const done = TASKS.reduce((s, t) => s + taskScore(t.id), 0);
    const tot = TASKS.reduce((s, t) => s + t.points, 0);
    return `<header class="hero"><p class="kicker">GET 3 · HSD · Schaltvorgänge und Klausurvorbereitung</p>
      <h1>Lernheft Schaltvorgänge</h1>
      <p class="lead">Warum ${K('u_C')} und ${K('i_L')} nicht springen, wie man mit Laplace rechnet und wie die Klausur aussieht: mit Simulationen zum Anfassen, 20 neuen Klausuraufgaben samt Musterlösungen und Rechner-Tricks für den Casio ClassWiz.</p>
      <p class="prog">Dein Stand: <b>${done}</b> von ${tot} Punkten <span class="bar"><span style="width:${(100 * done) / tot}%"></span></span></p></header>
      <div class="cards">
        <a class="card" href="#/lernen"><h3>Lernen</h3><p>${LESSONS.length} Einheiten Schritt für Schritt, jede mit Rechenbeispiel, typischem Klausurfehler und Abkürzung.</p></a>
        <a class="card" href="#/beispiele"><h3>Beispiele Schritt für Schritt</h3><p>21 Klausuraufgaben, 3 pro Thema, durchgerechnet. Jeder Schritt markiert im Bild, worum es geht. Mit Auto-Modus.</p></a>
        <a class="card" href="#/sim"><h3>Simulator</h3><p>Schalter anklicken, Widerstände ziehen, Strom fließen sehen. τ, Tangente und 63-%-Marke laufen mit.</p></a>
        <a class="card" href="#/aufgaben"><h3>Aufgaben</h3><p>20 Aufgaben im Stil der Altklausuren, mit Eingabeprüfung und Lösung Schritt für Schritt.</p></a>
        <a class="card" href="#/klausur"><h3>Probeklausuren</h3><p>Zwei Klausuren im echten Aufbau, druckbar, mit Musterlösung.</p></a>
        <a class="card" href="#/tipps"><h3>Tipps und Rechner</h3><p>Komplexe Abkürzungen wie ${K('e^{-jk\\pi} = (-1)^k')}, Mathe-Kniffe und Casio-ClassWiz-Tricks.</p></a>
        <a class="card" href="#/videos"><h3>Videos</h3><p>Geprüfte deutsche Erklärvideos zu jedem Thema.</p></a>
      </div>
      <section class="paper"><h2>So ist die Klausur aufgebaut</h2>
      <table class="tab"><thead><tr><th>Aufgabe</th><th>Thema</th><th>Punkte (ca.)</th></tr></thead><tbody>
      <tr><td>1</td><td>Fourier-Reihe und Frequenzgang eines Netzwerks</td><td>25–31</td></tr>
      <tr><td>2</td><td>Schaltvorgang mit Laplace (Weg 2 oder 3)</td><td>22–27</td></tr>
      <tr><td>3–7</td><td>Schutzmaßnahmen, Single Choice, Drehstrom, Spannungsfall und Erwärmung, Leitungstheorie</td><td>je 8–16</td></tr>
      </tbody></table><p class="mut">90 Minuten, 90 Punkte. Ausgewertet aus den sieben Altklausuren WS 2023/24 bis SS 2026.</p></section>`;
  },
  lernen() {
    return `<h1>Lernen</h1><p class="lead">Von oben nach unten durcharbeiten. Die ersten sieben Einheiten sind Klausuraufgabe 2. Jede Einheit nennt die Folien der Vorlesung, auf die sie sich bezieht, und verlinkt die durchgerechneten Beispiele dazu.</p>
      <ol class="llist">${LESSONS.map((l) => `<li><a href="#/lern/${l.id}"><b>${esc(l.title)}</b><span class="mut">${prose(esc(l.short))}</span>${l.src ? `<span class="lref">${esc(l.src)}</span>` : ''}</a></li>`).join('')}</ol>`;
  },
  lern(id) {
    const l = LESSON[id];
    if (!l) return views.lernen();
    const i = LESSONS.indexOf(l);
    const vids = VIDEOS.filter((g) => g.lesson === l.id).flatMap((g) => g.items);
    return `<article class="paper lesson"><p class="kicker">Einheit ${i + 1} von ${LESSONS.length}${l.src ? ` · Vorlesung: ${esc(l.src)}` : ''}</p><h1>${esc(l.title)}</h1>
      ${l.body}
      <aside class="box err"><h4>Typischer Klausurfehler</h4><p>${l.mistake}</p></aside>
      <aside class="box tip"><h4>Abkürzung</h4><p>${l.tip}</p></aside>
      ${l.embed === 'line' ? '<h2>Selbst ausprobieren</h2><div class="embed" id="embed"></div>' : ''}
      ${exLinks(l.id)}
      <div class="links">${l.sim ? `<a class="btn" href="#/sim/${l.sim}">Im Simulator ausprobieren</a>` : ''}
        ${l.tasks.map((t) => `<a class="btn ghost" href="#/aufgabe/${t}">Aufgabe ${TASK[t].nr}: ${esc(TASK[t].title)}</a>`).join('')}</div>
      ${vids.length ? `<h3>Passende Videos</h3>${videoCards(vids)}` : ''}
      <nav class="pn">${i > 0 ? `<a href="#/lern/${LESSONS[i - 1].id}">← ${esc(LESSONS[i - 1].title)}</a>` : '<span></span>'}${i < LESSONS.length - 1 ? `<a href="#/lern/${LESSONS[i + 1].id}">${esc(LESSONS[i + 1].title)} →</a>` : ''}</nav></article>`;
  },
  beispiele() {
    return `<h1>Beispiele Schritt für Schritt</h1><p class="lead">Drei durchgerechnete Aufgaben pro Klausurthema, neu geschrieben im Stil der Altklausuren. <b>Weiter</b> deckt den nächsten Schritt auf und markiert im Bild die passende Stelle (Periode, Fläche, Masche, Zeiger, Punkt auf der Kurve). <b>Auto</b> spielt alles ab, Pause hält an.</p>
      ${EX_TOPICS.map((t) => `<h2>${esc(t.label)} <span class="mut small">· ${esc(t.exam)} · Vorlesung ${esc(t.lec)}</span></h2>
      <ol class="exlist">${t.list.map((e, i) => `<li><a href="#/beispiel/${e.id}"><span class="nr">${i + 1}</span><b>${prose(esc(e.title))}</b><span class="mut">${e.steps.length} Schritte</span></a></li>`).join('')}</ol>`).join('')}`;
  },
  beispiel(id) {
    const e = EXAMPLE[id];
    if (!e) return views.beispiele();
    const t = topicOf(e);
    const i = t.list.indexOf(e);
    const all = EX_TOPICS.flatMap((x) => x.list);
    const j = all.indexOf(e);
    return playerHTML(e, t.label, i + 1) +
      `<nav class="pn">${j > 0 ? `<a href="#/beispiel/${all[j - 1].id}">← ${esc(all[j - 1].title)}</a>` : '<span></span>'}${j < all.length - 1 ? `<a href="#/beispiel/${all[j + 1].id}">${esc(all[j + 1].title)} →</a>` : ''}</nav>`;
  },
  simlist() {
    return `<h1>Simulator</h1><p class="lead">Geschlossene Lösung (Matrix-Exponential, abschnittsweise). Die Tests vergleichen jede Kurve mit einem numerischen Runge-Kutta-Löser und mit den Formeln der Vorlesung.</p>
      <div class="cards">${SIMS.map((s) => `<a class="card" href="#/sim/${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.intro)}</p></a>`).join('')}</div>`;
  },
  sim(id, taskId) {
    const s = SIMS.find((x) => x.id === id);
    if (!s) return views.simlist();
    const t = taskId && TASK[taskId];
    return `<h1>${esc(s.title)}</h1>${t ? `<p class="lead">Voreinstellung aus <a href="#/aufgabe/${t.id}">Aufgabe ${t.nr}: ${esc(t.title)}</a>.</p>` : ''}<div id="simhost"></div>`;
  },
  aufgaben() {
    return `<h1>Aufgaben</h1><p class="lead">Gleicher Stil und gleiche Schwierigkeit wie die Altklausuren, neu geschrieben. Zahlen eintippen (Komma oder Punkt), prüfen lassen, dann die Lösung Schritt für Schritt aufdecken.</p>
      ${Object.entries(TOPICS).map(([k, label]) => `<h2>${esc(label)}</h2><ul class="tlist">${TASKS.filter((t) => t.topic === k).map((t) => `<li><a href="#/aufgabe/${t.id}"><span class="nr">${t.nr}</span><b>${esc(t.title)}</b><span class="sc">${taskScore(t.id)}/${t.points} P.</span></a></li>`).join('')}</ul>`).join('')}`;
  },
  aufgabe(id) {
    const t = TASK[id];
    if (!t) return views.aufgaben();
    const i = TASKS.indexOf(t);
    return `<div class="paper">${taskHTML(t, 'work')}</div>
      <nav class="pn">${i > 0 ? `<a href="#/aufgabe/${TASKS[i - 1].id}">← Aufgabe ${i}</a>` : '<span></span>'}${i < TASKS.length - 1 ? `<a href="#/aufgabe/${TASKS[i + 1].id}">Aufgabe ${i + 2} →</a>` : ''}</nav>`;
  },
  klausurlist() {
    return `<h1>Probeklausuren</h1><p class="lead">Aufbau wie die echte Klausur: Aufgabe 1 Fourier, Aufgabe 2 Schaltvorgang, dann Netze. 90 Minuten Zeit nehmen, ausdrucken oder am Bildschirm lösen.</p>
      <div class="cards">${EXAMS.map((e) => `<div class="card"><h3>${esc(e.title)}</h3><p>${e.tasks.length} Aufgaben, ${e.points} Punkte</p>
        <p><a class="btn small" href="#/klausur/${e.id}">Aufgabenblatt</a> <a class="btn small ghost" href="#/klausur/${e.id}/loesung">Musterlösung</a></p></div>`).join('')}</div>`;
  },
  klausur(id, sol) {
    const e = EXAMS.find((x) => x.id === id);
    if (!e) return views.klausurlist();
    return `<div class="noprint ctrl"><button type="button" class="btn" onclick="window.print()">Drucken (Strg+P)</button>
      <a class="btn ghost" href="#/klausur/${e.id}${sol ? '' : '/loesung'}">${sol ? 'Aufgabenblatt' : 'Musterlösung'}</a></div>
      <div class="exam paper"><header class="eh"><div><b>GET 3 · ${esc(e.title)}${sol ? ' · Musterlösung' : ''}</b><br>Bearbeitungszeit 90 Minuten · Hilfsmittel: Taschenrechner, Formelsammlung</div><div class="pbox">Punkte: ____ / ${e.points}</div></header>
      ${sol ? '' : '<p class="mut">Rechenweg angeben. Ergebnisse ohne nachvollziehbaren Weg werden nicht gewertet.</p>'}
      ${e.tasks.map((tid, i) => taskHTML(TASK[tid], sol ? 'solution' : 'paper', i + 1)).join('<div class="pb"></div>')}</div>`;
  },
  tipps() {
    const row = ([tex, why]) => `<tr><td>${K(tex, false)}</td><td>${esc(why)}</td></tr>`;
    return `<article class="paper"><h1>Tipps und Abkürzungen</h1>
      <p class="lead">Alles hier ist in den Tests numerisch nachgeprüft. Lerne die erste Tabelle auswendig: Sie spart in Aufgabe 1 (Fourier) und Aufgabe 7 (Leitung) die meiste Zeit.</p>
      <h2>Komplexe Zahlen</h2><table class="tab tips"><tbody>${COMPLEX.map(row).join('')}</tbody></table>
      <h2>Mathe-Abkürzungen</h2><table class="tab tips"><tbody>${MATH.map(row).join('')}</tbody></table>
      <h2>Laplace-Kontrollen</h2><table class="tab tips"><tbody>${LAPLACE.map(row).join('')}</tbody></table>
      <h2>Fourier-Integrale in drei Zeilen</h2>
      <ol class="steps"><li>Symmetrie prüfen und alle Koeffizienten streichen, die null sein müssen.</li>
      <li>Komplex ansetzen: ${K('c_k = \\frac1T\\int u\\,e^{-jk\\omega t}dt')} ist oft kürzer als ${K('a_k')} und ${K('b_k')} getrennt. Stammfunktion ${K('\\frac{e^{-jk\\omega t}}{-jk\\omega}')}.</li>
      <li>Grenzen einsetzen und sofort mit ${K('\\omega T = 2\\pi')} vereinfachen: ${K('e^{-jk\\omega T/2} = (-1)^k')}, ${K('e^{-jk\\omega T} = 1')}. Am Ende ${K('A_k = 2|c_k|')}.</li></ol>
      <h2>Casio ClassWiz (fx-991DE CW / X)</h2><p class="box tip">${esc(CASIO_NOTE)}</p>
      ${CASIO.map((c) => `<h3>${esc(c.h)}</h3>${c.p ? `<p>${c.p}</p>` : ''}${c.list ? `<ul>${c.list.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}`).join('')}
      <h3>Beispiel: Stichleitung l = λ/6 mit Kurzschluss, ${K('Z_W = 50\\,\\Omega')}</h3>
      <ol class="steps"><li>Normaler Modus, Grad: ${K('\\beta l = 360^\\circ/6 = 60^\\circ')}, ${K('\\tan 60^\\circ')} → STO A (≈ 1,732).</li>
      <li>Komplex-Modus: ${K('Z_e = j\\cdot 50\\cdot A')} → ${K('j\\,86{,}6\\,\\Omega')}, also induktiv.</li>
      <li>Kontrolle: ${K('l < \\lambda/4')} und Kurzschluss ⇒ induktiv ✓.</li></ol>
      </article>`;
  },
  videos() {
    return `<h1>Videos</h1><p class="lead">Deutsch, kuratiert, jede Adresse am 21.12.2026 bei YouTube geprüft. Das Video wird erst beim Klick geladen (youtube-nocookie).</p>
      ${VIDEOS.map((g) => `<h2>${esc(g.topic)}</h2>${videoCards(g.items)}`).join('')}`;
  },
};

function exLinks(lessonId) {
  const ts = EX_TOPICS.filter((t) => t.lessons.includes(lessonId));
  if (!ts.length) return '';
  return `<h3>Durchgerechnete Beispiele</h3><ul class="exl">${ts.flatMap((t) => t.list.map((e) => `<li><a href="#/beispiel/${e.id}">${esc(e.title)}</a> <span class="mut">(${esc(t.label)}, ${e.steps.length} Schritte)</span></li>`)).join('')}</ul>`;
}
function videoCards(items) {
  return `<div class="vids">${items.map((v) => `<div class="vid" data-id="${v.id}"><div class="vframe"><button type="button" class="btn vplay" data-v="${v.id}" aria-label="Video laden: ${esc(v.title)}">▶ Video laden</button></div>
    <h4>${esc(v.title)}</h4><p class="mut">${esc(v.ch)}</p><p>${esc(v.why)}</p><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">auf YouTube öffnen</a></div>`).join('')}</div>`;
}
function wireVideos(root) {
  root.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => {
    b.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.v}?autoplay=1" title="YouTube-Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  }));
}

// ---------------------------------------------------------------- Router
const TABS = [['', 'Start'], ['lernen', 'Lernen'], ['beispiele', 'Beispiele'], ['sim', 'Simulator'], ['aufgaben', 'Aufgaben'], ['klausur', 'Klausur'], ['tipps', 'Tipps'], ['videos', 'Videos']];
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [a, b, c] = parts;
  let html, tab = a || '';
  if (!a) html = views.home();
  else if (a === 'lernen') html = views.lernen();
  else if (a === 'lern') { html = views.lern(b); tab = 'lernen'; }
  else if (a === 'beispiele') html = views.beispiele();
  else if (a === 'beispiel') { html = views.beispiel(b); tab = 'beispiele'; }
  else if (a === 'sim') html = b ? views.sim(b, c) : views.simlist();
  else if (a === 'aufgaben') html = views.aufgaben();
  else if (a === 'aufgabe') { html = views.aufgabe(b); tab = 'aufgaben'; }
  else if (a === 'klausur') html = b ? views.klausur(b, c === 'loesung') : views.klausurlist();
  else if (a === 'tipps') html = views.tipps();
  else if (a === 'videos') html = views.videos();
  else html = views.home();
  main.innerHTML = html;
  document.querySelectorAll('.reiter a').forEach((el) => el.classList.toggle('on', el.dataset.tab === tab));
  const titles = { beispiele: 'Beispiele', beispiel: EXAMPLE[b]?.title, lernen: 'Lernen', lern: LESSON[b]?.title, sim: 'Simulator', aufgaben: 'Aufgaben', aufgabe: TASK[b] ? `Aufgabe ${TASK[b].nr}` : 'Aufgaben', klausur: 'Probeklausur', tipps: 'Tipps', videos: 'Videos' };
  document.title = (a && titles[a] ? titles[a] + ' · ' : '') + 'GET 3 Schaltvorgänge';
  math(main);
  if (a === 'sim' && b) {
    const host = document.getElementById('simhost');
    if (b === 'leitung') cleanup = mountLine(host);
    else if (MODEL[b]) {
      const t = c && TASK[c];
      cleanup = mountSim(host, b, t && t.sim ? t.sim : null);
    }
  }
  if (a === 'lern' && LESSON[b]?.embed === 'line') cleanup = mountLine(document.getElementById('embed'));
  if (a === 'aufgabe' && TASK[b]) wireTask(main, TASK[b]);
  if (a === 'beispiel' && EXAMPLE[b]) cleanup = mountPlayer(main.querySelector('.ex'), EXAMPLE[b], { math });
  wireVideos(main);
  if (!location.hash.includes('#keep')) window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

document.getElementById('rail').innerHTML = TABS.map(([h, l]) => `<a href="#/${h}" data-tab="${h}">${l}</a>`).join('');
window.addEventListener('hashchange', route);
route();
export { fmt };
