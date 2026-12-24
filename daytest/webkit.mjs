// The everyday stills' route on WebKit (Safari / the iPhone app's engine) and Chromium for comparison, many rounds:
// bench/daytest.html (dev server) runs window.__dayTest — workers paint, bitmaps come back (worker), the same plus the
// WebP cache encode (worker+webp), or the page paints in slices (slices). Counts crashes, hangs and errors.
// Usage: node webkit.mjs BASE OUT ROUNDS   (playwright from the app checkout)
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(process.cwd() + '/');
const { webkit, chromium, devices } = require('playwright');
const [BASE = 'http://127.0.0.1:5199/', OUT = 'out', ROUNDS = '8'] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
const rows = [], log = (s) => { console.log(s); fs.appendFileSync(`${OUT}/log.txt`, s + '\n'); };
const ENG = (process.env.ENGINES || 'webkit,chromium').split(',');
// worker1 = one worker instead of two (less CPU taken from the page while it paints)
const ROUTES = (process.env.ROUTES || 'none,worker,worker+webp,slices').split(',');
for (const [name, type, dev] of [['webkit', webkit, devices['iPhone 13']], ['chromium', chromium, devices['Pixel 7']]].filter((x) => ENG.includes(x[0]))) {
  const b = await type.launch();
  for (const how of ROUTES) {
    for (let r = 0; r < +ROUNDS; r++) {
      const ctx = await b.newContext({ ...dev }); const p = await ctx.newPage();
      const ev = { crash: false, errors: [] };
      p.on('crash', () => { ev.crash = true; });
      p.on('pageerror', (e) => ev.errors.push(e.message.slice(0, 200)));
      p.on('console', (m) => { if (m.type() === 'error') ev.errors.push(m.text().slice(0, 200)); });
      let res = null, fail = '';
      try {
        await p.goto(`${BASE}bench/daytest.html?auto=0`, { timeout: 60000 });
        await p.waitForFunction(() => typeof window.__dayTest === 'function', null, { timeout: 60000 });
        res = await Promise.race([
          p.evaluate((h) => window.__dayTest({ how: h.split('+')[0].replace(/\d/g, ''), webp: h.includes('webp'), workers: /^worker1/.test(h) ? 1 : 2 }), how),
          new Promise((_, no) => setTimeout(() => no(new Error('hang: no result in 70 s')), 70000)),
        ]);
        // the page still answers after the workers are gone
        await Promise.race([p.evaluate(() => 1), new Promise((_, no) => setTimeout(() => no(new Error('frozen after the test')), 10000))]);
      } catch (e) { fail = ev.crash ? 'CRASH' : e.message.split('\n')[0].slice(0, 160); }
      if (r === 0 && res && !fail) await p.screenshot({ path: `${OUT}/${name}-${how}.png` }).catch(() => {});
      const row = { ...(res ?? {}), route: res?.how, engine: name, how, round: r, fail, pageErrors: ev.errors };
      rows.push(row);
      log(`${name} ${how} #${r}: ${fail || `shown ${res.shownMs} ms, long ${res.longTasks.length} (${res.longTotal} ms), worst frame ${res.worstFrame}, slow ${res.slowFrames}/${res.frames}${how.includes('webp') ? `, webp ${res.webp}/${res.n} in ${res.webpMs} ms ${res.webpKb} KB` : ''}`}${res?.errors?.length ? ' errors: ' + res.errors.join('; ') : ''}${ev.errors.length ? ' page: ' + ev.errors.slice(0, 3).join('; ') : ''}`);
      await ctx.close().catch(() => {});
    }
  }
  await b.close();
}
fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(rows, null, 1));
// summary per engine and route
const sum = ['| engine | route | rounds | crashes / hangs | shown (median) | worst frame (max) | frames > 20 ms | webp |', '|---|---|---|---|---|---|---|---|'];
for (const e of ENG) for (const h of ROUTES) {
  const g = rows.filter((x) => x.engine === e && x.how === h), ok = g.filter((x) => !x.fail);
  const med = (a) => (a.length ? a.sort((x, y) => x - y)[a.length >> 1] : '-');
  sum.push(`| ${e} | ${h} | ${g.length} | ${g.length - ok.length}${g.filter((x) => x.fail).map((x) => ' ' + x.fail).slice(0, 2).join(';')} | ${med(ok.map((x) => x.shownMs))} ms | ${ok.length ? Math.max(...ok.map((x) => x.worstFrame)) : '-'} ms | ${ok.length ? Math.round(100 * ok.reduce((a, x) => a + x.slowFrames, 0) / Math.max(1, ok.reduce((a, x) => a + x.frames, 0))) + ' %' : '-'} | ${h.includes('webp') ? ok.map((x) => `${x.webp}/${x.n}`).join(' ') : ''} |`);
}
fs.writeFileSync(`${OUT}/summary.md`, sum.join('\n') + '\n');
log(sum.join('\n'));
