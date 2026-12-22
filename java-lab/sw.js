/* Offline use: app files come from the network first, the 7 MB compiler from the cache first. Raise ENGINE when an engine file changes. */
const APP = 'java-lab-app', ENGINE = 'java-lab-engine-1';
const BIG = ['engine/compiler.wasm', 'engine/compile-classlib-teavm.bin', 'engine/runtime-classlib-teavm.bin'];
const FILES = ['./', 'app.css', 'icon.svg', 'data/info1.json', 'data/info2.json', 'engine/worker.js', 'engine/local.js', 'engine/instrument.js', 'engine/teavm-runtime.js', 'engine/RT.java', 'engine/Scanner.java', 'engine/Harness.java',
  ...['app', 'highlight', 'editor', 'motion', 'viz-core', 'viz-info1', 'viz-info2', 'store', 'engine', 'online', 'source', 'harness', 'bans', 'javac-help', 'score'].map((f) => `js/${f}.js`)];
const url = (f) => new URL(f, registration.scope).href, big = new Set(BIG.map(url));
addEventListener('install', (e) => { e.waitUntil((async () => { await (await caches.open(APP)).addAll(FILES.map((f) => new Request(url(f), { cache: 'no-cache' }))); await (await caches.open(ENGINE)).addAll(BIG.map(url)); await skipWaiting(); })()); });
addEventListener('activate', (e) => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('java-lab-') && k !== APP && k !== ENGINE) await caches.delete(k); await clients.claim(); })()); });
addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(registration.scope)) return;
  if (big.has(r.url)) { e.respondWith((async () => { const c = await caches.open(ENGINE), hit = await c.match(r.url); if (hit) return hit; const x = await fetch(r); if (x.ok) c.put(r.url, x.clone()); return x; })()); return; }
  e.respondWith((async () => { const c = await caches.open(APP); try { const x = await fetch(r, r.mode === 'navigate' ? undefined : { cache: 'no-cache' }); if (x.ok) c.put(r.url, x.clone()); return x; } catch (err) { const hit = await c.match(r.url, { ignoreSearch: true }) || (r.mode === 'navigate' && await c.match(url('./'))); if (hit) return hit; throw err; } })());
});
