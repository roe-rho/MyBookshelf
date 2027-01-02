/* What time does to the shelf: dust on untouched books, vines growing while nobody visits.
   Pure functions, no DOM and no clock of their own, so they can be tested (tests/aging.test.js). */
(function (root) {
  'use strict';
  const DAY = 86400000;
  const AWAY_DAYS = 3;        // nothing happens until something was left alone for MORE than this
  const MAX_GROWN = 45;       // vines stop growing here (days)
  const VISIT_MS = DAY / 2;   // a visit is noted at most twice a day

  const daysSince = (then, now) => Math.max(0, (now - then) / DAY);

  // 0 clean, 1 light (over 3 days), 2 dusty (7 or more), 3 thick with a cobweb (14 or more)
  function dustLevel(touched, now) {
    const d = daysSince(touched, now);
    if (d <= AWAY_DAYS) return 0;
    return d < 7 ? 1 : d < 14 ? 2 : 3;
  }

  // ivy = { grown: days of growth not trimmed yet, since: time of the last visit }
  function grownDays(ivy, now) {
    const away = daysSince(ivy.since, now);
    const total = ivy.grown + (away > AWAY_DAYS ? away : 0);
    return Math.min(MAX_GROWN, Math.round(total * 100) / 100);
  }

  // The state after a visit. Returns the same object when there is nothing worth saving.
  function visit(ivy, now) {
    const grown = grownDays(ivy, now);
    if (grown === ivy.grown && now - ivy.since < VISIT_MS) return ivy;
    return { grown, since: now };
  }

  function readIvy(raw, fallbackSince) {
    const ok = raw && typeof raw === 'object' &&
      Number.isFinite(raw.grown) && raw.grown >= 0 && raw.grown <= MAX_GROWN &&
      Number.isFinite(raw.since) && raw.since >= 0;
    return ok ? { grown: raw.grown, since: raw.since } : { grown: 0, since: fallbackSince };
  }

  // Combine what two devices know: the latest touch of each book and the latest vine state win.
  // Updates both sides; returns true if `mine` knew something `theirs` did not (so it must be uploaded).
  function mergeAging(mine, theirs) {
    let news = false;
    const other = new Map(theirs.items.map((it) => [it.id, it]));
    mine.items.forEach((a) => {
      const b = other.get(a.id);
      if (!b || a.type !== 'book' || b.type !== 'book') return;
      if (a.touched > b.touched) news = true;
      a.touched = b.touched = Math.max(a.touched, b.touched);
    });
    if (mine.ivy.since > theirs.ivy.since) { news = true; theirs.ivy = mine.ivy; } else mine.ivy = theirs.ivy;
    return news;
  }

  const api = { DAY, AWAY_DAYS, MAX_GROWN, daysSince, dustLevel, grownDays, visit, readIvy, mergeAging };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ShelfAging = api;
})(typeof window !== 'undefined' ? window : globalThis);
