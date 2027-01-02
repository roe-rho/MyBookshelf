/* Study Shelf: layout model, rendering, drag and drop, dialogs, persistence. */
(function () {
  'use strict';

  const ART = window.ShelfArt;
  const AGE = window.ShelfAging;
  const PILE = window.ShelfPiles;
  const STORE_KEY = 'bookshelf.layout.v1';
  const MOVED_LINKS = {
    'https://roe-rho.github.io/schaltungstechnik-lab/': 'https://roe-rho.github.io/SchaltungsSim/',
    'https://roe-rho.github.io/c-lab-roe/': 'https://roe-rho.github.io/MyBookshelf/c-lab/'
  };
  const SHELVES = [40, 68, 96, 124, 152, 180]; // shelf surface y, in scene units (1 unit = 1% of scene width)
  const BAND = 27;                             // free height above each shelf
  const L = 5, R = 95;                         // usable x range
  const MAX_ITEMS = 300;
  const COLORS = ['#3f6f73', '#d9a53b', '#c97f86', '#8fa883', '#c46a4a', '#2f3e5c', '#7a2e3a', '#efe2c8', '#6b7a3a', '#6a4a6b'];
  const FRAME_H = { s: 15, m: 19, l: 23 };
  const FRAME_B = 1.6;

  // ---------- Starter layout ----------
  function starter() {
    return [
      { id: 'decor-vase', type: 'decor', kind: 'vase', shelf: 0, x: 16 },
      { id: 'book-festigkeit', type: 'book', title: 'Festigkeits\u00ADlehre Lab', url: 'https://roe-rho.github.io/festigkeitslehre-lab/', color: '#3f6f73', h: 24.5, pattern: 0, shelf: 1, x: 54 },
      { id: 'book-clab', type: 'book', title: 'C-Lab (C programming)', url: 'https://roe-rho.github.io/MyBookshelf/c-lab/', color: '#d9a53b', h: 23, pattern: 2, shelf: 1, x: 62 },
      { id: 'book-chemlab', type: 'book', title: 'ChemLab', url: 'https://roe-rho.github.io/chemlab/', color: '#c97f86', h: 21.5, pattern: 1, shelf: 1, x: 70 },
      { id: 'book-schaltung', type: 'book', title: 'Schaltungs\u00ADtechnik Laborheft', url: 'https://roe-rho.github.io/SchaltungsSim/', color: '#2f3e5c', h: 24, pattern: 2, shelf: 1, x: 78 },
      { id: 'decor-bonsai', type: 'decor', kind: 'bonsai', shelf: 2, x: 6 },
      { id: 'decor-orchid', type: 'decor', kind: 'orchid', shelf: 2, x: 33 },
      { id: 'decor-candle', type: 'decor', kind: 'candle', shelf: 2, x: 33 },
      { id: 'frame-floral', type: 'frame', art: 'floral', src: null, ratio: 4 / 3, size: 'l', caption: 'Spring flowers', shelf: 2, x: 60 },
      { id: 'decor-snake', type: 'decor', kind: 'snake', shelf: 3, x: 8 },
      { id: 'decor-mug', type: 'decor', kind: 'mug', shelf: 4, x: 30 },
      { id: 'decor-pothos', type: 'decor', kind: 'pothos', shelf: 4, x: 78 },
      { id: 'decor-pilea', type: 'decor', kind: 'pilea', shelf: 5, x: 8 },
      { id: 'decor-diffuser', type: 'decor', kind: 'diffuser', shelf: 5, x: 84 }
    ];
  }

  // ---------- Schema validation (imported files and stored data) ----------
  const isNum = (v, lo, hi) => typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi;
  const isStr = (v, lo, hi) => typeof v === 'string' && v.length >= lo && v.length <= hi;
  function safeUrl(u) {
    try { const p = new URL(u); return (p.protocol === 'https:' || p.protocol === 'http:') ? p.href : null; } catch (e) { return null; }
  }
  const DATA_URL_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

  function validateItem(o, i) {
    const where = `item ${i + 1}`;
    if (!o || typeof o !== 'object') throw new Error(`${where} is not an object`);
    if (!isStr(o.id, 1, 64) || !/^[\w-]+$/.test(o.id)) throw new Error(`${where}: bad id`);
    if (!Number.isInteger(o.shelf) || o.shelf < 0 || o.shelf >= SHELVES.length) throw new Error(`${where}: shelf must be 0–${SHELVES.length - 1}`);
    if (!isNum(o.x, 0, 100)) throw new Error(`${where}: x must be 0–100`);
    const base = { id: o.id, type: o.type, shelf: o.shelf, x: o.x };
    if (o.type === 'book') {
      if (!isStr(o.title, 1, 80) || !o.title.trim()) throw new Error(`${where}: title missing`);
      const url = safeUrl(o.url);
      if (!url) throw new Error(`${where}: link must be http(s)`);
      if (!/^#[0-9a-f]{6}$/i.test(o.color)) throw new Error(`${where}: colour must be #rrggbb`);
      return Object.assign(base, {
        title: o.title.trim(), url, color: o.color.toLowerCase(),
        h: isNum(o.h, 18, 25) ? o.h : 23,
        pattern: Number.isInteger(o.pattern) && o.pattern >= 0 && o.pattern <= 2 ? o.pattern : 0
      }, o.flat === true ? { flat: true } : {},
      o.flat === true && isStr(o.on, 1, 64) && Number.isInteger(o.lvl) && o.lvl > 0 ? { on: o.on, lvl: o.lvl } : {}, isNum(o.touched, 0, 8.64e15) ? { touched: o.touched } : {});
    }
    if (o.type === 'frame') {
      const hasSrc = typeof o.src === 'string';
      if (hasSrc && (o.src.length > 2_000_000 || !DATA_URL_RE.test(o.src))) throw new Error(`${where}: photo must be an image data URL`);
      if (!hasSrc && o.art !== 'floral') throw new Error(`${where}: frame needs a photo`);
      if (!isNum(o.ratio, 0.25, 4)) throw new Error(`${where}: bad photo ratio`);
      if (!['s', 'm', 'l'].includes(o.size)) throw new Error(`${where}: size must be s, m or l`);
      if (o.caption != null && !isStr(o.caption, 0, 120)) throw new Error(`${where}: caption too long`);
      return Object.assign(base, { src: hasSrc ? o.src : null, art: hasSrc ? undefined : 'floral', ratio: o.ratio, size: o.size, caption: o.caption || '' });
    }
    if (o.type === 'decor') {
      if (!Object.prototype.hasOwnProperty.call(ART.decor, o.kind)) throw new Error(`${where}: unknown decoration "${o.kind}"`);
      return Object.assign(base, { kind: o.kind });
    }
    throw new Error(`${where}: unknown type`);
  }

  function validateLayout(obj) {
    const items = Array.isArray(obj) ? obj : obj && obj.items;
    if (!Array.isArray(items)) throw new Error('No "items" list found');
    if (items.length > MAX_ITEMS) throw new Error(`Too many items (max ${MAX_ITEMS})`);
    const out = items.map(validateItem);
    const ids = new Set();
    out.forEach((it) => { if (ids.has(it.id)) throw new Error(`Duplicate id "${it.id}"`); ids.add(it.id); });
    return PILE.normalize(out);
  }

  // ---------- State and persistence ----------
  let items = [];
  let updatedAt = 0;          // time of the last change made by the user (ms); 0 = never changed
  let onUserChange = () => {}; // set by the sync code
  let onAging = () => {};      // same, for dust and vine changes
  let ivy = { grown: 0, since: Date.now() }; // vine growth, see aging.js

  // Books saved before dust existed count as touched when the shelf was last changed.
  function stampBooks(list, when) {
    list.forEach((it) => { if (it.type === 'book' && it.touched == null) it.touched = when || Date.now(); });
    return list;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const v = validateLayout(parsed);
        updatedAt = Number(parsed && parsed.updatedAt) || 0;
        ivy = AGE.readIvy(parsed.ivy, updatedAt || Date.now());
        stampBooks(v, updatedAt);
        resolveAll(v);
        return v;
      }
    } catch (e) { console.warn('Stored layout ignored:', e.message); }
    const s = stampBooks(starter());
    resolveAll(s);
    return s;
  }

  // touch = true for changes the user made (these are uploaded); false for automatic fixes.
  function save(touch) {
    const stamp = touch ? Date.now() : updatedAt;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ app: 'bookshelf', version: 1, updatedAt: stamp, ivy, items }));
      updatedAt = stamp;
      if (touch) onUserChange();
      return true;
    } catch (e) {
      return false;
    }
  }

  // Run a change; roll it back if it cannot be saved (storage full).
  function commit(mutator, failMsg) {
    const before = JSON.stringify(items);
    const result = mutator();
    if (result === false) { items = JSON.parse(before); return false; }
    if (!save(true)) {
      items = JSON.parse(before);
      toast(failMsg || 'Browser storage is full. Remove a photo or use a smaller one.');
      render();
      return false;
    }
    render();
    return true;
  }

  // ---------- Geometry ----------
  function bookLayout(title, h) {
    const avail = h - 5.2;
    const cw = 0.47;
    const SHY = '\u00AD';
    const strip = (s) => s.split(SHY).join('');
    // Break points inside a word: after a real "-" or at a soft hyphen (shown as "-" when used).
    const pieces = (word) => {
      const out = [];
      let buf = '';
      for (const ch of word) {
        if (ch === SHY) { out.push({ t: buf, soft: true }); buf = ''; }
        else { buf += ch; if (ch === '-') { out.push({ t: buf, soft: false }); buf = ''; } }
      }
      if (buf) out.push({ t: buf, soft: false });
      return out.filter((p) => p.t);
    };
    const words = title.trim().split(/\s+/);
    const units = words.flatMap((w) => pieces(w).map((p) => p.t.length + (p.soft ? 1 : 0)));
    const longest = Math.max(...words.map((w) => Math.min(strip(w).length, 13)), ...units);
    const fs = Math.max(2.1, Math.min(2.9, avail / (longest * cw)));
    const maxChars = Math.max(4, Math.floor(avail / (fs * cw)));
    const lines = [];
    let cur = '';
    words.forEach((w) => {
      const whole = strip(w);
      if (!cur && whole.length <= maxChars) { cur = whole; return; }
      if (cur && (cur + ' ' + whole).length <= maxChars) { cur += ' ' + whole; return; }
      if (whole.length <= maxChars) { lines.push(cur); cur = whole; return; }
      // Too long for one line: fill line by line at the break points; hard-split what is still too long.
      const ps = [];
      pieces(w).forEach((p) => {
        let t = p.t;
        while (t.length > maxChars) { ps.push({ t: t.slice(0, maxChars - 1), soft: true }); t = t.slice(maxChars - 1); }
        ps.push({ t, soft: p.soft });
      });
      let line = cur ? cur + ' ' : '';
      let prevSoft = false;
      ps.forEach((p, i) => {
        const needHyphen = p.soft && i < ps.length - 1 ? 1 : 0;
        if (!line.trim() || (line + p.t).length + needHyphen <= maxChars) { line += p.t; }
        else { lines.push(line.trimEnd() + (prevSoft ? '-' : '')); line = p.t; }
        prevSoft = p.soft;
      });
      cur = line;
    });
    if (cur) lines.push(cur);
    if (lines.length > 3) { const rest = lines.slice(2).join(' '); lines.length = 2; lines.push(rest.slice(0, maxChars - 1).trimEnd() + '…'); }
    const w = Math.max(4.8, lines.length * fs * 1.05 + 2.4);
    return { w: Math.round(w * 100) / 100, lines, fs };
  }

  function frameDims(it) {
    let H = FRAME_H[it.size] || FRAME_H.m;
    let innerH = H - 2 * FRAME_B, innerW = innerH * it.ratio;
    if (innerW + 2 * FRAME_B > 40) { innerW = 40 - 2 * FRAME_B; innerH = innerW / it.ratio; H = innerH + 2 * FRAME_B; }
    return { w: innerW + 2 * FRAME_B, h: H };
  }

  function dims(it) {
    if (it.type === 'book') {
      const thick = bookLayout(it.title, it.h).w;
      return it.flat ? { w: it.h, h: thick } : { w: thick, h: it.h };
    }
    if (it.type === 'frame') return frameDims(it);
    const d = ART.decor[it.kind];
    return { w: d.w, h: d.h };
  }

  // Width on the shelf: a pile is as wide as its widest book.
  const footW = (it, list = items) => it.type === 'book' ? Math.max(...PILE.pileOf(list, it).map((b) => dims(b).w)) : dims(it).w;
  const pileH = (books) => books.reduce((h, b) => h + dims(Object.assign({}, b, { flat: true })).h, 0);

  const gapBetween = (a, b) => (a.type === 'book' && b.type === 'book') ? 0.25 : 1.2;

  // What stands on the shelf itself, left to right (a pile counts as its bottom book).
  function onShelf(s, list = items) {
    return list.filter((it) => it.shelf === s && !it.on).sort((a, b) => a.x - b.x);
  }

  function fits(s, list = items) {
    const row = onShelf(s, list);
    let total = 0;
    row.forEach((it, i) => { total += footW(it, list) + (i ? gapBetween(row[i - 1], it) : 0); });
    return total <= R - L + 0.001;
  }

  // Push items apart so nothing overlaps, keeping their order by x.
  function resolveShelf(s, list = items) {
    const row = onShelf(s, list);
    let pos = L;
    row.forEach((it, i) => {
      if (i) pos += gapBetween(row[i - 1], it);
      it.x = Math.max(it.x, pos);
      pos = it.x + footW(it, list);
    });
    let limit = R;
    for (let i = row.length - 1; i >= 0; i--) {
      const it = row[i];
      const w = footW(it, list);
      it.x = Math.min(it.x, limit - w);
      limit = it.x - (i ? gapBetween(row[i - 1], it) : 0);
    }
    row.forEach((it) => { it.x = Math.round(Math.max(0, Math.min(100, it.x)) * 100) / 100; if (it.type === 'book') PILE.setPile(PILE.pileOf(list, it), s, it.x); });
  }
  function resolveAll(list) { for (let s = 0; s < SHELVES.length; s++) resolveShelf(s, list); }

  // First x on shelf s where an item of width w fits, or null.
  function findSpot(s, w, ignoreId) {
    const row = onShelf(s).filter((it) => it.id !== ignoreId);
    let start = L;
    for (const it of row) {
      if (it.x - start >= w + 1.2) return start + (start === L ? 0 : 1.2);
      start = it.x + footW(it);
    }
    if (R - start >= w + (row.length ? 1.2 : 0)) return start + (row.length ? 1.2 : 0);
    return null;
  }

  items = load();
  addNewStarterItems();
  fixMovedLinks();

  // Starter links that changed address after release; only rewritten if the user kept the old one.
  function fixMovedLinks(list = items, persist = true) {
    let changed = false;
    list.forEach((it) => { if (it.type === 'book' && MOVED_LINKS[it.url]) { it.url = MOVED_LINKS[it.url]; changed = true; } });
    if (changed && persist) save();
    return changed;
  }

  // Books added to the starter list later also appear for people who already have a saved layout,
  // unless they were seen before (so a deleted book stays deleted).
  function addNewStarterItems() {
    const SEEN_KEY = 'bookshelf.seenStarter.v1';
    let seen = null;
    try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || 'null'); } catch (e) { seen = null; }
    const starterItems = starter();
    const hadLayout = (() => { try { return !!localStorage.getItem(STORE_KEY); } catch (e) { return false; } })();
    if (!Array.isArray(seen)) seen = hadLayout ? ['book-festigkeit', 'book-clab'].concat(starterItems.filter((i) => i.type !== 'book').map((i) => i.id)) : starterItems.map((i) => i.id);
    let changed = false;
    starterItems.forEach((it) => {
      if (seen.includes(it.id) || byIdIn(it.id)) return;
      const spot = findSpotAnywhere(dims(it).w, null, it.type);
      if (!spot) return;
      it.shelf = spot.shelf; it.x = spot.x;
      items.push(it);
      stampBooks([it]);
      resolveShelf(it.shelf);
      changed = true;
    });
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(starterItems.map((i) => i.id))); } catch (e) { /* ignore */ }
    if (changed && hadLayout) save();
  }
  function byIdIn(id) { return items.some((it) => it.id === id); }

  // ---------- Rendering ----------
  const stage = document.getElementById('stage');
  const shelvesEl = document.getElementById('shelves');
  const boardsEl = document.getElementById('boards');
  const ivyEl = document.getElementById('ivy');
  const trimBtn = document.getElementById('trimBtn');
  let ivyDrawn = null;
  function renderIvy() {
    const grown = AGE.grownDays(ivy, Date.now());
    trimBtn.hidden = grown === 0;
    if (ivyDrawn === grown || ivyEl.classList.contains('cut')) return;
    ivyDrawn = grown;
    ivyEl.innerHTML = ART.ivySVG(grown);
  }

  SHELVES.forEach((y, i) => {
    const b = document.createElement('div');
    b.className = 'board';
    b.style.top = y + 'cqw';
    b.dataset.shelf = i;
    boardsEl.appendChild(b);
  });

  function textColorFor(hex) {
    const n = parseInt(hex.slice(1), 16);
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    const lum = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    return lum > 0.32 ? '#2b1d14' : '#fbf3e6';
  }

  function labelOf(it) {
    if (it.type === 'book') return it.title;
    if (it.type === 'frame') return it.caption ? `Photo: ${it.caption}` : 'Photo frame';
    return ART.decor[it.kind].label;
  }

  function buildItem(it) {
    const d = dims(it);
    let el;
    if (it.type === 'book') {
      el = document.createElement('a');
      el.href = it.url;
      el.target = '_blank';
      el.rel = 'noopener';
      el.className = `item book p${it.pattern}${it.flat ? ' flat' : ''}`;
      const dust = AGE.dustLevel(it.touched, Date.now());
      const days = Math.floor(AGE.daysSince(it.touched, Date.now()));
      el.setAttribute('aria-label', `${it.title} (opens in a new tab)${dust ? `, dusty, not touched for ${days} days` : ''}`);
      el.title = it.title + (dust ? `\nDusty: not touched for ${days} days` : '');
      el.style.setProperty('--c', it.color);
      el.style.setProperty('--t', textColorFor(it.color));
      const lay = bookLayout(it.title, it.h);
      const top = document.createElement('span'); top.className = 'band top';
      const bot = document.createElement('span'); bot.className = 'band bottom';
      const t = document.createElement('span'); t.className = 'spine-title'; t.setAttribute('aria-hidden', 'true');
      t.style.fontSize = lay.fs + 'cqw';
      lay.lines.forEach((ln) => { const s = document.createElement('span'); s.textContent = ln; t.appendChild(s); });
      el.append(top, t, bot);
      if (dust) {
        const film = document.createElement('span');
        film.className = `dust d${dust}`;
        film.setAttribute('aria-hidden', 'true');
        const seed = [...it.id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) | 0, 7);
        film.innerHTML = ART.dust(d.w, d.h, dust, seed) + (dust === 3 ? ART.cobweb() : '');
        el.append(film);
      }
    } else if (it.type === 'frame') {
      el = document.createElement('button');
      el.type = 'button';
      el.className = 'item frame';
      el.setAttribute('aria-label', `${labelOf(it)}. Press Enter to view.`);
      const pic = document.createElement('div'); pic.className = 'pic';
      if (it.src) {
        const img = document.createElement('img');
        img.src = it.src; img.alt = ''; img.draggable = false;
        pic.appendChild(img);
      } else {
        pic.innerHTML = ART.floralArt();
      }
      el.appendChild(pic);
    } else {
      el = document.createElement('button');
      el.type = 'button';
      el.className = `item decor decor-${it.kind}`;
      el.setAttribute('aria-label', `${labelOf(it)}. Press Enter for options.`);
      el.setAttribute('aria-haspopup', 'menu');
      el.innerHTML = ART.decor[it.kind].svg();
    }
    el.draggable = false;
    el.dataset.id = it.id;
    let left = it.x;
    if (it.type === 'book' && it.flat) {
      const pile = PILE.pileOf(items, it);
      if (pile.length > 1) { // centred on the pile, a little untidy
        const slack = footW(it) - d.w;
        left += slack * (0.5 + 0.35 * Math.sin(it.id.length * 7 + it.id.charCodeAt(it.id.length - 1)));
        el.style.bottom = pileH(pile.slice(0, pile.indexOf(it))) + 'cqw';
      }
    }
    el.style.left = left + 'cqw';
    el.style.width = d.w + 'cqw';
    el.style.height = d.h + 'cqw';
    return el;
  }

  function render(focusId) {
    const active = focusId || (document.activeElement && document.activeElement.dataset && document.activeElement.dataset.id);
    renderIvy();
    shelvesEl.textContent = '';
    SHELVES.forEach((y, s) => {
      const ul = document.createElement('ul');
      ul.className = 'shelf';
      ul.dataset.shelf = s;
      ul.style.top = (y - BAND) + 'cqw';
      ul.setAttribute('aria-label', `Shelf ${s + 1}`);
      onShelf(s).flatMap((it) => it.type === 'book' ? PILE.pileOf(items, it) : [it]).forEach((it) => {
        const li = document.createElement('li');
        li.appendChild(buildItem(it));
        ul.appendChild(li);
      });
      shelvesEl.appendChild(ul);
    });
    if (active) {
      const el = shelvesEl.querySelector(`[data-id="${CSS.escape(active)}"]`);
      if (el) el.focus({ preventScroll: true });
    }
  }

  const byId = (id) => items.find((it) => it.id === id);
  const elFor = (id) => shelvesEl.querySelector(`[data-id="${CSS.escape(id)}"]`);

  // ---------- Announcements and toast ----------
  const live = document.getElementById('live');
  function announce(msg) { live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 30); }

  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const toastAction = document.getElementById('toastAction');
  let toastTimer = null;
  function toast(msg, actionLabel, action) {
    toastText.textContent = msg;
    toastAction.hidden = !actionLabel;
    toastAction.textContent = actionLabel || '';
    toastAction.onclick = action ? () => { hideToast(); action(); } : null;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, actionLabel ? 7000 : 3500);
  }
  function hideToast() { toastEl.hidden = true; }

  // ---------- Moving ----------
  function moveTo(id, shelf, x) {
    const it = byId(id);
    if (!it) return false;
    const oldShelf = it.shelf, oldX = it.x;
    const ok = commit(() => {
      if (it.on) PILE.detach(items, it); // the bottom book takes its pile along, any other book comes alone
      it.shelf = shelf;
      it.x = x;
      if (it.type === 'book') it.touched = Date.now();
      if (!fits(shelf)) { toast(`No room on shelf ${shelf + 1}.`); return false; }
      resolveShelf(shelf);
      if (oldShelf !== shelf) resolveShelf(oldShelf);
    });
    if (ok) announce(`${labelOf(it)} moved to shelf ${shelf + 1}.`);
    else { const back = byId(id); if (back) { back.shelf = oldShelf; back.x = oldX; } render(id); }
    return ok;
  }

  function nudge(id, dir) {
    const it = byId(byId(id).on || id);
    const row = onShelf(it.shelf);
    const idx = row.indexOf(it);
    const nb = row[idx + dir];
    const w = footW(it);
    commit(() => {
      const target = it.x + dir * 4;
      if (nb && (dir < 0 ? target < nb.x + footW(nb) : target + w > nb.x)) {
        if (dir < 0) { const nx = nb.x; it.x = nx; nb.x = nx + w + gapBetween(it, nb); }
        else { const ix = it.x; nb.x = ix; it.x = ix + footW(nb) + gapBetween(nb, it); }
      } else {
        it.x = Math.max(L, Math.min(R - w, target));
      }
      resolveShelf(it.shelf);
    });
    render(id);
  }

  function changeShelf(id, dir) {
    const it = byId(id);
    const s = it.shelf + dir;
    if (s < 0 || s >= SHELVES.length) return;
    moveTo(id, s, it.x);
    render(id);
  }

  // ---------- Dust, lying flat, vines ----------
  // Opening a book wipes its dust. Noted at most once an hour so that opening does not upload every time.
  function touchBook(id) {
    const it = byId(id);
    if (!it || it.type !== 'book' || Date.now() - it.touched < 3600000) return;
    it.touched = Date.now();
    save(false);
    const el = elFor(id);
    const film = el && el.querySelector('.dust');
    if (film) {
      film.classList.add('wiped');
      setTimeout(() => film.remove(), 700);
      el.title = it.title;
      el.setAttribute('aria-label', `${it.title} (opens in a new tab)`);
    }
    onAging(false);
  }

  function toggleFlat(id) {
    const it = byId(id);
    let moved = false;
    const ok = commit(() => {
      if (it.flat) { PILE.detach(items, it); delete it.flat; } else it.flat = true;
      it.touched = Date.now();
      if (!fits(it.shelf)) {
        const from = it.shelf;
        const spot = findSpotAnywhere(dims(it).w);
        if (!spot) { toast('No shelf has room for a book lying flat.'); return false; }
        it.shelf = spot.shelf; it.x = spot.x;
        resolveShelf(from);
        moved = true;
      }
      resolveShelf(it.shelf);
    });
    render(id);
    if (!ok) return;
    announce(`${it.title} is now ${it.flat ? 'lying flat' : 'standing'} on shelf ${it.shelf + 1}.`);
    if (moved) {
      toast(`Its shelf was too full, so it is now on shelf ${it.shelf + 1}.`);
      elFor(id).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  // ---------- Piles ----------
  const canStack = (books, target) => pileH(PILE.pileOf(items, target).filter((b) => !books.includes(b)).concat(books)) <= BAND;

  // Book(s) that move when this one is picked up: the bottom book takes its whole pile along.
  const carried = (it) => it.type === 'book' && !it.on ? PILE.pileOf(items, it) : [it];

  function stackOn(id, targetId, at) {
    const it = byId(id), target = byId(targetId);
    const ok = commit(() => {
      const books = carried(it), from = it.shelf;
      if (!canStack(books, target)) { toast('That pile is already as high as the shelf allows.'); return false; }
      if (it.on) PILE.detach(items, it);
      PILE.stack(items, books, target === it ? byId(targetId) : target, at);
      it.touched = Date.now();
      if (!fits(target.shelf)) { toast(`No room on shelf ${target.shelf + 1}.`); return false; }
      resolveShelf(target.shelf);
      if (from !== target.shelf) resolveShelf(from);
    });
    render(id);
    if (ok) announce(`${it.title} put on the pile with ${target.title}.`);
  }

  function takeOff(id) {
    const it = byId(id);
    commit(() => {
      const from = it.shelf;
      PILE.detach(items, it);
      if (!fits(from)) {
        const spot = findSpotAnywhere(dims(it).w);
        if (!spot) { toast('No shelf has room for this book on its own.'); return false; }
        it.shelf = spot.shelf; it.x = spot.x;
        resolveShelf(it.shelf);
        toast(`Its shelf was too full, so it is now on shelf ${it.shelf + 1}.`);
      }
      resolveShelf(from);
    });
    render(id);
  }

  // The flat book or pile closest to this book that still has room, for the menu.
  function nearestPile(it) {
    const books = carried(it), own = PILE.pileOf(items, it)[0];
    return items.filter((b) => b.type === 'book' && b.flat && !b.on && b !== own && canStack(books, b))
      .sort((a, b) => (Math.abs(a.shelf - it.shelf) - Math.abs(b.shelf - it.shelf)) || (Math.abs(a.x - it.x) - Math.abs(b.x - it.x)))[0];
  }

  function trimVines() {
    if (AGE.grownDays(ivy, Date.now()) === 0) return;
    ivy = { grown: 0, since: Date.now() };
    save(false);
    ivyEl.classList.add('cut');
    trimBtn.hidden = true;
    moreBtn.focus({ preventScroll: true });
    setTimeout(() => { ivyEl.classList.remove('cut'); renderIvy(); }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1500);
    announce('Vines trimmed.');
    onAging(true);
  }
  trimBtn.addEventListener('click', trimVines);

  // ---------- Delete with undo ----------
  function removeItem(id) {
    const it = byId(id);
    if (!it) return;
    const snapshot = JSON.parse(JSON.stringify(it));
    const before = JSON.stringify(items);
    commit(() => { if (it.type === 'book') PILE.detach(items, it); items = items.filter((x) => x.id !== id); resolveShelf(snapshot.shelf); });
    const stamp = updatedAt;
    announce(`${labelOf(snapshot)} removed.`);
    toast(`Removed “${labelOf(snapshot)}”.`, 'Undo', () => {
      commit(() => {
        if (updatedAt === stamp) { items = JSON.parse(before); return; } // nothing else changed: put everything back as it was
        delete snapshot.on; delete snapshot.lvl;
        items.push(snapshot);
        if (!fits(snapshot.shelf)) {
          const sp = findSpotAnywhere(dims(snapshot).w, snapshot.shelf);
          if (!sp) { toast('No room to put it back.'); return false; }
          snapshot.shelf = sp.shelf; snapshot.x = sp.x;
        }
        resolveShelf(snapshot.shelf);
      });
      render(snapshot.id);
    });
  }

  function findSpotAnywhere(w, preferred, type) {
    // Top shelf sits under the ivy, so it is tried last; books go next to other books first.
    let order = preferred != null ? [preferred] : [1, 2, 3, 4, 5, 0];
    if (preferred == null && type === 'book') {
      const withBooks = order.filter((s) => items.some((it) => it.shelf === s && it.type === 'book'));
      order = withBooks.concat(order.filter((s) => !withBooks.includes(s)));
    }
    for (const s of order) {
      const x = findSpot(s, w);
      if (x != null) return { shelf: s, x };
    }
    return null;
  }

  // ---------- Menu ----------
  const menu = document.getElementById('menu');
  let menuReturn = null;

  function openMenu(entries, pos, returnEl) {
    menu.textContent = '';
    entries.forEach((e) => {
      if (e === '-') { menu.appendChild(document.createElement('hr')); return; }
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'menuitem');
      b.tabIndex = -1;
      if (e.danger) b.className = 'danger';
      if (e.disabled) b.disabled = true;
      const l = document.createElement('span'); l.textContent = e.label; b.appendChild(l);
      if (e.shortcut) { const k = document.createElement('span'); k.className = 'shortcut'; k.textContent = e.shortcut; b.appendChild(k); }
      b.addEventListener('click', () => { closeMenu(false); e.run(); });
      menu.appendChild(b);
    });
    menuReturn = returnEl || null;
    menu.hidden = false;
    const mw = menu.offsetWidth, mh = menu.offsetHeight;
    const x = Math.min(Math.max(8, pos.x), window.innerWidth - mw - 8);
    const y = pos.y + mh + 8 > window.innerHeight ? Math.max(8, pos.y - mh) : pos.y;
    menu.style.left = x + 'px';
    menu.style.top = y + 'px';
    const first = menu.querySelector('button:not([disabled])');
    if (first) first.focus();
  }

  function closeMenu(restore = true) {
    if (menu.hidden) return;
    menu.hidden = true;
    document.getElementById('moreBtn').setAttribute('aria-expanded', 'false');
    if (restore && menuReturn && document.contains(menuReturn)) menuReturn.focus();
    menuReturn = null;
  }

  menu.addEventListener('keydown', (e) => {
    const btns = [...menu.querySelectorAll('button:not([disabled])')];
    const i = btns.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); btns[(i + 1) % btns.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); btns[(i - 1 + btns.length) % btns.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); btns[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); btns[btns.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); closeMenu(); }
    else if (e.key === 'Tab') { closeMenu(); }
  });
  document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !menu.contains(e.target)) closeMenu(false); }, true);
  window.addEventListener('resize', () => closeMenu(false));

  function itemMenu(id, pos) {
    const it = byId(id);
    if (!it) return;
    const el = elFor(id);
    const entries = [];
    if (it.type === 'book') entries.push({ label: 'Open', shortcut: 'Enter', run: () => { touchBook(id); window.open(it.url, '_blank', 'noopener'); } });
    if (it.type === 'frame') entries.push({ label: 'View photo', shortcut: 'Enter', run: () => viewFrame(it) });
    if (it.type === 'book') {
      if (AGE.dustLevel(it.touched, Date.now())) entries.push({ label: 'Wipe off the dust', run: () => touchBook(id) });
      entries.push({ label: it.flat ? 'Stand up' : 'Lay flat', run: () => toggleFlat(id) });
      const near = nearestPile(it);
      if (near) entries.push({ label: `Stack on “${near.title.replace(/\u00AD/g, '').slice(0, 22)}”`, run: () => stackOn(id, near.id) });
      if (it.on) entries.push({ label: 'Take off the pile', run: () => takeOff(id) });
    }
    entries.push({ label: 'Edit…', run: () => openItemDialog(it) });
    entries.push('-');
    entries.push({ label: 'Move left', shortcut: 'Alt+←', run: () => nudge(id, -1) });
    entries.push({ label: 'Move right', shortcut: 'Alt+→', run: () => nudge(id, 1) });
    entries.push({ label: 'Move up a shelf', shortcut: 'Alt+↑', disabled: it.shelf === 0, run: () => changeShelf(id, -1) });
    entries.push({ label: 'Move down a shelf', shortcut: 'Alt+↓', disabled: it.shelf === SHELVES.length - 1, run: () => changeShelf(id, 1) });
    entries.push('-');
    entries.push({ label: 'Delete', shortcut: 'Del', danger: true, run: () => removeItem(id) });
    if (!pos) { const r = el.getBoundingClientRect(); pos = { x: r.left, y: r.bottom + 6 }; }
    openMenu(entries, pos, el);
  }

  // ---------- Pointer: drag, long-press, context menu ----------
  let drag = null;            // active gesture
  let suppressClick = false;
  let lastPointerType = 'mouse';
  const LONG_PRESS_MS = 450;

  function sceneUnit() { return stage.getBoundingClientRect().width / 100; }

  stage.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.item');
    lastPointerType = e.pointerType;
    if (!el || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag = {
      id: el.dataset.id, el, pointerId: e.pointerId, type: e.pointerType,
      sx: e.clientX, sy: e.clientY + window.scrollY, cx: e.clientX, cy: e.clientY,
      started: false, lifted: true, held: false, timer: null, target: null
    };
    if (e.pointerType === 'touch') {
      // Items take the touch directly (touch-action: none), so dragging starts on the first move.
      // Holding still for a moment instead opens the options menu on release.
      drag.timer = setTimeout(() => {
        if (!drag || drag.started) return;
        drag.held = true;
        el.classList.add('lifted');
        if (navigator.vibrate) navigator.vibrate(12);
      }, LONG_PRESS_MS);
    } else {
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
  });

  // While an item is being dragged on touch, stop the page from scrolling (older browsers ignore touch-action).
  document.addEventListener('touchmove', (e) => { if (drag) e.preventDefault(); }, { passive: false });

  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    drag.cx = e.clientX; drag.cy = e.clientY;
    const dx = e.clientX - drag.sx, dy = e.clientY + window.scrollY - drag.sy;
    const dist = Math.hypot(dx, dy);
    if (!drag.started) {
      if (dist < (drag.type === 'touch' ? 6 : 4)) return;
      startDrag();
    }
    updateDrag();
  });

  function startDrag() {
    drag.started = true;
    clearTimeout(drag.timer);
    drag.el.classList.remove('lifted');
    drag.els = carried(byId(drag.id)).map((b) => elFor(b.id));
    drag.els.forEach((x) => x.classList.add('dragging'));
    drag.el.closest('.shelf').classList.add('drag-host');
    closeMenu(false);
    autoScroll();
  }

  function updateDrag() {
    const dx = drag.cx - drag.sx, dy = drag.cy + window.scrollY - drag.sy;
    drag.els.forEach((x) => { x.style.setProperty('--dx', dx + 'px'); x.style.setProperty('--dy', dy + 'px'); });
    const r = drag.el.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    const u = st.width / 100;
    // scale(1.06) grows from the bottom centre; undo that for the drop position
    const it = byId(drag.id);
    const w = it.on ? dims(it).w : footW(it);
    const centerX = (r.left + r.right) / 2;
    const xUnits = (centerX - st.left) / u - w / 2;
    const yUnits = (r.bottom - st.top) / u;
    let best = 0;
    SHELVES.forEach((y, i) => { if (Math.abs(y - yUnits) < Math.abs(SHELVES[best] - yUnits)) best = i; });
    drag.target = { shelf: best, x: Math.max(0, Math.min(100 - w, xUnits)) };
    // A flat book held over another flat book or pile goes on top of it.
    const own = it.on ? PILE.pileOf(items, it) : null;
    const books = carried(it);
    const cx = (centerX - st.left) / u;
    const on = it.flat && items.find((b) => {
      if (b.type !== 'book' || !b.flat || b.on || books.includes(b)) return false;
      const y = SHELVES[b.shelf], h = pileH(PILE.pileOf(items, b));
      return cx > b.x && cx < b.x + footW(b) && yUnits < y + 3 && yUnits > y - Math.min(h + 6, 25) && canStack(books, b);
    });
    if (on) {
      drag.target = { stack: on.id };
      if (own && own[0] === on) { // inside its own pile: the height decides the new position
        let h = SHELVES[on.shelf], at = 0;
        own.filter((b) => b !== it).forEach((b) => { if (yUnits < h - dims(b).h / 2) at++; h -= dims(b).h; });
        drag.target.at = at;
      }
    }
    const lit = on ? PILE.pileOf(items, on).filter((b) => b !== it).map((b) => b.id) : [];
    shelvesEl.querySelectorAll('.book.flat').forEach((x) => x.classList.toggle('stack-target', lit.includes(x.dataset.id)));
    boardsEl.querySelectorAll('.board').forEach((b) => b.classList.toggle('is-target', !on && +b.dataset.shelf === best));
  }

  function autoScroll() {
    if (!drag || !drag.started) return;
    const edge = 70;
    let v = 0;
    if (drag.cy < edge) v = -Math.ceil((edge - drag.cy) / 6);
    else if (drag.cy > window.innerHeight - edge) v = Math.ceil((drag.cy - (window.innerHeight - edge)) / 6);
    if (v) { window.scrollBy(0, v); updateDrag(); }
    requestAnimationFrame(autoScroll);
  }

  function endVisuals() {
    if (!drag) return;
    clearTimeout(drag.timer);
    (drag.els || [drag.el]).forEach((x) => {
      x.classList.remove('dragging', 'lifted');
      x.style.removeProperty('--dx');
      x.style.removeProperty('--dy');
    });
    shelvesEl.querySelectorAll('.stack-target').forEach((x) => x.classList.remove('stack-target'));
    const host = drag.el.closest('.shelf');
    if (host) host.classList.remove('drag-host');
    boardsEl.querySelectorAll('.is-target').forEach((b) => b.classList.remove('is-target'));
  }

  function cancelGesture() { endVisuals(); drag = null; }

  window.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const g = drag;
    endVisuals();
    drag = null;
    if (g.started) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 400);
      if (g.target && g.target.stack) stackOn(g.id, g.target.stack, g.target.at);
      else if (g.target) moveTo(g.id, g.target.shelf, g.target.x);
    } else if (g.type === 'touch' && g.held) {
      // long-press without moving: open the options menu
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 400);
      itemMenu(g.id, { x: e.clientX - 20, y: e.clientY + 12 });
    }
  });
  window.addEventListener('pointercancel', (e) => { if (drag && e.pointerId === drag.pointerId) { const started = drag.started; cancelGesture(); if (started) render(); } });

  stage.addEventListener('click', (e) => {
    const el = e.target.closest('.item');
    if (!el) return;
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; return; }
    const it = byId(el.dataset.id);
    if (!it) return;
    if (it.type === 'book') touchBook(it.id);
    else if (it.type === 'frame') viewFrame(it);
    else if (it.type === 'decor') itemMenu(it.id, e.detail === 0 ? null : { x: e.clientX, y: e.clientY });
  }, true);

  // Opening in a background tab with the middle button counts too.
  stage.addEventListener('auxclick', (e) => {
    const el = e.target.closest('.book');
    if (el && e.button === 1) touchBook(el.dataset.id);
  });

  stage.addEventListener('contextmenu', (e) => {
    const el = e.target.closest('.item');
    if (!el) return;
    e.preventDefault();
    if (lastPointerType === 'touch') return; // handled by long-press
    const fromKeyboard = e.button !== 2 && e.clientX === 0 && e.clientY === 0;
    itemMenu(el.dataset.id, fromKeyboard ? null : { x: e.clientX, y: e.clientY });
  });

  stage.addEventListener('keydown', (e) => {
    const el = e.target.closest('.item');
    if (!el) return;
    const id = el.dataset.id;
    if (e.altKey && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      if (e.key === 'ArrowLeft') nudge(id, -1);
      else if (e.key === 'ArrowRight') nudge(id, 1);
      else changeShelf(id, e.key === 'ArrowUp' ? -1 : 1);
    } else if ((e.shiftKey && e.key === 'F10') || e.key === 'ContextMenu') {
      e.preventDefault();
      lastPointerType = 'keyboard';
      itemMenu(id, null);
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      const row = [...shelvesEl.querySelectorAll('.item')];
      const next = row[row.indexOf(el) + 1] || row[row.indexOf(el) - 1];
      removeItem(id);
      if (next && elFor(next.dataset.id)) elFor(next.dataset.id).focus();
    }
  });

  // ---------- Photo viewer ----------
  const viewer = document.getElementById('viewer');
  function viewFrame(it) {
    const img = document.getElementById('viewerImg');
    const art = document.getElementById('viewerArt');
    if (it.src) { img.hidden = false; img.src = it.src; img.alt = it.caption || 'Photo'; art.innerHTML = ''; }
    else { img.hidden = true; img.removeAttribute('src'); art.innerHTML = ART.floralArt(); }
    document.getElementById('viewerCaption').textContent = it.caption || '';
    viewer.dataset.returnId = it.id;
    viewer.showModal();
  }
  viewer.addEventListener('close', () => { const el = elFor(viewer.dataset.returnId || ''); if (el) el.focus(); });
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });

  // ---------- Add / edit dialog ----------
  const dlg = document.getElementById('itemDialog');
  const form = document.getElementById('itemForm');
  const formError = document.getElementById('formError');
  const shelfSelect = document.getElementById('shelfSelect');
  const swatches = document.getElementById('swatches');
  const decorGrid = document.getElementById('decorGrid');
  const dropzone = document.getElementById('dropzone');
  const photoInput = document.getElementById('photoInput');
  const photoPreview = document.getElementById('photoPreview');
  const dropHelp = document.getElementById('dropHelp');
  let editing = null;   // item being edited, or null when adding
  let pendingPhoto = null; // { src, ratio }
  let chosenColor = COLORS[0];
  let colorInput;

  // shelf options
  (function () {
    const any = new Option('Any shelf with room', 'any');
    shelfSelect.add(any);
    SHELVES.forEach((_, i) => shelfSelect.add(new Option(`Shelf ${i + 1}${i === 0 ? ' (top)' : i === SHELVES.length - 1 ? ' (bottom)' : ''}`, String(i))));
  })();

  // colour swatches
  COLORS.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'swatch'; b.style.background = c; b.dataset.color = c;
    b.setAttribute('aria-label', `Colour ${c}`);
    b.addEventListener('click', () => setColor(c));
    swatches.appendChild(b);
  });
  colorInput = document.createElement('input');
  colorInput.type = 'color'; colorInput.setAttribute('aria-label', 'Custom colour');
  colorInput.addEventListener('input', () => setColor(colorInput.value));
  swatches.appendChild(colorInput);
  function setColor(c) {
    chosenColor = c.toLowerCase();
    colorInput.value = chosenColor;
    swatches.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.color === chosenColor)));
  }

  // decoration choices
  Object.entries(ART.decor).forEach(([key, d], i) => {
    const lab = document.createElement('label');
    const inp = document.createElement('input');
    inp.type = 'radio'; inp.name = 'decorKind'; inp.value = key; if (i === 0) inp.checked = true;
    const tile = document.createElement('span'); tile.className = 'tile';
    tile.innerHTML = d.svg();
    const t = document.createElement('span'); t.textContent = d.label; tile.appendChild(t);
    lab.append(inp, tile);
    decorGrid.appendChild(lab);
  });

  function currentKind() { return form.elements.kind.value; }
  function showPanel(kind) {
    form.querySelectorAll('.panel').forEach((p) => { p.hidden = p.dataset.panel !== kind; });
    formError.textContent = '';
    form.elements.title.required = kind === 'book';
    form.elements.url.required = kind === 'book';
  }
  form.querySelectorAll('input[name=kind]').forEach((r) => r.addEventListener('change', () => showPanel(currentKind())));

  function setPhoto(p) {
    pendingPhoto = p;
    if (p) {
      photoPreview.src = p.src; photoPreview.hidden = false;
      dropzone.classList.add('has-photo');
      dropHelp.innerHTML = 'Drop another photo, or <u>choose a different one</u>';
    } else {
      photoPreview.hidden = true; photoPreview.removeAttribute('src');
      dropzone.classList.remove('has-photo');
      dropHelp.innerHTML = 'Drop a photo here, or <u>choose one</u>';
    }
  }

  function openItemDialog(it, opts = {}) {
    editing = it || null;
    form.reset();
    formError.textContent = '';
    const kind = it ? it.type : (opts.kind || 'book');
    form.elements.kind.value = kind;
    document.getElementById('kindPicker').hidden = !!it;
    showPanel(kind);
    setPhoto(null);
    setColor(COLORS[Math.floor(Math.random() * COLORS.length)]);
    shelfSelect.value = it ? String(it.shelf) : 'any';
    const del = document.getElementById('deleteInDialog');
    del.hidden = !it;
    const names = { book: 'book', frame: 'photo frame', decor: 'decoration' };
    document.getElementById('itemDialogTitle').textContent = it ? `Edit ${names[kind]}` : 'Add to the shelf';
    document.getElementById('submitBtn').textContent = it ? 'Save' : 'Add to shelf';
    if (it && it.type === 'book') {
      form.elements.title.value = it.title;
      form.elements.url.value = it.url;
      form.elements.position.value = it.flat ? 'flat' : 'up';
      setColor(it.color);
    } else if (it && it.type === 'frame') {
      form.elements.caption.value = it.caption || '';
      form.elements.size.value = it.size;
      if (it.src) setPhoto({ src: it.src, ratio: it.ratio, existing: true });
    } else if (it && it.type === 'decor') {
      form.querySelector(`input[name=decorKind][value="${it.kind}"]`).checked = true;
    }
    if (opts.photo) setPhoto(opts.photo);
    dlg.dataset.returnId = it ? it.id : '';
    dlg.showModal();
    const focusTarget = kind === 'book' ? form.elements.title : kind === 'frame' ? dropzone : form.querySelector('input[name=decorKind]:checked');
    focusTarget.focus();
  }

  document.getElementById('cancelBtn').addEventListener('click', () => dlg.close());
  document.getElementById('deleteInDialog').addEventListener('click', () => {
    const id = editing && editing.id;
    dlg.close();
    if (id) removeItem(id);
  });
  dlg.addEventListener('close', () => {
    const rid = dlg.dataset.returnId;
    const el = rid ? elFor(rid) : null;
    (el || document.getElementById('addBtn')).focus();
    editing = null;
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  // photo input
  dropzone.addEventListener('click', () => photoInput.click());
  dropzone.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); photoInput.click(); } });
  photoInput.addEventListener('change', async () => { if (photoInput.files[0]) await takePhoto(photoInput.files[0]); photoInput.value = ''; });
  ['dragenter', 'dragover'].forEach((t) => dropzone.addEventListener(t, (e) => { e.preventDefault(); dropzone.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => dropzone.addEventListener(t, () => dropzone.classList.remove('over')));
  dropzone.addEventListener('drop', async (e) => {
    e.preventDefault(); e.stopPropagation();
    const file = [...(e.dataTransfer.files || [])].find((f) => f.type.startsWith('image/'));
    if (file) await takePhoto(file); else formError.textContent = 'That is not an image file.';
  });

  async function takePhoto(file) {
    formError.textContent = '';
    try { setPhoto(await shrinkImage(file)); }
    catch (err) { formError.textContent = 'Could not read that image. Try a JPG or PNG.'; }
  }

  // Resize to at most 640 px on the long side and store as JPEG to keep localStorage small.
  function shrinkImage(file) {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith('image/')) { reject(new Error('not an image')); return; }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const max = 640;
        const w0 = img.naturalWidth, h0 = img.naturalHeight;
        if (!w0 || !h0) { URL.revokeObjectURL(url); reject(new Error('empty')); return; }
        const s = Math.min(1, max / Math.max(w0, h0));
        const w = Math.max(1, Math.round(w0 * s)), h = Math.max(1, Math.round(h0 * s));
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve({ src: c.toDataURL('image/jpeg', 0.8), ratio: Math.max(0.25, Math.min(4, w / h)) });
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  const newId = (p) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formError.textContent = '';
    const kind = editing ? editing.type : currentKind();
    const shelfVal = shelfSelect.value;
    const wanted = shelfVal === 'any' ? null : Number(shelfVal);
    let draft;
    if (kind === 'book') {
      const title = form.elements.title.value.trim();
      let url = form.elements.url.value.trim();
      if (url && !/^[a-z][a-z0-9+.-]*:/i.test(url)) url = 'https://' + url;
      const safe = safeUrl(url);
      if (!title) { formError.textContent = 'Give the book a title.'; form.elements.title.focus(); return; }
      if (!safe) { formError.textContent = 'Enter a link that starts with https://'; form.elements.url.focus(); return; }
      draft = { type: 'book', title, url: safe, color: chosenColor, h: editing ? editing.h : Math.round((20.5 + Math.random() * 4) * 10) / 10, pattern: editing ? editing.pattern : Math.floor(Math.random() * 3), flat: form.elements.position.value === 'flat' ? true : undefined, touched: Date.now() };
    } else if (kind === 'frame') {
      const photo = pendingPhoto || (editing && !editing.src ? { src: null, ratio: editing.ratio } : null);
      if (!photo) { formError.textContent = 'Choose or drop a photo first.'; dropzone.focus(); return; }
      draft = { type: 'frame', src: photo.src, art: photo.src ? undefined : 'floral', ratio: photo.ratio, size: form.elements.size.value, caption: form.elements.caption.value.trim() };
    } else {
      draft = { type: 'decor', kind: form.querySelector('input[name=decorKind]:checked').value };
    }

    let savedId;
    const ok = commit(() => {
      if (editing) {
        const it = byId(editing.id);
        const oldShelf = it.shelf;
        if (kind === 'book' && (!draft.flat || (wanted != null && wanted !== oldShelf))) PILE.detach(items, it);
        Object.keys(draft).forEach((k) => { if (draft[k] === undefined) delete it[k]; else it[k] = draft[k]; });
        savedId = it.id;
        const target = wanted == null ? oldShelf : wanted;
        if (target !== oldShelf) {
          const x = findSpot(target, dims(it).w, it.id);
          if (x == null) { formError.textContent = `No room on shelf ${target + 1}.`; return false; }
          it.shelf = target; it.x = x;
          resolveShelf(oldShelf);
        }
        if (kind === 'book' && it.flat && pileH(PILE.pileOf(items, it)) > BAND) { formError.textContent = 'With that title the pile gets too high. Take the book off the pile first.'; return false; }
        if (!fits(it.shelf)) { formError.textContent = 'That no longer fits on its shelf. Pick another shelf.'; return false; }
        resolveShelf(it.shelf);
      } else {
        const it = Object.assign({ id: newId(kind), shelf: 0, x: L }, draft);
        if (it.art === undefined) delete it.art;
        const spot = findSpotAnywhere(dims(it).w, wanted, it.type);
        if (!spot) { formError.textContent = wanted == null ? 'The shelves are full. Remove something first.' : `No room on shelf ${wanted + 1}. Try another shelf.`; return false; }
        it.shelf = spot.shelf; it.x = spot.x;
        items.push(it);
        resolveShelf(it.shelf);
        savedId = it.id;
      }
    }, 'Browser storage is full. Try a smaller photo or remove one.');
    if (!ok) return;
    dlg.dataset.returnId = savedId;
    dlg.close();
    const it = byId(savedId);
    announce(editing ? `${labelOf(it)} saved.` : `${labelOf(it)} added to shelf ${it.shelf + 1}.`);
    const el = elFor(savedId);
    if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });

  document.getElementById('addBtn').addEventListener('click', () => openItemDialog(null));

  // Dropping an image anywhere on the page starts a new photo frame.
  window.addEventListener('dragover', (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  window.addEventListener('drop', async (e) => {
    if (!e.dataTransfer || !e.dataTransfer.files.length) return;
    e.preventDefault();
    if (dlg.open || document.getElementById('addBtn').hidden) return;
    const file = [...e.dataTransfer.files].find((f) => f.type.startsWith('image/'));
    if (!file) { toast('Only image files can go in a frame.'); return; }
    try { openItemDialog(null, { kind: 'frame', photo: await shrinkImage(file) }); }
    catch (err) { toast('Could not read that image.'); }
  });

  // ---------- Export / import / reset ----------
  function exportLayout() {
    const data = JSON.stringify({ app: 'bookshelf', version: 1, exportedAt: new Date().toISOString(), ivy, items }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `bookshelf-layout-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Layout exported.');
  }

  const importInput = document.getElementById('importInput');
  importInput.addEventListener('change', async () => {
    const file = importInput.files[0];
    importInput.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const next = validateLayout(parsed);
      if (!window.confirm(`Replace the current shelf with ${next.length} items from “${file.name}”?`)) return;
      stampBooks(next);
      resolveAll(next);
      const before = items, beforeIvy = ivy;
      items = next;
      ivy = AGE.readIvy(parsed.ivy, Date.now());
      if (!save(true)) { items = before; ivy = beforeIvy; toast('That layout is too big for browser storage.'); return; }
      render();
      toast(`Imported ${next.length} items.`);
    } catch (err) {
      toast(`Could not import: ${err.message}`);
    }
  });

  function resetLayout() {
    if (!window.confirm('Reset to the starter shelf? Your added books and photos will be removed. Export first if you want to keep them.')) return;
    items = stampBooks(starter());
    ivy = { grown: 0, since: Date.now() };
    resolveAll(items);
    save(true);
    render();
    toast('Shelf reset.');
  }

  const moreBtn = document.getElementById('moreBtn');
  moreBtn.addEventListener('click', () => {
    if (!menu.hidden) { closeMenu(); return; }
    const r = moreBtn.getBoundingClientRect();
    moreBtn.setAttribute('aria-expanded', 'true');
    openMenu([
      { label: 'Trim the vines', disabled: trimBtn.hidden, run: trimVines },
      '-',
      { label: 'Export layout (JSON)', run: exportLayout },
      { label: 'Import layout…', run: () => importInput.click() },
      '-',
      { label: 'Reset to starter shelf', danger: true, run: resetLayout }
    ], { x: r.right - 220, y: r.bottom + 6 }, moreBtn);
  });

  // ---------- Online sync through GitHub ----------
  // The shelf is stored as shelf/layout.json on the main branch of the repo (Pages serves gh-pages,
  // so saving does not rebuild the site). Anyone can read it; writing needs the owner's key.
  const SYNC = { owner: 'roe-rho', repo: 'MyBookshelf', branch: 'main', path: 'shelf/layout.json' };
  const TOKEN_KEY = 'bookshelf.githubKey.v1';
  const syncBtn = document.getElementById('syncBtn');
  const syncLabel = document.getElementById('syncLabel');
  let remoteSha = null;       // null = unknown, '' = file does not exist yet
  let pushTimer = null, pushing = false, pushAgain = false, lastPull = 0, syncState = 'idle';

  const apiUrl = (p) => `https://api.github.com/repos/${SYNC.owner}/${SYNC.repo}${p}`;
  const fileUrl = () => apiUrl(`/contents/${SYNC.path}?ref=${SYNC.branch}`);
  function getKey() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }
  function ghHeaders(extra, key = getKey()) {
    const h = Object.assign({ Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }, extra);
    if (key) h.Authorization = 'Bearer ' + key;
    return h;
  }
  function b64encode(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function b64decode(b64) {
    const bin = atob(b64.replace(/\s/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function setSync(state, detail) {
    syncState = state;
    const labels = {
      off: 'Turn on sync', saving: 'Saving…', synced: 'Saved online', readonly: 'Turn on sync',
      error: 'Sync problem', offline: 'Offline', loading: 'Loading…'
    };
    syncLabel.textContent = labels[state] || '';
    syncBtn.dataset.state = state;
    syncBtn.setAttribute('aria-label', 'Online sync: ' + (labels[state] || ''));
    // Only a device connected with the owner's key may add things; visitors can still rearrange for fun.
    document.getElementById('addBtn').hidden = !getKey();
    syncBtn.title = detail || (state === 'readonly' ? 'Showing the online shelf. Turn on sync to save changes from this device.'
      : state === 'off' ? 'Changes are saved on this device only. Turn on sync to see them on your other devices.' : labels[state]);
  }

  async function fetchRemote() {
    const r = await fetch(fileUrl(), { headers: ghHeaders(), cache: 'no-store' });
    if (r.status === 404) { remoteSha = ''; return null; }
    if (!r.ok) throw new Error('GitHub answered ' + r.status);
    const meta = await r.json();
    remoteSha = meta.sha;
    let text;
    if (meta.encoding === 'base64' && meta.content) text = b64decode(meta.content);
    else {
      const raw = await fetch(fileUrl(), { headers: ghHeaders({ Accept: 'application/vnd.github.raw+json' }), cache: 'no-store' });
      if (!raw.ok) throw new Error('GitHub answered ' + raw.status);
      text = await raw.text();
    }
    const obj = JSON.parse(text);
    const list = validateLayout(obj);
    fixMovedLinks(list, false);
    const when = Number(obj.updatedAt) || 0;
    return { items: stampBooks(list, when), updatedAt: when, ivy: AGE.readIvy(obj.ivy, when || Date.now()) };
  }

  const busy = () => !!drag || dlg.open || !menu.hidden;

  async function pull(force) {
    if (!force && (busy() || Date.now() - lastPull < 30000)) return;
    lastPull = Date.now();
    const key = getKey();
    if (!pushing) setSync('loading');
    try {
      const remote = await fetchRemote();
      if (!remote) { // nothing online yet: the first connected device uploads its shelf
        if (key) schedulePush(0); else setSync('off');
        return;
      }
      // Dust and vines are merged, not overwritten: opening a book on a device with an old copy of the
      // shelf must never replace newer changes made on another device.
      let news = false;
      if (key && updatedAt) { // updatedAt 0 = still the starter shelf, which knows nothing
        const mine = { items, ivy };
        news = AGE.mergeAging(mine, remote);
        ivy = mine.ivy;
      }
      // Visitors always get the owner's online shelf back; their own moves are only temporary.
      if ((remote.updatedAt > updatedAt || !key) && !busy()) {
        items = remote.items;
        ivy = remote.ivy;
        resolveAll(items);
        updatedAt = remote.updatedAt;
      } else if (remote.updatedAt < updatedAt && key) {
        schedulePush(0);
        return;
      }
      if (key && remote.updatedAt === updatedAt) { // this device is up to date: note the visit
        const now = AGE.visit(ivy, Date.now());
        if (now !== ivy) { ivy = now; news = true; }
      } else news = false;
      if (!busy()) { save(false); render(); }
      if (news) { schedulePush(0); return; }
      if (!pushing) setSync(key ? 'synced' : 'readonly');
    } catch (e) {
      if (!pushing) setSync(navigator.onLine === false ? 'offline' : 'error', 'Could not load the online shelf: ' + e.message);
    }
  }

  function schedulePush(delay = 1200) {
    if (!getKey()) { setSync(syncState === 'readonly' ? 'readonly' : 'off'); return; }
    clearTimeout(pushTimer);
    setSync('saving');
    pushTimer = setTimeout(push, delay);
  }

  async function push() {
    const key = getKey();
    if (!key) return;
    if (pushing) { pushAgain = true; return; }
    pushing = true;
    setSync('saving');
    try {
      const body = JSON.stringify({ app: 'bookshelf', version: 1, updatedAt, ivy, items });
      for (let attempt = 0; attempt < 3; attempt++) {
        if (remoteSha === null) {
          const r0 = await fetch(fileUrl(), { headers: ghHeaders(), cache: 'no-store' });
          if (r0.status === 404) remoteSha = '';
          else if (r0.ok) remoteSha = (await r0.json()).sha;
          else throw new Error('GitHub answered ' + r0.status);
        }
        const payload = { message: 'Update shelf layout', content: b64encode(body), branch: SYNC.branch };
        if (remoteSha) payload.sha = remoteSha;
        const r = await fetch(apiUrl(`/contents/${SYNC.path}`), {
          method: 'PUT', headers: ghHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(payload)
        });
        if (r.ok) { remoteSha = (await r.json()).content.sha; setSync('synced'); return; }
        if (r.status === 409 || r.status === 422) { remoteSha = null; continue; } // file changed meanwhile: get its new version id
        if (r.status === 401) throw new Error('the GitHub key was rejected. Connect again with a new key.');
        if (r.status === 403 || r.status === 404) throw new Error('the GitHub key may not write to MyBookshelf. Give it "Contents: Read and write".');
        throw new Error('GitHub answered ' + r.status);
      }
      throw new Error('the file kept changing. Try again.');
    } catch (e) {
      setSync(navigator.onLine === false ? 'offline' : 'error', 'Not saved online: ' + e.message);
      toast('Not saved online: ' + e.message);
    } finally {
      pushing = false;
      if (pushAgain) { pushAgain = false; push(); }
    }
  }

  let nudged = false;
  // Load first (that merges and then uploads), see pull().
  onAging = (tellVisitor) => { if (getKey()) pull(true); else if (tellVisitor) onUserChange(); };
  onUserChange = () => {
    if (getKey()) { schedulePush(); return; }
    // Not connected: say so once per visit, so a change is not mistaken for being online.
    if (!nudged) {
      nudged = true;
      toast('Only you see this change. Reload to get the real shelf back.', 'Turn on sync', openSyncDialog);
    }
  };

  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(false); });
  window.addEventListener('online', () => { if (getKey() && syncState !== 'synced') schedulePush(0); else pull(true); });
  // Last chance to upload if the tab closes during the short wait before saving.
  window.addEventListener('pagehide', () => { if (pushTimer && !pushing && getKey()) { clearTimeout(pushTimer); push(); } });

  // Connect dialog
  const syncDialog = document.getElementById('syncDialog');
  const syncForm = document.getElementById('syncForm');
  const syncError = document.getElementById('syncError');
  const syncKeyInput = document.getElementById('syncKey');
  const syncDisconnect = document.getElementById('syncDisconnect');
  function openSyncDialog() {
    syncForm.reset();
    syncError.textContent = '';
    const connected = !!getKey();
    document.getElementById('syncStatusText').textContent = connected
      ? 'This device is connected. Every change is saved online automatically.'
      : 'This device is not connected yet. It shows the online shelf, but changes stay on this device.';
    syncDisconnect.hidden = !connected;
    document.getElementById('syncSubmit').textContent = connected ? 'Replace key' : 'Connect';
    syncDialog.showModal();
    syncKeyInput.focus();
  }
  syncBtn.addEventListener('click', openSyncDialog);
  document.getElementById('syncCancel').addEventListener('click', () => syncDialog.close());
  syncDialog.addEventListener('close', () => syncBtn.focus());
  syncDialog.addEventListener('click', (e) => { if (e.target === syncDialog) syncDialog.close(); });
  syncDisconnect.addEventListener('click', () => {
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
    syncDialog.close();
    setSync('readonly');
    toast('This device is disconnected. Changes now stay on this device.');
  });
  syncForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = syncKeyInput.value.trim();
    syncError.textContent = '';
    if (!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(key)) { syncError.textContent = 'That does not look like a GitHub key. It starts with github_pat_.'; return; }
    const submit = document.getElementById('syncSubmit');
    submit.disabled = true;
    try {
      const r = await fetch(apiUrl(''), { headers: ghHeaders({}, key), cache: 'no-store' });
      if (r.status === 401) throw new Error('GitHub rejected this key. Check that you copied all of it.');
      if (!r.ok) throw new Error('This key cannot open roe-rho/MyBookshelf. Choose that repository when you create the key.');
      try { localStorage.setItem(TOKEN_KEY, key); } catch (err) { throw new Error('This browser does not allow saving the key.'); }
      syncDialog.close();
      toast('Connected. This shelf now saves online.');
      await pull(true);
      if (syncState === 'synced' && remoteSha === '') schedulePush(0);
    } catch (err) {
      syncError.textContent = err.message;
    } finally {
      submit.disabled = false;
    }
  });

  setSync(getKey() ? 'loading' : 'off');
  pull(true);

  // Expose a tiny hook for automated checks.
  window.__shelf = { get items() { return items; }, get ivy() { return ivy; }, validateLayout, bookLayout, dims, STORE_KEY, syncNow: () => pull(true) };

  render();
})();
