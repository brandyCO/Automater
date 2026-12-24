// The everyday stills' route inside the app's own WebView on an Android emulator: the test script (bench/daytest.ts, built
// as one file) is put into the running app over DevTools and run there — workers paint and hand back bitmaps (worker),
// the same plus the WebP cache encode (worker+webp), or the page paints in slices (slices) — at WebView CPU rates 1, 6
// and 12; also right as the app starts (the moment a worker canvas once took the WebView down at sign-in, 1-2 Dec).
// Each run checks the app's process, the page and the DevTools link afterwards. Usage: node android.mjs OUT BUNDLE
import { execSync } from 'node:child_process';
import fs from 'node:fs';
const [OUT = 'out', BUNDLE = 'daytest.js'] = process.argv.slice(2);
const PKG = 'com.brandyco.ayahstudio';
const CODE = fs.readFileSync(BUNDLE, 'utf8');
fs.mkdirSync(OUT, { recursive: true });
const sh = (c, t = 90000) => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20, timeout: t }).trim();
const shq = (c, t) => { try { return sh(c, t); } catch { return ''; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T0 = Date.now();
const log = (s) => { const l = `[${((Date.now() - T0) / 1000).toFixed(0).padStart(4)}s] ${s}`; console.log(l); fs.appendFileSync(`${OUT}/log.txt`, l + '\n'); };
setTimeout(() => { log('!! watchdog: 45 min'); process.exit(5); }, 45 * 60000).unref();
let ws = null, id = 0, gone = '';
const waiting = new Map();
async function attach() {
  ws = null; gone = '';
  for (let i = 0; i < 160 && !ws; i++) {
    const pid = shq(`adb shell pidof ${PKG}`);
    if (pid) {
      shq('adb forward --remove tcp:9222');
      shq(`adb forward tcp:9222 localabstract:webview_devtools_remote_${pid.split(' ')[0]}`);
      try {
        const page = (await (await fetch('http://127.0.0.1:9222/json')).json()).find((p) => p.type === 'page' && p.webSocketDebuggerUrl);
        if (page) { const w = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok, no) => { w.onopen = ok; w.onerror = no; setTimeout(() => no(new Error('ws open timeout')), 15000); }); ws = w; }
      } catch { /* not up yet */ }
    }
    if (!ws) await sleep(250);
  }
  if (!ws) { log('!! no DevTools socket'); return false; }
  const me = ws;
  ws.onclose = () => { if (ws === me) gone ||= 'DevTools link closed'; };
  ws.onmessage = (m) => {
    if (ws !== me) return;
    const d = JSON.parse(m.data);
    if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); return; }
    if (d.method === 'Inspector.targetCrashed') gone = 'renderer crashed';
    else if (d.method === 'Inspector.detached') gone ||= `detached: ${d.params?.reason}`;
    else if (d.method === 'Runtime.exceptionThrown') fs.appendFileSync(`${OUT}/errors.txt`, `[exception] ${d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text}\n`);
  };
  await send('Inspector.enable'); await send('Runtime.enable');
  return true;
}
const send = (method, params = {}, ms = 60000) => new Promise((r) => {
  if (!ws || ws.readyState !== 1) return r({ error: 'no link' });
  const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params }));
  setTimeout(() => { if (waiting.delete(i)) r({ error: 'timeout' }); }, ms);
});
const run = async (e, ms = 60000) => {
  const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }, ms);
  if (r.error) return { err: r.error };
  if (r.result?.exceptionDetails) return { err: (r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text ?? '').slice(0, 300) };
  return { v: r.result?.result?.value };
};
async function launch() {
  const old = ws; ws = null; try { old?.close(); } catch { /* gone */ }
  shq(`adb shell am force-stop ${PKG}`); await sleep(1500);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  return attach();
}
const rows = [];
async function test(label, how, rate, early = false) {
  const pid0 = shq(`adb shell pidof ${PKG}`);
  await send('Emulation.setCPUThrottlingRate', { rate });
  // put the test into the page (again after a reload), as soon as there is a body
  for (let i = 0; i < 120; i++) { const b = await run('!!document.body'); if (b.v) break; await sleep(early ? 50 : 250); }
  const inj = await run(`typeof window.__dayTest === 'function' || (${JSON.stringify(CODE)}, (0, eval)(${JSON.stringify(CODE)}), typeof window.__dayTest === 'function')`);
  const r = inj.err ? inj : await run(`window.__dayTest(${JSON.stringify({ how: how.split('+')[0], webp: how.includes('webp') })})`, 180000);
  await send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const alive = await run('document.readyState', 15000);
  const pid1 = shq(`adb shell pidof ${PKG}`);
  const fail = gone || (pid0 !== pid1 ? `app process changed (${pid0} → ${pid1 || 'none'})` : '') || r.err || (alive.err ? `page not answering after: ${alive.err}` : '');
  const res = r.v ?? {};
  rows.push({ label, how, rate, fail, ...res, route: res.how });
  log(`${label} ${how} ${rate}x: ${fail || `shown ${res.shownMs} ms, long ${res.longTasks.length} (${res.longTotal} ms, max ${Math.max(0, ...res.longTasks)}), worst frame ${res.worstFrame}, slow ${res.slowFrames}/${res.frames}, dpr ${res.dpr}${how.includes('webp') ? `, webp ${res.webp}/${res.n} in ${res.webpMs} ms` : ''}`}${res.errors?.length ? ' errors: ' + res.errors.join('; ') : ''}`);
  if (fail) {
    const n = rows.length;
    shq(`adb exec-out screencap -p > ${OUT}/fail-${n}.png`);
    fs.writeFileSync(`${OUT}/fail-${n}.txt`, [`${label} ${how} ${rate}x: ${fail}`, `pid before ${pid0} after ${pid1}`,
      '--- top activity', shq('adb shell dumpsys activity activities | grep -E "mResumedActivity|topResumedActivity" | head -3'),
      '--- exit-info', shq(`adb shell dumpsys activity exit-info ${PKG} | head -80`),
      '--- crash buffer', shq('adb logcat -d -b crash -v time | tail -120'),
      '--- tombstones', shq('adb shell ls -l /data/tombstones 2>&1 | tail -5')].join('\n'));
    await launch(); await sleep(8000);
  }
}
if (!(await launch())) process.exit(3);
await sleep(2000);
// 1) right as the app starts, three times
for (let k = 0; k < 3; k++) { if (k) await launch(); await test(`start#${k}`, 'worker', 1, true); }
// 2) on a settled app: every route at 1x, 6x, 12x, twice
await launch(); await sleep(10000);
for (const rate of [1, 6, 12]) for (const how of ['none', 'worker', 'worker+webp', 'slices']) for (let k = 0; k < 2; k++) await test(`settled#${k}`, how, rate);
// 3) run 1's one failure was here (worker, settled, 1x, 10 s after a fresh start): again, each time after a fresh start
for (let k = 0; k < 6; k++) { await launch(); await sleep(10000); await test(`fresh#${k}`, k % 2 ? 'none' : 'worker', 1); }
fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(rows, null, 1));
const sum = ['| when | route | CPU | runs | failures | shown (median) | worst frame (max) | long tasks (max) |', '|---|---|---|---|---|---|---|---|'];
const med = (a) => (a.length ? a.sort((x, y) => x - y)[a.length >> 1] : '-');
for (const g of Object.values(Object.groupBy(rows, (x) => `${x.label.split('#')[0]}|${x.how}|${x.rate}`))) {
  const ok = g.filter((x) => !x.fail);
  sum.push(`| ${g[0].label.split('#')[0]} | ${g[0].how} | ${g[0].rate}x | ${g.length} | ${g.length - ok.length}${g.filter((x) => x.fail).map((x) => ' ' + x.fail).slice(0, 1).join('')} | ${med(ok.map((x) => x.shownMs))} ms | ${ok.length ? Math.max(...ok.map((x) => x.worstFrame)) : '-'} ms | ${ok.length ? Math.max(0, ...ok.flatMap((x) => x.longTasks)) : '-'} ms |`);
}
fs.writeFileSync(`${OUT}/summary.md`, sum.join('\n') + '\n');
log(sum.join('\n'));
fs.writeFileSync(`${OUT}/exit-info.txt`, shq(`adb shell dumpsys activity exit-info ${PKG} | head -200`));
try { ws?.close(); } catch { /* done */ }
process.exit(0);
