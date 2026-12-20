// Wartet auf KaTeX (defer-Skripte), dann startet die App.
function ready() {
  return new Promise((res) => {
    const ok = () => window.katex && window.renderMathInElement;
    if (ok()) return res();
    const id = setInterval(() => { if (ok()) { clearInterval(id); res(); } }, 20);
    window.addEventListener('load', () => setTimeout(() => { clearInterval(id); res(); }, 0));
  });
}
ready().then(() => import('./app.js')).catch((e) => {
  document.getElementById('main').innerHTML = `<p>Fehler beim Laden: ${String(e.message || e)}</p>`;
  throw e;
});
