/* Piles of flat books. A pile is one flat book on the shelf plus books with { on: <id of the bottom book>, lvl: 1, 2, … }.
   The bottom book's x is the left edge of the whole pile. Pure functions, tested in tests/piles.test.js. */
(function (root) {
  'use strict';
  // All books of the pile that `it` belongs to, bottom first. A book on its own gives [it].
  function pileOf(items, it) {
    const base = it.on ? items.find((b) => b.id === it.on) : it;
    return [base].concat(items.filter((b) => b.on === base.id).sort((a, b) => a.lvl - b.lvl));
  }

  // Make `order` (bottom first) one pile at this place.
  function setPile(order, shelf, x) {
    order.forEach((b, i) => {
      b.shelf = shelf; b.x = x;
      if (i) { b.on = order[0].id; b.lvl = i; b.flat = true; } else { delete b.on; delete b.lvl; }
    });
  }

  // Take one book out; the books above it drop down.
  function detach(items, it) {
    const pile = pileOf(items, it);
    if (pile.length < 2) return;
    const { shelf, x } = pile[0];
    setPile(pile.filter((b) => b !== it), shelf, x);
    setPile([it], shelf, x);
  }

  // Put `books` into the pile of `target`, on top or at position `at`.
  function stack(items, books, target, at) {
    const pile = pileOf(items, target);
    const { shelf, x } = pile[0];
    const rest = pile.filter((b) => !books.includes(b));
    rest.splice(at == null ? rest.length : at, 0, ...books);
    setPile(rest, shelf, x);
  }

  // Repair loaded data: broken references become normal books, levels become 1, 2, 3, …
  function normalize(items) {
    const byId = new Map(items.map((b) => [b.id, b]));
    const isFlat = (b) => b && b.type === 'book' && b.flat === true;
    const loose = items.filter((b) => b.on != null && !(isFlat(b) && b.on !== b.id && isFlat(byId.get(b.on)) && byId.get(b.on).on == null));
    loose.forEach((b) => { delete b.on; delete b.lvl; });
    items.filter((b) => isFlat(b) && b.on == null).forEach((b) => { const p = pileOf(items, b); if (p.length > 1) setPile(p, b.shelf, b.x); });
    return items;
  }

  const api = { pileOf, setPile, detach, stack, normalize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ShelfPiles = api;
})(typeof window !== 'undefined' ? window : globalThis);
