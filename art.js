/* Hand-made SVG art for the bookshelf. All drawings are generated here; no external images. */
(function () {
  'use strict';

  // Small seeded random generator so the art looks the same on every visit.
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const f = (n) => Math.round(n * 100) / 100;
  let uid = 0;
  const nextId = (p) => `${p}${++uid}`;

  // ---------- Ivy ----------
  const LEAF = 'M0,0 C-0.55,-0.15 -0.95,-0.7 -0.75,-1.25 C-0.55,-1.75 -0.15,-1.75 0,-2.2 C0.15,-1.75 0.55,-1.75 0.75,-1.25 C0.95,-0.7 0.55,-0.15 0,0Z';
  const IVY_GREENS = ['#2f5a2e', '#3c6e37', '#4b8442', '#5e9a4f', '#356432'];

  function leaf(x, y, rot, s, fill) {
    return `<path d="${LEAF}" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})" fill="${fill}"/>` +
      `<path d="M0,-0.1 L0,-1.7" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})" stroke="rgba(200,230,170,.35)" stroke-width="0.12" fill="none"/>`;
  }

  // grown = days of untrimmed growth; 0 gives the normal ivy. The new part of each strand is its own
  // group (.ivy-new) so it can fall off when trimmed.
  function ivySVG(grown = 0) {
    const r = rng(7);
    const back = [], stems = [], front = [], fresh = [];
    const pick = () => IVY_GREENS[Math.floor(r() * IVY_GREENS.length)];
    const archPt = (t, off) => {
      const th = Math.PI + 0.1 + t * (Math.PI - 0.2);
      return [50 + (46 + off) * Math.cos(th), 49 + (46 + off) * Math.sin(th)];
    };
    // garland along the arch
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const [x, y] = archPt(t, 0.5 + Math.sin(i * 0.7) * 0.8);
      d += (i ? ' L' : 'M') + f(x) + ',' + f(y);
      const n = 2 + Math.floor(r() * 2);
      for (let k = 0; k < n; k++) {
        const lx = x + (r() - 0.5) * 3.2, ly = y + (r() - 0.5) * 3.2;
        (r() < 0.5 ? back : front).push(leaf(lx, ly, r() * 360, 0.9 + r() * 0.7, pick()));
      }
    }
    stems.push(`<path d="${d}" stroke="#3a5a2c" stroke-width="0.45" fill="none" stroke-linecap="round"/>`);
    // thick tuft across the top
    for (let i = 0; i < 70; i++) {
      const x = 22 + r() * 56, y = 2 + r() * 6 + Math.abs(x - 50) * 0.08;
      front.push(leaf(x, y, 120 + r() * 120, 1 + r() * 0.8, pick()));
    }
    // hanging strands: [t on arch, length]
    const strands = [[0.06, 22], [0.12, 34], [0.19, 46], [0.27, 30], [0.33, 52], [0.41, 26], [0.47, 38], [0.53, 20],
      [0.6, 28], [0.66, 18], [0.72, 24], [0.79, 16], [0.86, 40], [0.93, 30]];
    strands.forEach(([t, len], si) => {
      let [x, y] = archPt(t, 1);
      const phase = r() * 6, amp = 0.8 + r() * 1.2;
      let p = `M${f(x)},${f(y)}`;
      const steps = Math.round(len / 1.5);
      const rn = rng(900 + si); // separate generator, so the normal ivy looks the same at any length
      const longest = 148 + rn() * 32 - y;
      const extra = grown > 0 ? Math.max(0, Math.round(Math.min(grown * 2.4 * (0.6 + rn() * 0.8), longest - len) / 1.5)) : 0;
      const total = steps + extra;
      for (let s = 1; s <= steps; s++) {
        const yy = y + s * 1.5;
        const xx = x + Math.sin(s * 0.35 + phase) * amp;
        p += ` L${f(xx)},${f(yy)}`;
        const side = s % 2 ? 1 : -1;
        const size = 1.35 - (s / total) * 0.65;
        const rot = 180 + side * (30 + r() * 35);
        front.push(leaf(xx + side * 0.25, yy, rot, size, pick()));
      }
      stems.push(`<path d="${p}" stroke="#3a5a2c" stroke-width="0.3" fill="none" stroke-linecap="round"/>`);
      if (extra) {
        const at = (s) => [x + Math.sin(s * 0.35 + phase) * amp, y + s * 1.5];
        let q = `M${at(steps).map(f).join(',')}`, leaves = '';
        for (let s = steps + 1; s <= total; s++) {
          const [xx, yy] = at(s);
          q += ` L${f(xx)},${f(yy)}`;
          const side = s % 2 ? 1 : -1;
          const young = total - s < 5; // the tip is light green
          leaves += leaf(xx + side * 0.25, yy, 180 + side * (30 + rn() * 35), 1.35 - (s / total) * 0.65,
            young ? '#8fbf6a' : IVY_GREENS[Math.floor(rn() * IVY_GREENS.length)]);
        }
        fresh.push(`<g class="ivy-new" style="--d:${f(rn() * 0.35)}s"><path d="${q}" stroke="#4f7a3a" stroke-width="0.3" fill="none" stroke-linecap="round"/>${leaves}</g>`);
      }
    });
    return `<svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg" focusable="false">` +
      `<g opacity=".92">${back.join('')}</g>${stems.join('')}${fresh.join('')}<g>${front.join('')}</g></svg>`;
  }

  // ---------- Flowers ----------
  function blossom(x, y, r, petal, center, rot) {
    let s = '';
    for (let k = 0; k < 5; k++) {
      const a = (rot + k * 72) * Math.PI / 180;
      s += `<circle cx="${f(x + Math.cos(a) * r * 0.85)}" cy="${f(y + Math.sin(a) * r * 0.85)}" r="${f(r * 0.72)}" fill="${petal}"/>`;
    }
    return s + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.32)}" fill="${center}"/>`;
  }

  // ---------- Decorations ----------
  function bonsai() {
    const r = rng(2024);
    const pinks = ['#fbe4ea', '#f8cdd7', '#f4b6c4', '#eea0b3', '#f9d6de'];
    const clusters = [[42, 64, 26], [78, 40, 30], [116, 30, 28], [152, 56, 28], [176, 74, 17], [100, 70, 18], [60, 86, 14]];
    let cloud = '', flowers = '', petals = '';
    clusters.forEach(([cx, cy, R]) => {
      for (let i = 0; i < 9; i++) {
        const a = r() * Math.PI * 2, d = r() * R * 0.55;
        cloud += `<circle cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d * 0.75)}" r="${f(R * (0.38 + r() * 0.22))}" fill="${i % 2 ? '#f2b3c3' : '#f6c6d2'}"/>`;
      }
      const n = Math.round(R * 1.3);
      for (let i = 0; i < n; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R * 0.95;
        const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.72;
        flowers += blossom(x, y, 3 + r() * 2, pinks[Math.floor(r() * pinks.length)], '#d9708f', r() * 72);
      }
    });
    // drifting petals and a few on the shelf
    const drift = [[20, 120], [178, 112], [188, 140], [30, 150], [165, 150]];
    drift.forEach(([x, y]) => { petals += `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="2" transform="rotate(${Math.round(r() * 180)} ${x} ${y})" fill="#f4b6c4"/>`; });
    [[14, 207], [22, 208], [184, 207], [192, 208.5]].forEach(([x, y]) => { petals += `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="1.6" fill="#f2adbf"/>`; });

    return `<svg viewBox="0 0 200 210" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <g fill="none" stroke-linecap="round" stroke="#5a3b2a">
        <path d="M98,104 C118,96 132,86 146,80 C156,76 166,74 176,76" stroke-width="7"/>
        <path d="M140,83 C146,74 150,66 152,58" stroke-width="4"/>
        <path d="M80,72 C66,66 56,62 40,64" stroke-width="7"/>
        <path d="M56,64 C50,56 44,52 34,52" stroke-width="3.5"/>
        <path d="M80,68 C82,56 90,46 106,34" stroke-width="6"/>
        <path d="M94,46 C86,40 80,38 74,38" stroke-width="3"/>
        <path d="M106,34 C112,30 118,28 124,28" stroke-width="3"/>
        <path d="M104,110 C100,96 98,86 100,72" stroke-width="3"/>
      </g>
      <path d="M84,169 C76,148 104,134 99,112 C95,96 70,92 74,70 L86,66 C84,84 110,92 112,110 C116,134 96,150 110,169 Z" fill="#5a3b2a"/>
      <path d="M90,166 C86,150 104,138 104,118" stroke="#7a5640" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M84,169 C78,166 70,167 64,170 M110,169 C118,166 128,167 134,170" stroke="#5a3b2a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g opacity=".95">${cloud}</g>
      <g>${flowers}</g>
      <g>${petals}</g>
      <rect x="40" y="168" width="120" height="5" rx="2.5" fill="#4a3426"/>
      <path d="M48,169 q6,-4 12,0 q6,-4 12,0 M126,169 q6,-4 12,0 q6,-4 12,0" stroke="#7d9b5a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="30" y="171" width="140" height="9" rx="3" fill="#6d7e8c"/>
      <path d="M38,180 H162 L156,201 H44 Z" fill="#5b6b78"/>
      <path d="M44,183 H156" stroke="#8495a3" stroke-width="2" opacity=".6"/>
      <rect x="50" y="200" width="14" height="9" rx="2" fill="#4d5c68"/>
      <rect x="136" y="200" width="14" height="9" rx="2" fill="#4d5c68"/>
    </svg>`;
  }

  function vase() {
    const r = rng(11);
    const pinks = ['#f2b8c6', '#e799b0', '#f7d2dc', '#d77a96', '#f9e1e7'];
    let stems = '', puffs = '';
    for (let i = 0; i < 9; i++) {
      const tx = 14 + r() * 72, ty = 8 + r() * 60;
      const cx = 50 + (tx - 50) * 0.3, cy = 110;
      stems += `<path d="M${f(46 + r() * 8)},168 Q${f(cx)},${cy} ${f(tx)},${f(ty)}" stroke="#6e8b55" stroke-width="1.6" fill="none"/>`;
      const n = 6 + Math.floor(r() * 6);
      for (let k = 0; k < n; k++) {
        puffs += `<circle cx="${f(tx + (r() - 0.5) * 16)}" cy="${f(ty + (r() - 0.5) * 12)}" r="${f(2.2 + r() * 2.2)}" fill="${pinks[Math.floor(r() * pinks.length)]}"/>`;
      }
    }
    return `<svg viewBox="0 0 100 180" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      ${stems}${puffs}
      <path d="M30,96 h40 v8 q0,6 6,10 q14,10 14,30 v24 q0,12 -12,12 h-56 q-12,0 -12,-12 v-24 q0,-20 14,-30 q6,-4 6,-10z" fill="rgba(255,255,255,.32)" stroke="rgba(255,255,255,.85)" stroke-width="2.5"/>
      <path d="M11,136 h78 v32 q0,10 -10,10 h-58 q-10,0 -10,-10z" fill="rgba(190,215,220,.35)"/>
      <rect x="28" y="92" width="44" height="7" rx="3" fill="rgba(255,255,255,.7)"/>
      <path d="M20,130 q-2,16 2,34" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    </svg>`;
  }

  function snake() {
    const id = nextId('sp');
    const leaves = [[48, 38, 26, 15], [64, 68, 6, 16], [80, 98, 22, 15], [36, 14, 70, 12], [94, 118, 58, 13], [58, 52, 48, 12]];
    let defs = '', body = '';
    leaves.forEach(([bx, tx, ty, w], i) => {
      const my = (168 + ty) / 2;
      const d = `M${bx - w / 2},170 C${bx - w / 2 - 3},${my} ${tx - 4},${ty + 34} ${tx},${ty} C${tx + 4},${ty + 34} ${bx + w / 2 + 3},${my} ${bx + w / 2},170 Z`;
      defs += `<clipPath id="${id}l${i}"><path d="${d}"/></clipPath>`;
      let bands = '';
      for (let y = ty + 12; y < 170; y += 13) {
        bands += `<path d="M0,${y} l8,-4 l8,4 l8,-4 l8,4 l8,-4 l8,4 l8,-4 l8,4 l8,-4 l8,4 l8,-4 l8,4 l8,-4 l8,4 l8,-4 l8,4" stroke="#9cc07c" stroke-width="2.2" fill="none" opacity=".55"/>`;
      }
      body += `<path d="${d}" fill="${i % 2 ? '#4a7643' : '#3f6a3b'}"/><g clip-path="url(#${id}l${i})">${bands}</g>` +
        `<path d="${d}" fill="none" stroke="#cdd27a" stroke-width="2.4"/>`;
    });
    let weave = '';
    for (let y = 182; y < 236; y += 8) weave += `<path d="M18,${y} H112" stroke="#7f5b3a" stroke-width="2.6"/>`;
    return `<svg viewBox="0 0 130 240" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <defs>${defs}<clipPath id="${id}pot"><path d="M18,172 h94 l-8,62 q-1,6 -7,6 h-64 q-6,0 -7,-6z"/></clipPath></defs>
      ${body}
      <path d="M18,172 h94 l-8,62 q-1,6 -7,6 h-64 q-6,0 -7,-6z" fill="#a67c52"/>
      <g clip-path="url(#${id}pot)">${weave}<path d="M40,172 v68 M65,172 v68 M90,172 v68" stroke="#b98d60" stroke-width="2" opacity=".6"/></g>
      <rect x="13" y="164" width="104" height="12" rx="5" fill="#8c6542"/>
      <path d="M18,168 H112" stroke="#a97f55" stroke-width="2" opacity=".7"/>
    </svg>`;
  }

  function candle() {
    const id = nextId('cg');
    return `<svg viewBox="0 0 90 100" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffe3a3" stop-opacity=".9"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient></defs>
      <circle class="glow" cx="45" cy="26" r="26" fill="url(#${id})"/>
      <rect x="10" y="34" width="70" height="64" rx="10" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.85)" stroke-width="2"/>
      <rect x="13" y="50" width="64" height="45" rx="8" fill="#f6e5d9"/>
      <ellipse cx="45" cy="50" rx="32" ry="5" fill="#fbf1e9"/>
      <path d="M45,50 V40" stroke="#3b2a20" stroke-width="2"/>
      <g class="flame"><path d="M45,20 C53,31 53,39 45,42 C37,39 37,31 45,20Z" fill="#f6b93b"/><path d="M45,29 C49,34 49,39 45,40.5 C41,39 41,34 45,29Z" fill="#fff1b8"/></g>
      <rect x="24" y="64" width="42" height="18" rx="2" fill="#fffaf4" opacity=".9"/>
      <path d="M31,71 h28 M35,76 h20" stroke="#c9a98c" stroke-width="1.6"/>
      <path d="M17,42 v48" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/>
    </svg>`;
  }

  function mug() {
    let petals = '';
    const cols = ['#c8553d', '#3e6a8a', '#e39b3d', '#c8553d', '#3e6a8a', '#e39b3d'];
    for (let k = 0; k < 6; k++) {
      petals += `<path d="M0,0 C-6,-6 -6,-16 0,-22 C6,-16 6,-6 0,0Z" transform="translate(44 56) rotate(${k * 60})" fill="${cols[k]}"/>`;
    }
    return `<svg viewBox="0 0 110 100" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <path d="M78,30 q26,0 26,24 q0,24 -26,24" stroke="#e9d6b4" stroke-width="9" fill="none"/>
      <path d="M8,12 h72 v74 q0,12 -12,12 h-48 q-12,0 -12,-12z" fill="#f3e5c8"/>
      <ellipse cx="44" cy="12" rx="36" ry="5" fill="#e3cda6"/>
      <ellipse cx="44" cy="12.5" rx="31" ry="3" fill="#6b4630"/>
      <path d="M8,22 h72 M8,90 h72" stroke="#c8553d" stroke-width="2.5"/>
      <path d="M14,27 h60" stroke="#3e6a8a" stroke-width="1.5" stroke-dasharray="3 4"/>
      <path d="M30,84 C34,74 40,72 44,78 C48,72 54,74 58,84" fill="#5d8a55"/>
      ${petals}
      <circle cx="44" cy="56" r="6" fill="#f3e5c8" stroke="#e39b3d" stroke-width="2"/>
      <circle cx="18" cy="40" r="2" fill="#e39b3d"/><circle cx="70" cy="40" r="2" fill="#e39b3d"/>
      <circle cx="18" cy="72" r="2" fill="#3e6a8a"/><circle cx="70" cy="72" r="2" fill="#3e6a8a"/>
      <path d="M14,20 v60" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>
    </svg>`;
  }

  const HEART = 'M0,0 C-2,-3 -9,-6 -9,-12 C-9,-17 -4,-19 0,-15 C4,-19 9,-17 9,-12 C9,-6 2,-3 0,0Z';
  function heart(x, y, rot, s, fill) {
    return `<path d="${HEART}" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})" fill="${fill}"/>` +
      `<path d="M0,-1 C0,-6 -1,-10 0,-14" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})" stroke="#b9d98a" stroke-width="1.2" fill="none" opacity=".7"/>`;
  }

  function pothos() {
    const r = rng(33);
    const greens = ['#4f8a3f', '#5f9c48', '#437a37', '#6aa84f'];
    let leaves = '';
    for (let i = 0; i < 16; i++) {
      const a = Math.PI + r() * Math.PI, d = 14 + r() * 26;
      const x = 75 + Math.cos(a) * d * 1.25, y = 92 + Math.sin(a) * d;
      leaves += heart(x, y, (a * 180 / Math.PI) + 90 + (r() - 0.5) * 30, 1.1 + r() * 0.5, greens[i % 4]);
    }
    // trailing vine over the shelf edge
    let vine = 'M106,98', trail = '';
    const pts = [[118, 106], [128, 122], [132, 140], [130, 160], [134, 180], [138, 200]];
    pts.forEach(([x, y], i) => {
      vine += ` L${x},${y}`;
      const side = i % 2 ? 1 : -1;
      trail += heart(x + side * 2, y, 180 + side * 50, 0.95 - i * 0.07, greens[(i + 1) % 4]);
    });
    return `<svg viewBox="0 0 150 150" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <path d="${vine}" stroke="#4a7a36" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${leaves}
      <path d="M40,94 h70 l-6,50 q-1,6 -7,6 h-44 q-6,0 -7,-6z" fill="#9a8d84"/>
      <rect x="36" y="90" width="78" height="10" rx="4" fill="#8a7d74"/>
      <path d="M48,104 v40" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>
      ${trail}
    </svg>`;
  }

  function pilea() {
    const r = rng(5);
    let stems = '', leaves = '';
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (1.05 + r() * 0.9), d = 30 + r() * 50;
      const x = 65 + Math.cos(a) * d * 0.85, y = 100 + Math.sin(a) * d;
      stems += `<path d="M65,100 Q${f(65 + (x - 65) * 0.3)},${f(y + 25)} ${f(x)},${f(y)}" stroke="#7a9a4e" stroke-width="1.6" fill="none"/>`;
      const rr = 9 + r() * 5;
      leaves += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${i % 2 ? '#5f9a4a' : '#4f8a3e'}"/><circle cx="${f(x - rr * 0.2)}" cy="${f(y - rr * 0.2)}" r="${f(rr * 0.55)}" fill="#7bb361" opacity=".55"/><circle cx="${f(x)}" cy="${f(y)}" r="1.5" fill="#d8e9a8"/>`;
    }
    return `<svg viewBox="0 0 130 150" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      ${stems}${leaves}
      <path d="M30,104 h70 l-7,40 q-1,6 -7,6 h-42 q-6,0 -7,-6z" fill="#e3a99b"/>
      <rect x="26" y="98" width="78" height="10" rx="4" fill="#d6968a"/>
      <path d="M40,112 v32" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>
    </svg>`;
  }

  function diffuser() {
    return `<svg viewBox="0 0 90 190" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <g stroke="#8b6a4e" stroke-width="2" stroke-linecap="round"><path d="M44,128 L18,10"/><path d="M45,128 L34,4"/><path d="M46,128 L56,6"/><path d="M46,128 L72,14"/><path d="M47,128 L82,32"/></g>
      <path d="M36,118 h18 v12 q24,8 24,30 q0,28 -33,28 q-33,0 -33,-28 q0,-22 24,-30z" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.9)" stroke-width="2"/>
      <path d="M14,160 q0,26 31,26 q31,0 31,-26z" fill="rgba(235,215,180,.55)"/>
      <rect x="34" y="113" width="22" height="8" rx="2" fill="#c9b8a6"/>
      <rect x="27" y="150" width="36" height="16" rx="2" fill="#fffaf4" opacity=".9"/>
      <path d="M33,158 h24" stroke="#c9a98c" stroke-width="1.6"/>
    </svg>`;
  }

  // ---------- Default framed print ----------
  function floralArt() {
    const r = rng(99);
    let sprigs = '';
    for (let i = 0; i < 10; i++) {
      const x = 10 + r() * 220, y = 10 + r() * 160;
      sprigs += `<path d="M${f(x)},${f(y)} q${f(r() * 10 - 5)},-10 ${f(r() * 6 - 3)},-20" stroke="#8aa37f" stroke-width="1.5" fill="none"/>` +
        `<circle cx="${f(x)}" cy="${f(y - 20)}" r="2.2" fill="#b9c6a6"/><circle cx="${f(x + 4)}" cy="${f(y - 12)}" r="1.8" fill="#c9b6c9"/>`;
    }
    let petals1 = '', petals2 = '', petals3 = '';
    for (let k = 0; k < 9; k++) petals1 += `<ellipse cx="128" cy="44" rx="10" ry="25" transform="rotate(${k * 40} 128 70)" fill="${k % 2 ? '#dcd3e5' : '#cfc4dc'}"/>`;
    for (let k = 0; k < 7; k++) petals2 += `<ellipse cx="62" cy="124" rx="8" ry="17" transform="rotate(${k * 51} 62 140)" fill="${k % 2 ? '#e9a7ac' : '#e09399'}"/>`;
    for (let k = 0; k < 8; k++) petals3 += `<ellipse cx="190" cy="114" rx="6" ry="13" transform="rotate(${k * 45} 190 126)" fill="#f0c3a8"/>`;
    return `<svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <rect width="240" height="180" fill="#f7ddd0"/>
      <circle cx="40" cy="30" r="26" fill="#f2cfc0"/><circle cx="210" cy="160" r="34" fill="#f2cfc0"/>
      ${sprigs}
      <path d="M100,150 C110,120 118,100 128,70" stroke="#6d8f7b" stroke-width="3" fill="none"/>
      <path d="M110,120 C92,112 84,100 86,86 C102,92 110,104 110,120Z" fill="#5f8a7d"/>
      <path d="M118,104 C136,100 146,88 146,76 C130,80 120,92 118,104Z" fill="#a3a36a"/>
      <path d="M40,170 C50,150 56,146 62,140" stroke="#6d8f7b" stroke-width="2.5" fill="none"/>
      <path d="M30,96 C40,84 52,82 60,88 C50,98 40,100 30,96Z" fill="#7d9c8c"/>
      <path d="M170,40 C182,30 196,30 204,38 C192,48 180,48 170,40Z" fill="#a3a36a"/>
      ${petals1}<circle cx="128" cy="70" r="10" fill="#8a6a7a"/><circle cx="128" cy="70" r="5" fill="#b08a98"/>
      ${petals2}<circle cx="62" cy="140" r="7" fill="#b5525e"/>
      ${petals3}<circle cx="190" cy="126" r="5" fill="#d88a64"/>
    </svg>`;
  }

  function orchid() {
    // Phalaenopsis in a cream pot: broad leaves, two arching spikes of pale-lilac flowers
    const flower = (x, y, s, rot) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
        <ellipse cx="0" cy="-9" rx="6" ry="8" fill="#cdb6e6"/>
        <ellipse cx="-9" cy="-1" rx="5" ry="7.5" transform="rotate(-62 -9 -1)" fill="#cdb6e6"/>
        <ellipse cx="9" cy="-1" rx="5" ry="7.5" transform="rotate(62 9 -1)" fill="#cdb6e6"/>
        <ellipse cx="-7" cy="6" rx="8" ry="7" fill="#dccbef"/>
        <ellipse cx="7" cy="6" rx="8" ry="7" fill="#dccbef"/>
        <path d="M-4,4 q4,10 8,0 q-4,-3 -8,0z" fill="#9466b8"/>
        <circle cx="0" cy="1" r="2.2" fill="#f4d58a"/>
      </g>`;
    const bud = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="#bfa3dc"/>`;
    return `<svg viewBox="0 0 140 190" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" focusable="false">
      <g fill="none" stroke="#6f7f4a" stroke-width="2.2" stroke-linecap="round">
        <path d="M66,140 C62,95 60,55 78,30 C88,18 104,16 116,24"/>
        <path d="M72,140 C76,105 70,78 48,62 C38,55 26,56 18,64"/>
        <path d="M66,128 l-4,8 M30,20 v0"/>
      </g>
      <g stroke="#7a8a50" stroke-width="1.2" fill="none"><path d="M118,26 v6"/><path d="M16,66 v6"/></g>
      ${bud(119, 35, 3.2)}${bud(14, 75, 3)}
      ${flower(104, 26, 1.0, 10)}${flower(84, 36, 1.05, -8)}${flower(68, 60, 1.1, 6)}
      ${flower(30, 62, 1.0, -12)}${flower(50, 72, 1.08, 8)}
      <g>
        <path d="M68,140 C40,138 18,128 8,116 C28,114 50,120 68,134z" fill="#3f6e3a"/>
        <path d="M70,140 C98,140 122,130 132,118 C110,114 88,122 70,134z" fill="#4a7d42"/>
        <path d="M68,138 C52,126 42,112 40,100 C56,106 66,120 72,134z" fill="#558a48"/>
        <path d="M72,138 C86,128 96,116 100,104 C84,108 74,120 68,134z" fill="#3f6e3a"/>
        <path d="M14,117 C34,120 52,126 66,134" stroke="#6fa05c" stroke-width="1.2" fill="none" opacity=".7"/>
        <path d="M126,119 C108,122 88,128 72,134" stroke="#6fa05c" stroke-width="1.2" fill="none" opacity=".7"/>
      </g>
      <path d="M38,142 h64 l-6,40 q-1,7 -8,7 h-36 q-7,0 -8,-7z" fill="#f1e7d8"/>
      <rect x="34" y="136" width="72" height="10" rx="4" fill="#e6d9c5"/>
      <path d="M44,150 q26,8 52,0" stroke="#c9b7e0" stroke-width="2" fill="none"/>
      <path d="M46,152 v26" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>
    </svg>`;
  }

  function cobweb() {
    const rays = [[20, 1], [18, 8], [13, 14], [7, 18], [1, 20]];
    const ring = (k) => 'M' + rays.map(([x, y], i) => i ? `Q${f(x * k * 0.82 + rays[i - 1][0] * k * 0.06)},${f(y * k * 0.82)} ${f(x * k)},${f(y * k)}` : `${f(x * k)},${f(y * k)}`).join(' ');
    return `<svg class="cobweb" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" focusable="false"><g fill="none" stroke="#fff" stroke-width=".55" opacity=".8">` +
      rays.map(([x, y]) => `<path d="M0,0 L${x},${y}"/>`).join('') + [0.35, 0.62, 0.9].map((k) => `<path d="${ring(k)}"/>`).join('') + '</g></svg>';
  }

  // Settled dust for a w x h spine: a soft uneven layer on the top edge and scattered specks, denser near the top.
  function dust(w, h, level, seed) {
    const r = rng(seed);
    let specks = '';
    for (let i = Math.round(w * h * 0.22 * level); i > 0; i--) {
      const y = h * Math.pow(r(), 1.8);
      specks += `<circle cx="${f(r() * w)}" cy="${f(y)}" r="${f(0.05 + r() * r() * 0.16)}" opacity="${f(0.25 + r() * 0.5)}"/>`;
    }
    const top = [0.35, 0.7, 1.15][level - 1];
    let d = 'M0,0';
    const n = Math.max(4, Math.round(w / 1.2));
    for (let i = 0; i <= n; i++) d += ` L${f(w * i / n)},${f(top * (0.55 + r() * 0.9))}`;
    return `<svg viewBox="0 0 ${f(w)} ${f(h)}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" focusable="false">` +
      `<g fill="#e6dccd"><path d="${d} L${f(w)},0Z" opacity=".85"/>${specks}</g></svg>`;
  }

  window.ShelfArt = {
    cobweb,
    dust,
    ivySVG,
    floralArt,
    decor: {
      bonsai: { label: 'Cherry blossom bonsai', w: 24, h: 25.2, svg: bonsai },
      orchid: { label: 'Lilac orchid', w: 19, h: 25.5, svg: orchid },
      vase: { label: 'Flowers in a jar', w: 10, h: 18, svg: vase },
      snake: { label: 'Snake plant', w: 13, h: 24, svg: snake },
      candle: { label: 'Candle', w: 9, h: 10, svg: candle },
      mug: { label: 'Painted mug', w: 11, h: 10, svg: mug },
      pothos: { label: 'Trailing pothos', w: 15, h: 15, svg: pothos },
      pilea: { label: 'Pilea', w: 13, h: 15, svg: pilea },
      diffuser: { label: 'Reed diffuser', w: 9, h: 19, svg: diffuser }
    }
  };
})();
