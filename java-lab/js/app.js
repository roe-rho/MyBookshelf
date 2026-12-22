import { esc, highlight } from './highlight.js'; import { createEditor } from './editor.js'; import { mount } from './viz-core.js';
import { load, save, TABS } from './store.js'; import { run as runJava, ENGINES } from './engine.js'; import { normalize, findMain, lineCount } from './source.js';
import { combine, results, plain } from './harness.js'; import { brokenRules } from './bans.js'; import { explain } from './javac-help.js'; import { score, points, sameAnswer } from './score.js';
import viz1 from './viz-info1.js'; import viz2 from './viz-info2.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S = load(), t = (de, en) => S.lang === 'de' ? de : en, L = (o) => o[S.lang], isMac = /Mac|iPhone|iPad/.test(navigator.platform), CTRL = () => isMac ? 'Cmd' : t('Strg', 'Ctrl');
const VIZ = { info1: viz1, info2: viz2 }, vizState = {}, quizState = {};
const NAMES = { lernen: ['Lernen', 'Study'], aufgaben: ['Aufgaben', 'Tasks'], klausur: ['Klausur', 'Exam'] };
const tabName = (x) => { const [i, k] = x.split('-'); return `Info ${i.slice(-1)} ${t(...NAMES[k])}`; };
const DATA = {}; let harness = '', tab = TABS[0], item = null, last = {}, running = null, otab = 'console', saveT = 0, loadedId = null;
const persist = () => { clearTimeout(saveT); saveT = setTimeout(() => save(S), 250); }, flush = () => { clearTimeout(saveT); return save(S); };
const items = (x = tab) => { const [i, k] = x.split('-'); return DATA[i][k]; }, kind = () => tab.split('-')[1];
const FREE = 'class Main {\n    public static void main(String[] args) {\n        System.out.println("Hallo");\n    }\n}\n';

/* ---------- editor ---------- */
const ed = createEditor($('#ed'), { onChange(v) { if (!loadedId) return; const start = item ? item.start : FREE; if (v === start) delete S.code[loadedId]; else S.code[loadedId] = v; persist(); } });
function loadEditor() {
  const id = item ? item.id : tab + '-frei'; if (id === loadedId) return; running?.ctl.abort(new Error('cancelled')); loadedId = id;
  ed.load(item?.art === 'trace' ? item.start : S.code[id] ?? (item ? item.start : FREE), { readOnly: item?.art === 'trace', label: t('Java-Editor', 'Java editor') });
  $('#stdin').value = S.stdin[id] || ''; last = {}; renderConsole(); renderTests(); showOut('console');
}
/* ---------- navigation ---------- */
function route() {
  const m = /^#\/(info[12])\/(lernen|aufgaben|klausur)(?:\/(\d+))?$/.exec(location.hash); const nt = m ? `${m[1]}-${m[2]}` : TABS[0]; const list = items(nt);
  const it = list.find((x) => m && m[3] ? x.nr === +m[3] : x.id === S.sel[nt]) || list[0] || null; const changed = nt !== tab || it !== item;
  tab = nt; item = it; if (it) S.sel[nt] = it.id; persist(); render(); if (changed) { $('#doc').scrollTop = 0; if (matchMedia('(max-width: 900px)').matches) scrollTo(0, 0); }
}
const href = (tb, nr) => `#/${tb.replace('-', '/')}${nr ? '/' + nr : ''}`;
/* ---------- left pane ---------- */
function renderTop() {
  document.documentElement.lang = S.lang; document.title = `Java-Lab: ${tabName(tab)}`;
  $('#tabs').innerHTML = TABS.map((x, i) => `<a href="${href(x)}" ${x === tab ? 'aria-current="page"' : ''} title="Alt+${i + 1}">${tabName(x)}</a>`).join(''); $('#tabs').setAttribute('aria-label', t('Bereiche', 'Sections'));
  const cur = $('#tabs [aria-current]'), nav = $('#tabs'); if (cur.offsetLeft - nav.offsetLeft < nav.scrollLeft || cur.offsetLeft - nav.offsetLeft + cur.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = cur.offsetLeft - nav.offsetLeft - 20;
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === S.lang)); $('#help').textContent = t('Hilfe', 'Help'); $('#home').title = t('Zurück zum Bücherregal', 'Back to the bookshelf');
}
function renderSide() {
  const old = $('#side input'), q = old && $('#side').dataset.tab === tab ? old.value : '', focus = document.activeElement === old && old; $('#side').dataset.tab = tab;
  const n = items().length, d = items().filter((x) => S.done[x.id]).length, k = kind();
  $('#side').innerHTML = `${n ? `<input type="search" placeholder="${t('Suchen', 'Search')} (${CTRL()}+K)" aria-label="${t('Liste durchsuchen', 'Search the list')}"><ul></ul><p>${d} / ${n} ${t('geschafft', 'done')}</p>` : ''}${k === 'aufgaben' && n && n < 25 ? `<p>${t(`Aufgaben ${n + 1} bis 25 kommen in Schritt 2.`, `Tasks ${n + 1} to 25 come in step 2.`)}</p>` : ''}${n ? '' : `<p>${t('Hier ist noch nichts.', 'Nothing here yet.')}</p>`}`;
  const inp = $('#side input'); if (!inp) return; inp.value = q;
  const list = () => { const s = inp.value.trim().toLowerCase(), f = items().filter((x) => !s || [x.nr, x.titel.de, x.titel.en, x.thema?.de, x.thema?.en, x.quelle].join(' ').toLowerCase().includes(s)); $('#side ul').innerHTML = f.map((x) => `<li><a href="${href(tab, x.nr)}" ${x === item ? 'aria-current="true"' : ''}><span class="nr">${x.nr}</span><span>${esc(L(x.titel))}${x.thema ? `<small>${esc(L(x.thema))}</small>` : ''}</span><span class="ck">${S.done[x.id] ? `<span aria-label="${t('geschafft', 'done')}">✓</span>` : ''}</span></a></li>`).join('') || `<li><p>${t('Nichts gefunden.', 'Nothing found.')}</p></li>`; };
  inp.oninput = list; inp.onkeydown = (e) => { if (e.key === 'Enter') { const a = $('#side li a'); if (a) location.hash = a.getAttribute('href'); } if (e.key === 'Escape' && inp.value) { e.preventDefault(); inp.value = ''; list(); } }; list(); if (focus) inp.focus();
}
const html = (s) => s.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>');
const numbered = (src) => src.trimEnd().split('\n').map((l, i) => `<span class="ln" data-n="${i + 1}">${highlight(l) || ' '}</span>`).join('');
function renderDoc() {
  const d = $('#doc'), top = d.scrollTop, open = $$('details[open]', d).map((x) => x.dataset.k), same = d.dataset.id === (item?.id || tab); d.dataset.id = item?.id || tab; clearInterval(clockT);
  if (!item) { const [i] = tab.split('-'), n = i.slice(-1); d.innerHTML = `<h1>${tabName(tab)}</h1><p>${kind() === 'aufgaben' ? t(`Die 25 Aufgaben für Info ${n} kommen in Schritt 2.`, `The 25 tasks for Info ${n} come in step 2.`) : t(`Die fünf Klausuren für Info ${n} kommen in Schritt 2.`, `The five exams for Info ${n} come in step 2.`)}</p><p>${t(`Bis dahin finden Sie den ganzen Stoff unter <a href="${href(i + '-lernen')}">Info ${n} Lernen</a>. Der Editor rechts ist frei zum Ausprobieren.`, `Until then the full material is under <a href="${href(i + '-lernen')}">Info ${n} Study</a>. The editor on the right is free for experiments.`)}</p>`; return; }
  if (kind() === 'lernen') renderLesson(d); else renderTask(d);
  if (same) { for (const k of open) { const x = $(`details[data-k="${k}"]`, d); if (x && !x.classList.contains('lock')) x.open = true; } d.scrollTop = top; }
}
function renderLesson(d) {
  const info = tab.split('-')[0]; d.innerHTML = `<h1>${esc(L(item.titel))}</h1><p class="src">${esc(item.quelle)}</p>` + item.inhalt.map((b, i) => {
    if (b.h) return `<h2>${L(b.h)}</h2>`; if (b.t) return `<div>${html(L(b.t))}</div>`; if (b.bild) return `<div class="pic">${html(L(b.bild))}</div>`; if (b.falle) return `<div class="trap"><b class="h">${t('Klausurfalle:', 'Exam trap:')}</b> ${html(L(b.falle))}</div>`; if (b.viz) return `<div data-viz="${b.viz}"></div>`;
    const c = b.code || b.quiz, src = `<pre><code>${highlight(c.quelle)}</code></pre>`;
    if (b.code) return `<div class="code">${src}<pre class="o">${esc(c.ausgabe)}</pre><div class="cb"><span>${t('oben Code, unten Ausgabe', 'code above, output below')}</span><button type="button" class="btn" data-load="${i}">${t('In den Editor', 'Open in editor')}</button></div></div>`;
    return `<div class="quiz"><h2>${t('Kurz geprüft: Was gibt das Programm aus?', 'Quick check: what does the program print?')}</h2><div class="code">${src}</div><form class="row" data-quiz="${i}"><input aria-label="${t('Ihre Antwort', 'Your answer')}" autocomplete="off" spellcheck="false"><button class="btn pri">${t('Prüfen', 'Check')}</button><button type="button" class="btn" data-show>${t('Lösung zeigen', 'Show answer')}</button></form><div data-fb aria-live="polite"></div></div>`; }).join('') +
    `<div class="row"><button type="button" class="btn" id="learned" aria-pressed="${!!S.done[item.id]}">${S.done[item.id] ? t('✓ Gelernt', '✓ Learned') : t('Als gelernt markieren', 'Mark as learned')}</button>${items()[items().indexOf(item) + 1] ? `<a class="btn" style="text-decoration:none;color:inherit" href="${href(tab, item.nr + 1)}">${t('Nächstes Thema', 'Next topic')}</a>` : ''}</div>`;
  $$('[data-viz]', d).forEach((el) => mount(el, VIZ[info][el.dataset.viz], S.lang, vizState[info + el.dataset.viz] ||= {}));
  $$('[data-load]', d).forEach((b) => { b.onclick = () => { ed.replace(item.inhalt[b.dataset.load].code.quelle + '\n'); toast(t(`Geladen. ${CTRL()}+Z holt Ihren Code zurück.`, `Loaded. ${CTRL()}+Z brings your code back.`)); $('#right').scrollIntoView({ block: 'nearest' }); }; });
  $$('[data-quiz]', d).forEach((f) => { const q = item.inhalt[f.dataset.quiz].quiz, st = quizState[item.id] ||= { v: '', r: '' }, inp = $('input', f), fb = f.nextElementSibling; inp.value = st.v; const show = () => { const ok = sameAnswer(st.v, q.antwort); fb.innerHTML = !st.r ? '' : st.r === 'show' || ok ? `<p>${st.r === 'show' ? '' : `<b class="good">${t('Richtig.', 'Correct.')}</b> `}<code>${esc(q.antwort)}</code>. ${L(q)}</p>` : `<p class="badt">${t('Noch nicht. Gehen Sie das Programm Zeile für Zeile durch.', 'Not yet. Walk through the program line by line.')}</p>`; }; f.onsubmit = (e) => { e.preventDefault(); st.r = st.v.trim() ? 'try' : ''; show(); }; $('[data-show]', f).onclick = () => { st.r = 'show'; show(); }; inp.oninput = () => { st.v = inp.value; }; show(); });
  $('#learned').onclick = () => { if (S.done[item.id]) delete S.done[item.id]; else S.done[item.id] = true; persist(); renderSide(); const b = $('#learned'); b.textContent = S.done[item.id] ? t('✓ Gelernt', '✓ Learned') : t('Als gelernt markieren', 'Mark as learned'); b.setAttribute('aria-pressed', !!S.done[item.id]); };
}
/* ---------- tasks and exams ---------- */
let clockT = 0; const exam = () => item && S.exam[item.id], live = () => { const e = exam(); return !!e && e.end === null; };
const left = () => Math.ceil((exam().start + item.minuten * 60000 - Date.now()) / 1000), mmss = (s) => { s = Math.max(0, s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function renderTask(d) {
  const isEx = kind() === 'klausur', on = live(), hints = S.hints[item.id] || 0, checked = !!S.checked[item.id];
  d.innerHTML = `<h1>${item.nr}. ${esc(L(item.titel))}</h1><p class="src">${esc(L(item.thema))}${item.schwer ? ` · ${t('Schwierigkeit', 'Difficulty')} ${item.schwer} / 3` : ''}</p>${isEx ? '<div class="exam" id="exam"></div>' : ''}${html(L(item.text))}${wordKey()}` +
    (item.verbote?.length ? `<h2>${t('Regeln', 'Rules')}</h2><ul>${item.verbote.map((v) => `<li>${L(v)}</li>`).join('')}</ul>` : '') + (item.art === 'trace' ? '<div id="trace"></div>' : '') + (item.art === 'fehler' ? '<div id="snips"></div>' : '') +
    `<h2>${t('Hinweise', 'Hints')}</h2>${item.hinweise.map((h, i) => { const lock = on || i > hints; return `<details class="acc ${lock ? 'lock' : ''}" data-k="h${i}" data-h="${i}"><summary>${t('Hinweis', 'Hint')} ${i + 1}${lock ? ` (${on ? t('nach der Abgabe', 'after submission') : t(`erst Hinweis ${i} öffnen`, `open hint ${i} first`)})` : ''}</summary>${lock ? '' : `<div>${html(L(h))}</div>`}</details>`; }).join('')}` +
    (item.loesung ? `<h2>${t('Musterlösung', 'Model solution')}</h2><details class="acc ${on ? 'lock' : ''}" data-k="sol"><summary>${t('Lösung mit Erklärung', 'Solution with explanation')}${on ? ` (${t('nach der Abgabe', 'after submission')})` : ''}</summary>${on ? '' : `<div><div class="code"><pre id="sol">${numbered(item.loesung)}</pre></div><p>${t('Zeilennummer anklicken, um die Stelle zu markieren.', 'Click a line number to highlight the place.')}</p><div class="ex">${item.erkl.map((x) => `<button type="button" aria-pressed="false" data-z="${x.zeile.join(',')}">${x.zeile.length > 1 ? t('Zeilen', 'Lines') : t('Zeile', 'Line')} ${x.zeile.join(', ')}</button><p>${L(x)}</p>`).join('')}</div><h2>${t('Komplexität', 'Complexity')}</h2><p>${L(item.komplex)}</p><h2>${t('Typische Fallen', 'Common pitfalls')}</h2><ul>${item.fallen.map((f) => `<li>${L(f)}</li>`).join('')}</ul></div>`}</details>` : '');
  $$('details.lock summary', d).forEach((s) => { s.onclick = (e) => e.preventDefault(); });
  $$('[data-h]', d).forEach((x) => { x.ontoggle = () => { const i = +x.dataset.h; if (x.open && !x.classList.contains('lock') && i + 1 > (S.hints[item.id] || 0) && i < 3) { S.hints[item.id] = i + 1; persist(); if (i < 2) renderDoc(); } }; });
  $$('.ex button', d).forEach((b) => { b.onclick = () => { const was = b.getAttribute('aria-pressed') === 'true', z = b.dataset.z.split(','); $$('.ex button', d).forEach((x) => x.setAttribute('aria-pressed', false)); $$('#sol .ln', d).forEach((l) => l.classList.toggle('on', !was && z.includes(l.dataset.n))); b.setAttribute('aria-pressed', !was); if (!was) $('#sol .on', d)?.scrollIntoView({ block: 'nearest' }); }; });
  if (item.art === 'trace') renderTrace($('#trace'), checked && !on, on); if (item.art === 'fehler') renderSnips($('#snips'), checked && !on, on); if (isEx) renderExam();
}
const answers = () => S.answers[item.id] ||= [];
function renderTrace(el, shown, on) {
  const a = answers(); el.innerHTML = `<form class="tr">${item.zeilen.map((z, i) => { const ok = sameAnswer(a[i], z.antwort); return `<div class="tl"><label for="tr${i}">${t('Zeile', 'Line')} ${i + 1}</label><button type="button" class="lnk" data-go="${i + 1}" aria-label="${t(`Zeile ${i + 1} im Code zeigen`, `Show line ${i + 1} in the code`)}">Code ${codeLine(item.start, i + 1)}</button></div><input id="tr${i}" data-i="${i}" autocomplete="off" spellcheck="false" autocapitalize="off" class="${shown ? ok ? 'ok' : 'no' : ''}">${shown ? `<div class="fb">${ok ? `<b class="good">${t('Richtig.', 'Correct.')}</b>` : `<b class="badt">${t('Falsch.', 'Wrong.')}</b> <code>${esc(z.antwort)}</code>`} ${L(z)}</div>` : ''}`; }).join('')}${on ? '' : `<span></span><div class="row"><button class="btn pri">${t('Prüfen', 'Check')}</button>${shown ? `<button type="button" class="btn" id="again">${t('Neu versuchen', 'Try again')}</button>` : ''}</div>`}</form>`; wireAnswers(el);
  $$('[data-go]', el).forEach((b) => { b.onclick = () => showLine(codeLine(ed.value, +b.dataset.go)); });
}
function renderSnips(el, shown, on) {
  const a = answers(), O = { C: t('Compilerfehler', 'Compile error'), L: t('Laufzeitfehler', 'Runtime error'), OK: t('korrekt', 'correct') };
  el.innerHTML = `<h2>${t('Teil a: Schnipsel', 'Part a: snippets')}</h2>${item.klassen ? `<div class="sn"><b>${t('Diese Klassen sind gegeben:', 'These classes are given:')}</b><pre><code>${highlight(item.klassen)}</code></pre></div>` : ''}<form>${item.schnipsel.map((s, i) => { const ok = a[i] === s.art; return `<div class="sn"><label for="sn${i}"><b>${i + 1}.</b></label><pre><code>${highlight(s.code)}</code></pre><select id="sn${i}" data-i="${i}"><option value="">${t('Bitte wählen', 'Please choose')}</option>${Object.entries(O).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>${shown ? `<p>${ok ? `<b class="good">${t('Richtig.', 'Correct.')}</b>` : `<b class="badt">${t('Falsch:', 'Wrong:')}</b> ${O[s.art]}.`} ${L(s)}</p>` : ''}</div>`; }).join('')}${on ? '' : `<div class="row"><button class="btn pri">${t('Prüfen', 'Check')}</button>${shown ? `<button type="button" class="btn" id="again">${t('Neu versuchen', 'Try again')}</button>` : ''}</div>`}</form><h2>${t('Teil b: Klasse reparieren', 'Part b: repair the class')}</h2><p>${t('Im Editor rechts. „Testen“ prüft Ihre Reparatur.', 'In the editor on the right. “Test” checks your repair.')}</p>`; wireAnswers(el);
}
function wireAnswers(el) {
  const a = answers(); $$('[data-i]', el).forEach((x) => { x.value = a[x.dataset.i] ?? ''; x.oninput = () => { while (a.length < +x.dataset.i) a.push(null); a[x.dataset.i] = x.value; persist(); }; });
  $('form', el).onsubmit = (e) => { e.preventDefault(); if (live()) return; if (!a.some((x) => x)) return toast(t('Bitte erst mindestens eine Antwort eingeben.', 'Please enter at least one answer first.')); S.checked[item.id] = true; doneCheck(); persist(); renderDoc(); buttons(); };
  const g = $('#again', el); if (g) g.onclick = () => { delete S.checked[item.id]; delete S.answers[item.id]; persist(); renderDoc(); buttons(); $('[data-i]')?.focus(); };
}
/** Number of the code line that carries the comment // Zeile n (0 if it was deleted). */
const codeLine = (src, n) => src.split('\n').findIndex((l) => new RegExp(`// Zeile ${n}\\s*$`).test(l)) + 1;
function showLine(n) {
  if (!n) return; ed.goto(n, 1); const v = ed.value.split('\n'), s = v.slice(0, n - 1).reduce((a, l) => a + l.length + 1, 0), k = v[n - 1]; ed.el.setSelectionRange(s + k.search(/\S/), s + k.length);
}
/** German comments in the starter code, explained for the English view. Only those that really occur. */
const WORDS = [['Dein Code', 'your code'], ['erwartet', 'expected output'], ['in drei Zeilen', 'on three lines'], ['das Bild aus der Aufgabe', 'the picture from the task'], ['zuerst die Meldungen', 'first the messages'], ['rekursiv', 'recursive'], ['ohne Schleife', 'without a loop'], ['Reicht das?', 'is that enough?'], ['Und das?', 'and that?'], ['Welche Attribute?', 'which attributes?'], ['Hier fehlt equals', 'equals is missing here'], ['Mit new Scanner(System.in) lesen Sie stattdessen aus dem Reiter "Eingabe"', 'with new Scanner(System.in) you read from the “Input” tab instead']];
const wordKey = () => {
  if (S.lang !== 'en' || !item.start || item.art === 'trace') return '';
  const c = (item.start.match(/\/\/.*$/gm) || []).join('\n'), w = WORDS.filter(([de]) => c.includes(de));
  return w.length ? `<p class="note">Comments in the code: ${w.map(([de, en]) => `<code>${de}</code> = ${en}`).join(', ')}.</p>` : '';
};
const allRight = () => item.art === 'trace' ? item.zeilen.every((z, i) => sameAnswer(answers()[i], z.antwort)) : item.art === 'fehler' ? item.schnipsel.every((s, i) => answers()[i] === s.art) : true;
function doneCheck() { const code = item.art === 'trace' || last.tests && last.tests.pass, ans = item.art === 'code' || S.checked[item.id]; if (code && ans && allRight() && !S.done[item.id]) { S.done[item.id] = true; persist(); renderSide(); } }
function renderExam() {
  const el = $('#exam'), e = exam(); if (!el) return; clearInterval(clockT); const facts = `<b>${item.punkte} ${t('Punkte', 'points')}</b><span>${item.minuten} ${t('Minuten', 'minutes')}</span>`;
  if (!e) { el.innerHTML = `${facts}<span class="sp"></span><button type="button" class="btn pri" id="go">${t('Klausur starten', 'Start exam')}</button><p>${t('Mit Uhr sind Hinweise und Lösung bis zur Abgabe gesperrt. Ohne Start üben Sie frei.', 'With the clock running, hints and solution stay locked until you submit. Without starting you practise freely.')}</p>`; $('#go').onclick = () => { S.exam[item.id] = { start: Date.now(), end: null }; delete S.checked[item.id]; delete S.answers[item.id]; persist(); renderDoc(); buttons(); }; return; }
  if (e.end === null) {
    el.innerHTML = `${facts}<span class="clock" role="timer"></span><span class="sp"></span><button type="button" class="btn pri" id="submit">${t('Abgeben', 'Submit')}</button>`; const id = item.id;
    const tick = () => { if (item?.id !== id || !live()) return clearInterval(clockT); const s = left(); $('.clock', el).textContent = mmss(s); if (s <= 0) { clearInterval(clockT); submit(true); } }; clockT = setInterval(tick, 500); $('#submit').onclick = () => submit(false); tick(); return;
  }
  el.innerHTML = `${facts}<b class="clock">${points(e.half ?? 0, S.lang)} / ${item.punkte}</b><span class="sp"></span><button type="button" class="btn" id="redo">${t('Neu starten', 'Start again')}</button><p>${t('Bearbeitungszeit', 'Time used')}: ${mmss(Math.min(item.minuten * 60, Math.round((e.end - e.start) / 1000)))}. ${last.exam && last.examId === item.id ? last.exam.parts.map(partText).join(' ') : ''}</p>`;
  $('#redo').onclick = () => { delete S.exam[item.id]; delete S.checked[item.id]; persist(); renderDoc(); buttons(); };
}
const partText = (p) => p.k === 'trace' ? t(`${p.ok} von ${p.n} Zeilen richtig.`, `${p.ok} of ${p.n} lines correct.`) : p.k === 'fehler' ? t(`Teil a: ${p.ok} von ${p.n} Schnipseln richtig.`, `Part a: ${p.ok} of ${p.n} snippets correct.`) : p.unchanged ? t('Code: unverändert, daher 0 Punkte.', 'Code: unchanged, so 0 points.') : p.rules ? t('Code: Eine Regel wurde verletzt, daher 0 Punkte.', 'Code: a rule was broken, so 0 points.') : t(`Code: ${p.ok} von ${p.n} Tests bestanden.`, `Code: ${p.ok} of ${p.n} tests passed.`);
async function submit(auto) {
  const it = item, e = exam(); if (!e || e.end !== null || e.busy) return; const btn = $('#submit'); if (btn) { btn.disabled = true; btn.textContent = t('Wird geprüft …', 'Checking …'); }
  Object.defineProperty(e, 'busy', { value: true, configurable: true, enumerable: false }); const end = Math.min(Date.now(), e.start + it.minuten * 60000); let tests = null; if (running) { running.ctl.abort(new Error('cancelled')); running = null; }
  if (it.art !== 'trace') { const r = await start(true); if (item !== it) { delete e.busy; return; } if (r.fail) { delete e.busy; toast(t('Abgabe nicht möglich: Der Code konnte nicht geprüft werden. Bitte noch einmal versuchen.', 'Could not submit: the code could not be checked. Please try again.')); if (btn) { btn.disabled = false; btn.textContent = t('Abgeben', 'Submit'); } return; } const x = r.tests; tests = { ok: x ? x.list.filter((q) => q.ok).length : 0, total: it.anzahlTests, changed: ed.value !== it.start, rules: x ? x.rules.length : 0 }; }
  const s = score(it, { answers: S.answers[it.id] || [], tests }); S.exam[it.id] = { start: e.start, end, half: s.half }; last.exam = s; last.examId = it.id; if (it.art !== 'code') S.checked[it.id] = true; doneCheck(); flush(); renderDoc(); buttons(); $('#doc').scrollTop = 0; toast(auto ? t('Die Zeit ist um, die Klausur wurde abgegeben.', 'Time is up, the exam was submitted.') : t(`Abgegeben: ${points(s.half, 'de')} von ${it.punkte} Punkten.`, `Submitted: ${points(s.half, 'en')} of ${it.punkte} points.`));
}
/* ---------- running ---------- */
const PH = { ce: ['Wird online übersetzt und gestartet …', 'Compiling and running online …'], wb: ['Zweiter Online-Dienst wird versucht …', 'Trying the second online service …'], local: ['Eingebauter Compiler startet …', 'Starting the built-in compiler …'], load: ['Eingebauter Compiler wird geladen …', 'Loading the built-in compiler …'], compile: ['Wird übersetzt …', 'Compiling …'], link: ['Wird vorbereitet …', 'Preparing …'], run: ['Programm läuft …', 'Program is running …'] };
async function start(tests) {
  if (running) { running.ctl.abort(new Error('cancelled')); return { fail: true }; }
  const it = item, src = normalize(ed.value), user = lineCount(ed.value), ctl = new AbortController(); let mainClass = tests ? 'JTests' : findMain(src); ed.mark([]);
  if (!tests && !mainClass) { last.run = { nomain: true }; showOut('console'); renderConsole(); return { fail: true }; }
  const rules = tests ? brokenRules(ed.value, it.verbote) : [], me = running = { ctl, tests, phase: 'ce' }; buttons(); showOut(tests ? 'tests' : 'console'); renderConsole(); renderTests(); let res;
  try {
    const r = await runJava({ source: tests ? combine(ed.value, harness, it.tests) : src, mainClass, stdin: $('#stdin').value, signal: ctl.signal, onPhase(p) { if (running === me) { me.phase = p; renderConsole(); renderTests(); } } }, S.engine);
    r.user = user; r.diagnostics = (r.diagnostics || []).filter((x) => !x.file || x.file === 'Main.java' || !/^jlab|JLab/.test(x.file)); res = { r };
    if (tests && r.status !== 'compile') { const list = results(r.out); r.out = plain(r.out); res.tests = { list, rules, total: it.anzahlTests, pass: list.length === it.anzahlTests && list.every((x) => x.ok) && !rules.length }; }
  } catch (e) { res = ctl.signal.aborted ? { cancelled: true, fail: true } : { error: e.message, fail: true }; }
  if (running === me) running = null; else if (running) return { fail: true };
  if (item !== it) { buttons(); return { fail: true }; }
  last.run = res; if (tests) last.tests = res.tests || null; last.isTest = tests;
  const errs = (res.r?.diagnostics || []).filter((d) => d.severity === 'error' && d.line >= 1 && d.line <= user); ed.mark(errs.map((d) => d.line)); if (res.tests) doneCheck();
  buttons(); renderConsole(); renderTests(); showOut(res.r?.status === 'compile' || res.fail ? 'console' : tests ? 'tests' : 'console'); return res;
}
const spin = () => `<p class="meta"><span class="spin"></span>${t(...PH[running.phase])}</p>`, engName = (e) => typeof ENGINES[e] === 'string' ? ENGINES[e] : L(ENGINES[e]);
function diagHtml(r) {
  const own = r.diagnostics.filter((d) => d.line <= r.user), errs = own.filter((d) => d.severity === 'error'), other = r.diagnostics.filter((d) => d.line > r.user && d.severity === 'error'); let h = '';
  if (r.status === 'compile') h += `<p class="tsum badt">${t('Der Code lässt sich nicht übersetzen.', 'The code does not compile.')}</p>`;
  h += own.map((d) => { const x = explain(d.message, S.lang); return `<div class="diag ${d.severity === 'error' ? '' : 'w'}"><button type="button" data-line="${d.line}" data-col="${d.col || 1}">${t('Zeile', 'Line')} ${d.line}</button><pre>${esc(d.message)}</pre>${x ? `<p>${x}</p>` : ''}</div>`; }).join('');
  if (!errs.length && other.length) { const brace = other.some((d) => /reached end of file|illegal start|expected/.test(d.message)); h += `<div class="diag"><p>${brace ? t('Vermutlich fehlt am Ende Ihres Codes eine schließende Klammer }.', 'There is probably a closing brace } missing at the end of your code.') : t('Die Tests finden Ihre Methode nicht. Sind Klassenname, Methodenname, Parameter und Rückgabetyp noch wie vorgegeben?', 'The tests cannot find your method. Are class name, method name, parameters and return type still as given?')}</p><pre>${esc(other[0].message)}</pre></div>`; }
  return h;
}
function renderConsole() {
  const el = $('#p-console'), x = last.run; let h;
  if (running) h = spin(); else if (!x) h = `<p class="meta">${item?.art === 'trace' && !S.checked[item.id] ? t('Erst alle Zeilen beantworten und prüfen, danach lässt sich das Programm starten.', 'Answer and check all lines first, then the program can be run.') : t(`„Ausführen“ startet Ihr Programm. Eingaben für den Scanner stehen im Reiter „Eingabe“.`, `“Run” starts your program. Input for the Scanner goes into the “Input” tab.`)}</p>${S.engine === 'local' ? '' : `<p class="meta">${t('Dafür geht der Code an godbolt.org oder wandbox.org.', 'For this your code goes to godbolt.org or wandbox.org.')} <button type="button" class="lnk" id="more">${t('Mehr dazu', 'Learn more')}</button></p>`}`;
  else if (x.nomain) h = `<div class="diag"><p>${t('Zum Ausführen fehlt eine Methode <code>public static void main(String[] args)</code>.', 'To run, a method <code>public static void main(String[] args)</code> is needed.')}</p></div>`;
  else if (x.cancelled) h = `<p class="meta">${t('Abgebrochen.', 'Cancelled.')}</p>`;
  else if (x.error) h = `<div class="diag"><p>${S.engine === 'online' ? t('Kein Online-Compiler erreichbar. Stellen Sie rechts oben im Ausgabefeld auf „Automatisch“ oder „Eingebaut“.', 'No online compiler reachable. Switch to “Automatic” or “Built-in” at the top right of the output panel.') : t('Der Code konnte nicht gestartet werden. Bitte noch einmal versuchen. Der eingebaute Compiler braucht eine aktuelle Version von Chrome, Edge, Firefox oder Safari.', 'The code could not be started. Please try again. The built-in compiler needs a current version of Chrome, Edge, Firefox or Safari.')}</p><pre>${esc(x.error)}</pre></div>`;
  else { const r = x.r; h = diagHtml(r) + (r.out ? `<pre>${esc(r.out)}</pre>` : '') + (r.err ? `<pre class="badt">${esc(r.err)}</pre>` : '') + (r.status === 'timeout' ? `<div class="diag"><p>${t('Zeitlimit erreicht und gestoppt. Läuft eine Schleife oder Rekursion endlos?', 'Time limit reached, stopped. Is a loop or recursion endless?')}</p></div>` : '') + (r.status === 'flood' ? `<div class="diag"><p>${t('Zu viel Ausgabe, gestoppt.', 'Too much output, stopped.')}</p></div>` : '') + (r.status === 'ok' && !r.out && !r.err ? `<p class="meta">${last.isTest ? t('Ihr Code hat selbst nichts ausgegeben.', 'Your code printed nothing itself.') : t('Beendet ohne Ausgabe.', 'Finished without output.')}</p>` : '') + `<p class="meta">${engName(r.engine)}</p>`; }
  el.innerHTML = h; if ($('#more', el)) $('#more', el).onclick = helpDialog; $$('[data-line]', el).forEach((b) => { b.onclick = () => ed.goto(+b.dataset.line, +b.dataset.col); });
}
function renderTests() {
  const el = $('#p-tests'); if (!item?.tests) return; if (running) { el.innerHTML = spin(); return; } const T = last.tests, r = last.run?.r;
  if (!T) { el.innerHTML = `<p class="meta">${last.isTest && r?.status === 'compile' ? t('Der Code lässt sich nicht übersetzen. Details stehen in der Konsole.', 'The code does not compile. See the console for details.') : t(`${item.anzahlTests} Tests warten. „Testen“ oder ${CTRL()}+Enter startet sie.`, `${item.anzahlTests} tests are waiting. “Test” or ${CTRL()}+Enter starts them.`)}</p>`; return; }
  const ok = T.list.filter((x) => x.ok).length, nm = (s) => { const [a, b] = s.split('§'); return S.lang === 'de' ? a : b || a; };
  el.innerHTML = `<p class="tsum ${T.pass ? 'good' : 'badt'}">${T.pass ? t(`Alle ${T.total} Tests bestanden.`, `All ${T.total} tests passed.`) : t(`${ok} von ${T.total} Tests bestanden.`, `${ok} of ${T.total} tests passed.`)}</p>` + T.rules.map((v) => `<div class="t"><span class="i badt">✗</span><div>${t('Regel verletzt:', 'Rule broken:')} ${L(v)}</div></div>`).join('') + T.list.map((x) => `<div class="t"><span class="i ${x.ok ? 'good' : 'badt'}" aria-label="${x.ok ? t('bestanden', 'passed') : t('nicht bestanden', 'failed')}">${x.ok ? '✓' : '✗'}</span><div>${esc(nm(x.name))}${x.ok ? '' : `<dl><dt>${t('erwartet', 'expected')}</dt><dd>${esc(x.exp)}</dd><dt>${t('erhalten', 'got')}</dt><dd>${esc(x.act)}</dd></dl>`}</div></div>`).join('') +
    (T.list.length < T.total ? `<div class="t"><span class="i badt">✗</span><div>${r.status === 'timeout' ? t('Hier wurde wegen Zeitüberschreitung gestoppt. Läuft eine Schleife oder Rekursion endlos?', 'Stopped here because of the time limit. Is a loop or recursion endless?') : t(`Der Lauf endete vorzeitig, ${T.total - T.list.length} Tests fehlen. Mehr in der Konsole.`, `The run ended early, ${T.total - T.list.length} tests are missing. See the console.`)}</div></div>` : '') + `<p class="meta">${engName(r.engine)}</p>`;
}
/* ---------- right pane ---------- */
function showOut(k) { if (k === 'tests' && !item?.tests) k = 'console'; otab = k; outTabs(); }
function outTabs() {
  const l = [['console', t('Konsole', 'Console')], ...(item?.tests ? [['tests', t('Tests', 'Tests')]] : []), ['input', t('Eingabe', 'Input')]];
  $('#otabs').innerHTML = l.map(([k, n]) => `<button type="button" role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${k === otab}" tabindex="${k === otab ? 0 : -1}">${n}</button>`).join('');
  for (const k of ['console', 'tests', 'input']) $('#p-' + k).hidden = k !== otab;
}
$('#otabs').onclick = (e) => { const b = e.target.closest('button'); if (b) { showOut(b.id.slice(2)); if (b.id === 't-input') $('#stdin').focus(); } };
$('#otabs').onkeydown = (e) => { if (!/^Arrow(Left|Right)$/.test(e.key)) return; const l = $$('#otabs button').map((b) => b.id.slice(2)), i = (l.indexOf(otab) + (e.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length; showOut(l[i]); $('#t-' + l[i]).focus(); };
function buttons() {
  const has = !!item?.tests, r = $('#runb'), te = $('#testb'), block = item?.art === 'trace' && !(S.checked[item.id] && !live()), stop = t('Abbrechen', 'Cancel');
  if (!last.run && !running) renderConsole();   // its hint depends on the exam state
  $('#reset').textContent = t('Zurücksetzen', 'Reset'); $('#reset').hidden = item?.art === 'trace'; r.textContent = running && !running.tests ? stop : t('Ausführen', 'Run'); te.textContent = running?.tests ? stop : t('Testen', 'Test'); te.hidden = !has; r.classList.toggle('pri', !has); r.disabled = block || !!running?.tests; te.disabled = !!running && !running.tests; r.title = has ? '' : `${CTRL()}+Enter`; te.title = `${CTRL()}+Enter`;
}
function renderRight() {
  loadEditor(); $('#file').textContent = (item ? /class\s+(\w+)/.exec(item.start)?.[1] || 'Main' : 'Main') + '.java'; outTabs(); buttons(); renderConsole(); renderTests(); ed.el.setAttribute('aria-label', t('Java-Editor. Escape, dann Tab verlässt das Feld.', 'Java editor. Escape, then Tab leaves the field.'));
  $('#stdinl').textContent = t('Eingabe für den Scanner, eine Zeile pro Eingabe:', 'Input for the Scanner, one line per entry:'); $('#engl').textContent = 'Compiler'; $('#engine').innerHTML = [['auto', t('Automatisch', 'Automatic')], ['online', t('Nur online', 'Online only')], ['local', t('Eingebaut', 'Built-in')]].map(([v, n]) => `<option value="${v}">${n}</option>`).join(''); $('#engine').value = S.engine;
  $('#split').setAttribute('aria-label', t('Breite der Spalten', 'Column width')); $('#hsplit').setAttribute('aria-label', t('Höhe der Ausgabe', 'Output height'));
}
function render() { renderTop(); renderSide(); renderRight(); renderDoc(); }
$('#runb').onclick = () => start(false); $('#testb').onclick = () => start(true);
$('#reset').onclick = () => { ed.replace(item ? item.start : FREE); toast(t(`Vorlage wiederhergestellt. ${CTRL()}+Z holt Ihren Code zurück.`, `Template restored. ${CTRL()}+Z brings your code back.`)); };
$('#stdin').oninput = (e) => { const v = e.target.value.slice(0, 20000); if (v) S.stdin[loadedId] = v; else delete S.stdin[loadedId]; persist(); };
$('#engine').onchange = (e) => { S.engine = e.target.value; persist(); if (!running) renderConsole(); };
$$('.lang button').forEach((b) => { b.onclick = () => { if (S.lang === b.dataset.lang) return; S.lang = b.dataset.lang; persist(); render(); if ($('#dlg').open) helpDialog(); }; });
/* ---------- splitters: drag or arrow keys ---------- */
function splitter(el, key, min, max, calc, keys) {
  const set = (v) => { S[key] = Math.round(Math.min(max, Math.max(min, v)) * 10) / 10; document.documentElement.style.setProperty('--' + key, S[key] + '%'); el.setAttribute('aria-valuenow', S[key]); persist(); }; set(S[key]);
  el.onpointerdown = (e) => { el.setPointerCapture(e.pointerId); el.classList.add('drag'); e.preventDefault(); }; el.onpointermove = (e) => { if (el.hasPointerCapture(e.pointerId)) set(calc(e)); }; el.onpointerup = el.onpointercancel = () => el.classList.remove('drag'); el.onkeydown = (e) => { if (keys[e.key]) { e.preventDefault(); set(S[key] + keys[e.key]); } }; el.ondblclick = () => set(key === 'split' ? 50 : 38);
}
splitter($('#split'), 'split', 25, 75, (e) => e.clientX / innerWidth * 100, { ArrowLeft: -2, ArrowRight: 2 });
splitter($('#hsplit'), 'bottom', 15, 80, (e) => { const b = $('#right').getBoundingClientRect(); return (b.bottom - e.clientY) / b.height * 100; }, { ArrowUp: 2, ArrowDown: -2 });
/* ---------- help, toast, keys ---------- */
let toastT = 0; function toast(s) { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 3200); }
function helpDialog() {
  const K = [[`${CTRL()}+Enter`, t('Testen (in Lernthemen: Ausführen)', 'Test (in study topics: Run)')], [`${CTRL()}+S`, t('Speichern (geschieht auch automatisch)', 'Save (also happens automatically)')], [`${CTRL()}+K`, t('Liste durchsuchen', 'Search the list')], [`${CTRL()}+Z`, t('Rückgängig', 'Undo')], [`${CTRL()}+/`, t('Zeilen auskommentieren', 'Comment lines')], ['Tab, Shift+Tab', t('Ein- und ausrücken', 'Indent and unindent')], ['Esc, Tab', t('Editor per Tastatur verlassen', 'Leave the editor by keyboard')], ['Alt+1 … 6', t('Bereich wechseln', 'Switch section')]];
  $('#dlgb').innerHTML = `<h2 id="dlgt">${t('Hilfe', 'Help')}</h2><h3>${t('Tastatur', 'Keyboard')}</h3><table>${K.map(([k, v]) => `<tr><td><kbd>${k}</kbd></td><td>${v}</td></tr>`).join('')}</table><h3>${t('Wo läuft mein Java?', 'Where does my Java run?')}</h3><p>${t('„Automatisch“ schickt Ihren Code an <a href="https://godbolt.org" target="_blank" rel="noopener">godbolt.org</a> (JDK 24), bei Ausfall an <a href="https://wandbox.org" target="_blank" rel="noopener">wandbox.org</a> (JDK 22). Klappt beides nicht, übernimmt der eingebaute Compiler. Schreiben Sie also nichts Privates in den Code. Mit „Eingebaut“ bleibt alles auf diesem Gerät.', '“Automatic” sends your code to <a href="https://godbolt.org" target="_blank" rel="noopener">godbolt.org</a> (JDK 24), or to <a href="https://wandbox.org" target="_blank" rel="noopener">wandbox.org</a> (JDK 22) if that is down. If both fail, the built-in compiler takes over. So do not put anything private in your code. With “Built-in” everything stays on this device.')}</p><h3>${t('Grenzen des eingebauten Compilers', 'Limits of the built-in compiler')}</h3><p>${t('Es ist der echte javac, aber mit kleinerer Klassenbibliothek. Einige Exceptions haben keinen Text (z. B. NullPointerException), und die Reihenfolge einer HashMap kann abweichen. Ein Lauf dauert etwa 5 bis 10 Sekunden. Swing-Fenster öffnen sich in keinem der drei Compiler.', 'It is the real javac with a smaller class library. Some exceptions carry no text (e.g. NullPointerException), and the order of a HashMap can differ. A run takes about 5 to 10 seconds. None of the three compilers can open Swing windows.')}</p><h3>${t('Fortschritt', 'Progress')}</h3><p>${t('Code, Häkchen und Punkte liegen nur in diesem Browser.', 'Code, checkmarks and points are stored in this browser only.')} <a href="NOTICE.md" target="_blank" rel="noopener">${t('Lizenzen', 'Licences')}</a></p><div class="row"><button type="button" class="btn pri" id="dlgx">${t('Schließen', 'Close')}</button></div>`;
  $('#dlgx').onclick = () => $('#dlg').close(); if (!$('#dlg').open) $('#dlg').showModal();
}
$('#help').onclick = helpDialog; $('#dlg').onclick = (e) => { if (e.target === $('#dlg')) $('#dlg').close(); };
addEventListener('keydown', (e) => {
  const c = e.ctrlKey || e.metaKey; if ($('#dlg').open) return;
  if (c && !e.altKey && e.key === 'Enter') { e.preventDefault(); if (!running && !(item?.art === 'trace' && $('#runb').disabled)) start(!!item?.tests); }
  else if (c && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 's') { e.preventDefault(); toast(flush() ? t('Gespeichert.', 'Saved.') : t('Speichern nicht möglich: Der Browser blockiert den Speicher.', 'Cannot save: the browser blocks storage.')); }
  else if (c && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { const i = $('#side input'); if (i) { e.preventDefault(); i.focus(); i.select(); } }
  else if (e.altKey && !c && /^Digit[1-6]$/.test(e.code)) { e.preventDefault(); location.hash = href(TABS[+e.code.slice(5) - 1]); }
  else if (e.key === 'F1') { e.preventDefault(); helpDialog(); }
});
addEventListener('hashchange', route); addEventListener('pagehide', flush);
/* ---------- start ---------- */
try {
  const j = async (f, k = 'json') => { const r = await fetch(new URL(f, new URL('../', import.meta.url))); if (!r.ok) throw new Error(`${f}: HTTP ${r.status}`); return r[k](); };
  [DATA.info1, DATA.info2, harness] = await Promise.all([j('data/info1.json'), j('data/info2.json'), j('engine/Harness.java', 'text')]); tab = ''; route();
  if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => {});
} catch (e) { $('#doc').innerHTML = `<h1>${t('Laden fehlgeschlagen', 'Loading failed')}</h1><p>${t('Bitte Seite neu laden.', 'Please reload the page.')}</p><p><code>${esc(e.message)}</code></p>`; }
