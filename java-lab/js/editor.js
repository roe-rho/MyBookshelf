/* A textarea with a highlighted copy underneath. All edits go through insertText, so Ctrl+Z always works. */
import { highlight } from './highlight.js';
export const LINE = 20; const IND = '    ';
export function createEditor(root, { onChange }) {
  root.innerHTML = '<div class="gut" aria-hidden="true"></div><div class="edv"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div>';
  const gut = root.querySelector('.gut'), pre = root.querySelector('pre'), ta = root.querySelector('textarea'); let marks = new Map(), leave = false, busy = false;
  function paint() {
    pre.innerHTML = highlight(ta.value) + '\n'; const k = ta.value.split('\n').length;
    gut.innerHTML = Array.from({ length: k }, (_, i) => `<span class="${marks.has(i + 1) ? 'bad' : ''}">${i + 1}</span>`).join('');
    pre.querySelectorAll('.eline').forEach((e) => e.remove());
    for (const l of marks.keys()) if (l <= k) { const d = document.createElement('b'); d.className = 'eline'; d.style.top = 8 + (l - 1) * LINE + 'px'; pre.append(d); }
    sync();
  }
  const sync = () => { pre.style.transform = `translate(${-ta.scrollLeft}px, ${-ta.scrollTop}px)`; gut.style.transform = `translateY(${-ta.scrollTop}px)`; };
  function insert(text, from, to) {
    if (from !== undefined) ta.setSelectionRange(from, to);
    let ok = false; try { ok = text === '' ? document.execCommand('delete') : document.execCommand('insertText', false, text); } catch { /* fallback below */ }
    if (!ok) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
  }
  /** Applies fn to every selected line as one undo step. */
  function lines(fn) {
    const v = ta.value, s = v.lastIndexOf('\n', ta.selectionStart - 1) + 1, sel = ta.selectionEnd > ta.selectionStart && v[ta.selectionEnd - 1] === '\n' ? ta.selectionEnd - 1 : ta.selectionEnd; let e = v.indexOf('\n', sel); if (e < 0) e = v.length;
    const old = v.slice(s, e), neu = fn(old.split('\n')).join('\n'); if (old === neu) return;
    const single = !old.includes('\n'), pos = ta.selectionStart; insert(neu, s, e); if (single) { const p = Math.max(s, pos + neu.length - old.length); ta.setSelectionRange(p, p); } else ta.setSelectionRange(s, s + neu.length);
  }
  ta.addEventListener('input', () => { if (marks.size) marks = new Map(); paint(); onChange(ta.value); });
  ta.addEventListener('scroll', sync);
  ta.addEventListener('blur', () => { leave = false; });
  ta.addEventListener('keydown', (e) => {
    if (e.isComposing) return; const s = ta.selectionStart, t = ta.selectionEnd, v = ta.value;
    if (e.key === 'Escape') { leave = true; return; }
    if (e.key === 'Tab') {
      if (leave || e.ctrlKey || e.altKey || e.metaKey || ta.readOnly) return; e.preventDefault();
      if (e.shiftKey) return lines((a) => a.map((l) => l.replace(/^( {1,4}|\t)/, '')));
      if (v.slice(s, t).includes('\n')) return lines((a) => a.map((l) => l ? IND + l : l));
      const col = s - (v.lastIndexOf('\n', s - 1) + 1); return insert(' '.repeat(4 - (col % 4)));
    }
    leave = false; if (ta.readOnly) return;
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === '/' || e.key === '#')) { e.preventDefault(); return lines((a) => { const on = a.every((l) => !l.trim() || /^\s*\/\//.test(l)); return a.map((l) => !l.trim() ? l : on ? l.replace(/^(\s*)\/\/ ?/, '$1') : l.replace(/^(\s*)/, '$1// ')); }); }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const start = v.lastIndexOf('\n', s - 1) + 1, before = v.slice(start, s);
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); const ind = /^\s*/.exec(before)[0], open = /\{\s*(\/\/.*)?$/.test(before); insert('\n' + ind + (open ? IND : '')); 
      if (open && v[t] === '}') { const p = ta.selectionStart; insert('\n' + ind); ta.setSelectionRange(p, p); }
      if (ta.scrollLeft && !ind) ta.scrollLeft = 0; return;
    }
  });
  // beforeinput instead of keydown: on German keyboards } is AltGr+0, which looks like Ctrl+Alt
  ta.addEventListener('beforeinput', (e) => {
    if (busy || e.data !== '}' || e.inputType !== 'insertText' || ta.selectionStart !== ta.selectionEnd) return;
    const s = ta.selectionStart, start = ta.value.lastIndexOf('\n', s - 1) + 1, before = ta.value.slice(start, s);
    if (before && !before.trim()) { e.preventDefault(); busy = true; insert('}', Math.max(start, s - 4), s); busy = false; }
  });
  return {
    el: ta, get value() { return ta.value; },
    /** New document (undo starts fresh). */
    load(text, { readOnly = false, label = '' } = {}) { marks = new Map(); ta.value = text; ta.readOnly = readOnly; ta.setAttribute('aria-label', label); root.classList.toggle('ro', readOnly); ta.scrollTop = ta.scrollLeft = 0; paint(); },
    /** Replace everything as an undoable edit. */
    replace(text) { if (text === ta.value) return; ta.focus(); insert(text, 0, ta.value.length); ta.setSelectionRange(0, 0); ta.scrollTop = 0; },
    mark(list) { marks = new Map(list.map((l) => [l, 1])); paint(); },
    goto(l, c = 1) { const v = ta.value.split('\n'); l = Math.min(Math.max(1, l), v.length); const p = v.slice(0, l - 1).reduce((a, x) => a + x.length + 1, 0) + Math.min(Math.max(0, c - 1), v[l - 1].length); ta.focus(); ta.setSelectionRange(p, p); ta.scrollTop = Math.max(0, (l - 1) * LINE - ta.clientHeight / 2); sync(); }
  };
}
