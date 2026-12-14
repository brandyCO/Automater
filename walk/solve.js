// one step of the lesson: returns a short label of what it did (or '' when nothing to do)
window.__walk = function (wrong) {
  const r = globalThis.__courseRun; if (!r) return 'norun';
  if (r.end && !r.endDone) return 'none';
  if (r.end) { r.endGo(!!r.end.chest); return 'end' + r.endPage; }
  if (r.out) return 'out';
  if (r.sheet) { r.next(); return 'next'; }
  const c = r.card; if (!c) return 'none';
  switch (c.k) {
    case 'read':
      if (c.count && r.count < c.count) { r.countTap(); return 'count'; }
      if (c.speak) { r.noSpeak ? r.continueRead() : 0; return 'speak'; }
      r.continueRead(); return 'read:' + c.key;
    case 'choice': {
      if (r.pick < 0) { let k = c.right; if (wrong === undefined && window.__wrongNext && !c.hook && !c.reflect && c.use === undefined) { wrong = true; window.__wrongNext = 0; } if (wrong) k = (c.right + 1) % c.opts.length; if (c.use !== undefined || c.reflect) k = 0; r.choose(k); return 'pick'; }
      r.check(); return 'check:' + c.key;
    }
    case 'order': {
      const all = [...c.pieces, ...(c.extra || [])];
      if (r.chosen.length < c.pieces.length) {
        const want = c.pieces[r.chosen.length];
        const k = all.findIndex((t, i) => t === want && !r.chosen.includes(i));
        r.tapPiece(k); return 'piece';
      }
      r.check(); return 'check:' + c.key;
    }
    case 'match': {
      const k = c.pairs.findIndex((_, i) => !r.matched.has(i));
      if (r.left !== k) { r.tapMatch('l', k); return 'l'; }
      r.tapMatch('r', k); return 'r';
    }
    case 'sort': r.sortPick(c.items[r.sortAt].mine); return 'sort';
    case 'type':
      if (!r.typed) { r.typeText(c.answers[0]); return 'type'; }
      r.check(); return 'check:' + c.key;
    case 'trace': r.setTrace(0.9); r.check(); return 'trace';
  }
  return '?' + c.k;
};
