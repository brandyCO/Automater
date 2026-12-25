// QA gate: drives a test copy of the app (qa-gate/patch.sh) on the emulator the way the owner uses his phone, with the
// WebView's CPU slowed (QA_RATE, default 6x) and "show taps" on, so every recording shows the finger. Each step is
// recorded on its own (clips/NAME.mp4) and grabbed as a picture (shots/NAME.png); qa-gate/analyze.py then measures
// tap -> first change -> settled, and flags blank / black frames. Usage: node qa-gate/qa.mjs OUTDIR
import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';

const OUT = process.argv[2] ?? 'out';
const RATE = Number(process.env.QA_RATE || 6);
// The run ends by itself before anyone has to cancel it (a cancelled run 25 lost every result in its Measure step).
const T_START = Date.now(), BUDGET = Number(process.env.QA_MINUTES || 40) * 60000;
let overLogged = false;
setTimeout(() => { try { fs.appendFileSync(`${OUT}/log.txt`, '!! watchdog: the driver ran 15 min past its budget and was stopped\n'); } catch { /* none */ } process.exit(5); }, Number(process.env.QA_MINUTES || 40) * 60000 + 15 * 60000).unref();
const over = () => { if (Date.now() - T_START < BUDGET) return false; if (!overLogged) { overLogged = true; console.log('!! time budget reached: the remaining steps are skipped'); } return true; };
const ONLY = (process.env.QA_ONLY || '').split(',').filter(Boolean);
const PKG = 'com.brandyco.ayahstudio';
for (const d of ['clips', 'shots', 'ocr']) fs.mkdirSync(`${OUT}/${d}`, { recursive: true });
const sh = (c, t = 90000) => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20, timeout: t }).trim();
const shq = (c, t) => { try { return sh(c, t); } catch { return ''; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let logged = 0;
const log = (s) => { if ((logged += String(s).length) > 20e6) return; fs.appendFileSync(`${OUT}/log.txt`, `[${Math.floor((Date.now() - T_START) / 60000)}:${String(Math.floor((Date.now() - T_START) / 1000) % 60).padStart(2, '0')}] ${s}\n`); try { console.log(s); } catch { /* stdout gone */ } };
process.stdout.on('error', () => {}); process.stderr.on('error', () => {});
const steps = [];
let phase = '', cur = '';
const save = () => fs.writeFileSync(`${OUT}/steps.json`, JSON.stringify(steps, null, 1));
const alive = () => !!shq(`adb shell pidof ${PKG}`);
process.on('uncaughtException', (e) => { if (e?.code === 'EPIPE') process.exit(0); log(`!! uncaught: ${e?.stack ?? e}`); });
process.on('unhandledRejection', (e) => { log(`!! unhandled: ${e?.stack ?? e}`); });

// —— the WebView over DevTools ——
let ws = null, id = 0, rate = RATE;
const waiting = new Map();
async function attach(r = rate) {
  ws = null;
  for (let i = 0; i < 120 && !ws; i++) {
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
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); return; }
    let line = '';
    if (d.method === 'Runtime.exceptionThrown') { const e = d.params.exceptionDetails; line = `[exception] ${e.exception?.description ?? e.text}`; }
    else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') line = `[error] ${d.params.args.map((x) => x.value ?? x.description ?? x.type).join(' ')}`;
    if (line && !/Failed to load resource|net::ERR|status of 40|favicon/.test(line)) fs.appendFileSync(`${OUT}/errors.txt`, `${phase}/${cur}: ${line.slice(0, 600)}\n`);
  };
  await send('Runtime.enable');
  await send('Emulation.setCPUThrottlingRate', { rate: r });
  rate = r;
  return true;
}
const send = (method, params = {}) => new Promise((r) => { if (!ws || ws.readyState !== 1) return r({}); const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => { if (waiting.delete(i)) r({}); }, 20000); });
const run = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
const HOOK = `(() => { const C = window.Capacitor; if (!C || C.__qa) return; C.__qa = 1; window.__calls = []; const np = C.nativePromise.bind(C);
  C.nativePromise = (p, m, o) => { window.__calls.push([p, m, performance.now()]); return np(p, m, o); }; })()`;

// —— the phone ——
async function start(r = rate, wait = 0) {
  if (over()) return;
  shq(`adb shell am force-stop ${PKG}`);
  await sleep(1500);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await attach(r);
  if (wait) await sleep(wait);
  unblock();
  await run(HOOK);
}
const shot = (name) => { const f = `${OUT}/shots/${name}.png`; try { fs.writeFileSync(f, execSync('adb exec-out screencap -p', { maxBuffer: 64 << 20, timeout: 30000 })); } catch { /* none */ } return f; };
function recStart(name) {
  const file = `/sdcard/qa-${name}.mp4`;
  const p = spawn('adb', ['shell', 'screenrecord', '--size', '576x1280', '--bit-rate', '4000000', '--time-limit', '90', file]);
  return { p, file, name };
}
async function recStop(r) {
  await sleep(300);
  shq('adb shell pkill -INT screenrecord');
  await new Promise((ok) => { const t = setTimeout(ok, 5000); r.p.on('exit', () => { clearTimeout(t); ok(); }); });
  await sleep(700);
  shq(`adb pull ${r.file} ${OUT}/clips/${r.name}.mp4`);
  shq(`adb shell rm ${r.file}`);
}
async function checkAlive(name) {
  if (alive()) return true;
  if (!/device/.test(shq('adb get-state', 8000))) {
    log(`!! EMULATOR DOWN during ${phase}/${name}`);
    fs.appendFileSync(`${OUT}/crashes.txt`, `EMULATOR DOWN during ${phase}/${name} at ${new Date().toISOString()}\n`);
    save(); process.exit(4);
  }
  log(`!! ${name}: the app is not running (crash?)`);
  fs.appendFileSync(`${OUT}/crashes.txt`, `${phase}/${name}\n${shq('adb logcat -d -s AndroidRuntime:E DEBUG:F | tail -60')}\n\n`);
  await start(rate, 15000);
  return false;
}
async function waitUi(t0, ms = 6000) {
  for (let i = 0; i < ms / 100; i++) { await sleep(100); if (await run('globalThis.__uiAt || 0')) return Date.now() - t0; }
  return 0;
}
async function firstShow(t0Perf, ms = 8000) { // the first kit screen / moment handed to the phone after t0 (page clock)
  for (let i = 0; i < ms / 100; i++) {
    await sleep(100);
    const hit = await run(`(window.__calls || []).find((c) => c[2] >= ${t0Perf} && ((c[0] === 'NativeUi' && c[1] === 'show') || (c[0] === 'Moment' && c[1] === 'play')))`);
    if (hit) return Math.round(hit[2] - t0Perf);
  }
  return 0;
}
/** The slow emulator's "X isn't responding" dialog (it covered every screen of run 2): our app -> Wait, others -> Close app. */
function unblock() {
  for (let k = 0; k < 3; k++) {
    const f = shq('adb shell dumpsys window | grep mCurrentFocus');
    if (!/Not Responding|isn.t responding/i.test(f)) return;
    const xml = shq('adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml');
    const ours = /ayahstudio|Ayamo/i.test(f + xml);
    const m = new RegExp(`text="${ours ? 'Wait' : 'Close app'}"[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"`).exec(xml);
    fs.appendFileSync(`${OUT}/anr.txt`, `${phase}/${cur}: ${f.trim()}\n`);
    if (m) shq(`adb shell input tap ${(+m[1] + +m[3]) >> 1} ${(+m[2] + +m[4]) >> 1}`); else shq('adb shell input keyevent KEYCODE_ENTER');
  }
}
/** One recorded step: `act` does it (a tap, an address, a hook), then the screen is left to settle. */
async function step(name, kind, act, o = {}) {
  if (ONLY.length && !ONLY.includes(phase)) return;
  if (over()) return;
  cur = name;
  unblock();
  const r = recStart(name);
  await sleep(1600);
  // Moments: frames the app drew while it played (dumpsys gfxinfo), for the fps budget (12 Dec).
  const gfx = o.gfx || (/moment|chest|harvest|medal|streak|^pu-|powerup/i.test(name) && !/close|continue|clear|open|goals|back|reopen|before/i.test(name)) || (phase === 'lesson' && /green-button|-check$/.test(name));
  if (gfx) shq(`adb shell dumpsys gfxinfo ${PKG} reset`);
  const tg = Date.now();
  // A tab's own preparation (the page tap that brings the bars up, and its wait) happens before the clock starts.
  if (act.pre) { try { await act.pre(); } catch { /* none */ } }
  await run('globalThis.__uiAt = 0');
  const p0 = await run('performance.now()');
  const t0 = Date.now();
  let info = {};
  try { info = (await act()) ?? {}; } catch (e) { log(`!! ${name}: ${e}`); }
  // The adb input command's own start-up is not the app's time: count from when the command came back (the tap is
  // in by then), less ~80 ms for the trip back (courses/native thread 12 Dec).
  const p1 = await run('performance.now()'), from = p0 != null && p1 != null ? Math.max(p0, p1 - 80) : p0;
  const ui = await waitUi(t0, o.uiWait ?? 3000);
  const show = p0 != null ? await run(`(() => { const h = (window.__calls || []).find((c) => c[2] >= ${p0} && ((c[0] === 'NativeUi' && c[1] === 'show') || (c[0] === 'Moment' && c[1] === 'play'))); return h ? Math.max(1, Math.round(h[2] - ${from})) : 0; })()`) : 0;
  // A main tab tap must land on that tab (12 Dec, run 140: the native bar went away and tab taps hit Goals' rival card).
  if (act.tab && act.tab !== 'read') { await sleep(600); const lh = (await run('location.hash')) ?? ''; if (!new RegExp(`^#/${act.tab}`).test(lh)) { log(`!! ${name}: the ${act.tab} tap landed on ${lh || '(no page)'}: tab bar probe`); await barProbe(name); } }
  await sleep(o.wait ?? 2500);
  if (o.during) await o.during();
  let fx = {};
  if (gfx) {
    const g = shq(`adb shell dumpsys gfxinfo ${PKG}`), num = (re) => Number((re.exec(g) || [])[1] ?? NaN);
    const fr = num(/Total frames rendered: (\d+)/), sec = (Date.now() - tg) / 1000;
    if (fr > 0) fx = { frames: fr, fps: Math.round((fr / sec) * 10) / 10, jankPct: num(/Janky frames: \d+ \(([\d.]+)%\)/), p50: num(/50th percentile: (\d+)ms/), p90: num(/90th percentile: (\d+)ms/), p99: num(/99th percentile: (\d+)ms/), over50: [...(/HISTOGRAM:([^\n]*)/.exec(g) || ['', ''])[1].matchAll(/(\d+)ms=(\d+)/g)].reduce((t, h) => t + (+h[1] >= 50 ? +h[2] : 0), 0) };
  }
  await recStop(r);
  if (o.shot !== false) shot(name);
  const ok = await checkAlive(name);
  steps.push({ name, phase, kind, rate, ...info, uiMs: ui, showMs: show, alive: ok, ...fx });
  save();
  log(`${phase} ${name}: ui ${ui || '-'} ms, show ${show || '-'} ms${fx.fps ? `, ${fx.fps} fps (${fx.frames} frames, jank ${fx.jankPct}%, p90 ${fx.p90} p99 ${fx.p99} ms, ${fx.over50} over 50 ms)` : ''}${ok ? '' : ' CRASH'}`);
}
// Native screen failures said on the console by patch.sh (base.ts report / screenNative failed), from errors.txt.
const screenFails = () => { try { return fs.readFileSync(`${OUT}/errors.txt`, 'utf8').split('\n').filter((l) => l.includes('[qa] native screen failed')); } catch { return []; } };
const tab = (t) => {
  const f = async () => tap(...TAB[t])();
  f.tab = t;
  f.pre = async () => {
    let h = await run('location.hash');
    // Full pages have no tab bar (8 Dec): leave one first, or the tap lands on the page (run 136 sat on a hadith).
    // Lesson pages and Me's sub-pages have no tab bar either (runs 164/165: taps landed on #/learn/c/.../1 and #/me/wardrobe).
    if (h && (!/^#\/(goals|learn|ranks|me|s\/|read)|^#\/?$/.test(h) || /^#\/learn\/c\/[^/]+\/[^/]+\/\d|^#\/me\/./.test(h))) { log(`(on ${h} before the ${t} tab: back to the tabs first)`); shq('adb shell input keyevent KEYCODE_BACK'); await sleep(1500); h = await run('location.hash'); if (h && (!/^#\/(goals|learn|ranks|me|s\/|read)|^#\/?$/.test(h) || /^#\/learn\/c\/[^/]+\/[^/]+\/\d|^#\/me\/./.test(h))) { await run(`location.hash = '#/goals'`); await sleep(2000); h = '#/goals'; } }
    if (/^#\/s\/|^#\/?$|^#\/read|^$/.test(h ?? '') && !barsUp()) { log(`(reader bars hidden before the ${t} tab: page tap to show them)`); shq('adb shell input tap 540 1250'); await sleep(1800); for (let i = 0; i < 5 && !barsUp(); i++) await sleep(1000); }
  };
  return f;
};
// The native thread's probe when the bar is missing (12 Dec): activity top + the page's own state at the bar's place.
let probes = 0;
// Which nav.tabbar the shell bar can follow (frame thread 14 Dec: the bar went missing on Goals in light, run 232).
const BARS = `JSON.stringify({ hash: location.hash, body: String(document.body && document.body.className), bars: [...document.querySelectorAll('nav.tabbar')].map((b) => { const sc = b.closest('.screen'); return { cls: String(b.className), screen: sc ? String(sc.className) : null, rects: b.getClientRects().length }; }) })`;
// The phone bar's own view of itself (frame thread 14 Dec: drawn in the wrong place?).
const BARCHECK = `(async () => { let bc = null; try { bc = await window.Capacitor.Plugins.Stage.barCheck({}); } catch (e) { bc = 'error ' + String(e && e.message || e); } return JSON.stringify({ barCheck: bc, innerHeight, dpr: devicePixelRatio }); })()`;
// Light start (frame thread 14 Dec): is the page's colour scheme forced (style sheets rewritten with (min|max)-width: 0px rules)?
const SCHEME = `(() => { let forced = null; try { forced = [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((r) => r.media && /(min|max)-width: 0px/.test(r.media.mediaText)); } catch { return false; } }); } catch { /* */ } return JSON.stringify({ forced, mqDark: matchMedia('(prefers-color-scheme: dark)').matches, mqLight: matchMedia('(prefers-color-scheme: light)').matches, html: String(document.documentElement.className).slice(0, 120), body: String((document.body && document.body.className) || '').slice(0, 160), sheets: document.styleSheets.length, hash: location.hash, ready: document.readyState }); })()`;
async function schemeProbe(label) {
  const t = Date.now(); const v = await run(SCHEME); const line = `${label}: ${v ?? 'no answer in 20 s'} (answered in ${Date.now() - t} ms)`;
  log(`scheme ${line}`); fs.appendFileSync(`${OUT}/scheme.txt`, line + '\n'); return v;
}
async function barProbe(name) {
  if (probes >= 6) return; probes++;
  const top = shq('adb shell dumpsys activity top | head -c 300000');
  const pg = await run(`(() => { const d = document, nav = d.querySelector('nav.tabbar'); const pts = [42, 111, 180, 249, 318].map((x) => { const e = d.elementFromPoint(x, 702); return e ? e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/).slice(0, 3).join('.') : '') : null; }); return JSON.stringify({ hash: location.hash, html: d.documentElement.className, dialogs: [...d.querySelectorAll('dialog[open]')].map((x) => String(x.id || x.className || 'dialog').slice(0, 60)), nav: nav ? nav.className : null, at702: pts, w: innerWidth, h: innerHeight, cel: d.querySelectorAll('.cel').length, body: d.body ? String(d.body.className) : null, bars: [...d.querySelectorAll('nav.tabbar')].map((b) => { const sc = b.closest('.screen'); return { cls: String(b.className), screen: sc ? String(sc.className) : null, rects: b.getClientRects().length }; }) }); })()`);
  const nb = shq('adb logcat -d -v time | grep -F "[nbar]" | tail -8') + `\nBARCHECK ${await run(BARCHECK)}`;
  shot(`probe-${name}`);
  fs.appendFileSync(`${OUT}/bar-probe.txt`, `===== ${name} [at ${Math.round((Date.now() - T_START) / 1000)} s]\nPAGE ${pg}\nNBAR (last 8)\n${nb}\nACTIVITY TOP\n${top}\n\n`);
  steps.push({ name: `${name}-landed`, phase, kind: 'check', ok: false, note: `tab tap landed elsewhere; page ${String(pg).slice(0, 200)} (bar-probe.txt, shots/probe-${name}.jpg)` }); save();
}
const greenBtn = (name, ymin, ymax, mode = 'green') => { const f = shot(name); const v = shq(`python3 ${new URL('.', import.meta.url).pathname}greenbtn.py ${f} ${ymin ?? 1440} ${ymax ?? 2340} ${mode}`).trim().split(' ').map(Number); return v.length === 2 && v[1] ? v : null; };
const barsUp = () => { const f = shot('_bars'); const v = shq(`python3 -c "import numpy as n;from PIL import Image as I;a=n.asarray(I.open('${f}').convert('L'),dtype=n.float32);y=${Math.round(TAB.read?.[1] ?? 2234)};print(round(float(a[y-60:y+60,40:-40].std()),1))"`); return Number(v) > 15; };
const tap = (x, y) => () => { shq(`adb shell input tap ${Math.round(x)} ${Math.round(y)}`); return { x: Math.round(x), y: Math.round(y) }; };
const route = (h) => () => { void run(`location.hash = '${h}'`); return { route: h }; };
const hook = (n) => () => { void run(`globalThis.__check && globalThis.__check.run(${JSON.stringify(n)})`); return { hook: n }; };
const key = (k) => () => { shq(`adb shell input keyevent ${k}`); return { key: k }; };
const swipe = (x1, y1, x2, y2, ms = 600) => shq(`adb shell input swipe ${x1} ${y1} ${x2} ${y2} ${ms}`);

// —— reading the screen: tesseract on the picture and on its negative ——
function ocr(name, have) {
  if (over()) return [];
  if (!have) unblock();
  const f = have || shot(`ocr-${name}`), neg = `${OUT}/ocr/${name}-neg.png`;
  shq(`ffmpeg -loglevel error -y -i ${f} -vf format=gray,negate ${neg}`);
  const words = [];
  for (const img of [f, neg]) {
    const tsv = shq(`tesseract ${img} - --psm 11 ${globalThis.OCR_LANG ? '-l ' + globalThis.OCR_LANG : ''} tsv 2>/dev/null`, 90000);
    for (const l of tsv.split('\n').slice(1)) {
      const c = l.split('\t');
      if (c.length >= 12 && c[11].trim() && +c[10] > 40) words.push({ x: +c[6], y: +c[7], w: +c[8], h: +c[9], t: c[11].trim() });
    }
  }
  fs.writeFileSync(`${OUT}/ocr/${name}.txt`, words.map((w) => `${w.t}\t${w.x + (w.w >> 1)},${w.y + (w.h >> 1)}`).join('\n'));
  fs.rmSync(neg, { force: true });
  return words;
}
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}+]/gu, '');
function find(words, want, o = {}) {
  const w = norm(want);
  const hits = words.filter((x) => norm(x.t) === w && (o.ymin == null || x.y >= o.ymin) && (o.ymax == null || x.y <= o.ymax) && (o.xmin == null || x.x >= o.xmin));
  if (!hits.length) return null;
  const h = o.last ? hits[hits.length - 1] : hits[0];
  return [h.x + h.w / 2, h.y + h.h / 2];
}
// Close app-open popups that are up (Ramadan teaser "Later", gift calendar X) so a phase starts from a clear screen.
// The first Arba'in lesson's page: its id changed with the 14 Dec lessons (a1/1 -> h1/0; a1/1 now goes back to #/learn).
let LESSON = null;
async function lessonHash() {
  if (LESSON) return LESSON;
  // fatiha (with finish/lesson): the Understand course's Al-Fatiha pilot (unit u1) instead of the Arba'in first lesson.
  for (const h of [...(ONLY.includes('fatiha') ? ['#/learn/c/understand/u1/0', '#/learn/c/understand/u1/1'] : []), '#/learn/c/arbain/h1/0', '#/learn/c/arbain/a1/1']) { await run(`location.hash = '${h}'`); await sleep(4000); if (((await run('location.hash')) ?? '') === h) { LESSON = h; break; } }
  log(`first lesson page: ${LESSON ?? '(none found, a1/1)'}`);
  return LESSON ?? '#/learn/c/arbain/a1/1';
}
async function lessonRun(p) {
  let misses = 0, lessonMissK = -9;
  // 'fin' (c7856fef): answer right all the way to the end, to see the last card move into the reward; no Report, no leaving.
  let layoutDone = false, fullDone = p === 'fin', reported = p === 'fin', rightPick = null, stayDone = false;
  for (let k = 1; k <= (p === 'long' ? 30 : p === 'fin' ? 75 : 16); k++) {
    if (p === 'fin' && !/learn\/c\/[^/]+\/[^/]+\/\d/.test((await run('location.hash')) ?? '')) { log(`fin: the lesson page left at step ${k} -> ${await run('location.hash')}`); break; }
    const words = ocr(`${p}-${k}`);
    const all = words.map((w) => w.t).join(' ');
    // 'fin': kinds the rig can't answer by taps yet (matching pairs, order...) move on through the run's own continueRead.
    if (p === 'fin' && !/Great!|Well done|Excellent!|Good guess|solution/i.test(all)) { const kd = await run(`(() => { const r = window.__qaRun, c = r && r.card; return c ? c.k : ''; })()`); if (kd && !/^(choice|read)$/.test(kd)) { log(`fin ${k}: ${kd} card moved on by the rig`); await run('window.__qaRun.continueRead()'); await sleep(2500); continue; } }
    // Marwan 7 Dec: progress bar, character and question stay put; a long hadith scrolls on its own, the options on their own.
    // The lesson's intro (goal, the character's lines) and any coachmark: their Continue (OCR misses white on green).
    if (/Goal|questions in this|This is your path|This card shows|NEW EXERCISE|new kind of exercise/i.test(all) && !find(words, 'Check', { ymin: 1500 })) {
      if (/This is your path|This card shows/i.test(all)) { shot(`${p}-${k}-coachmark`); const cb = greenBtn(`${p}-${k}-coach-btn`, 900, 2150); check(`${p}-${k}-coachmark-button-clear`, !!cb, cb ? 'the coachmark button is fully visible' : 'the coachmark button is not visible as a whole (under the player bar?)'); }
      const gb = find(words, 'CONTINUE') || find(words, 'Continue') || greenBtn(`${p}-${k}-btn`, 900);
      if (gb) { await step(`${p}-${k}-intro-continue`, 'tap', tap(...gb), { wait: 2000 }); continue; }
    }
    // The path's pinned START LESSON card (the coin's START bubble only selects the lesson).
    // OCR misses its white-on-green text: while the path is up (the coin's START bubble), tap the green card above the player.
    const sl = (/START LESSON/i.test(all) && find(words, 'LESSON', { ymin: 1500 })) || (find(words, 'START', { ymax: 1100 }) && !/Goal|questions in this|Check|CONTINUE|Continue|grouped|Topics lists/i.test(all) ? greenBtn(`${p}-${k}-start-card-btn`, 1550, 1990, 'accent') : null);
    if (sl && !/Goal|questions in this/i.test(all)) { await step(`${p}-${k}-start-card`, 'tap', tap(...sl), { wait: 3500 }); continue; }
    if (!layoutDone && !/Goal|questions in this/i.test(all) && /hadith/i.test(all) && /\?/.test(all) && words.filter((w) => w.y > 500 && w.y < 2000).length > 40) { layoutDone = true; await layoutCheck(`${p}-${k}`, words); continue; }
    const rep = find(words, 'Report', { ymin: 1200 });
    if (rep && !reported) {
      reported = true;
      await step(`${p}-${k}-report`, 'tap', tap(...rep), { wait: 3000 });
      const sw = ocr(`${p}-${k}-report-sheet`);
      const opened = !!(find(sw, 'wrong?') || find(sw, 'Send') || find(sw, 'accepted'));
      check(`${p}-${k}-report-opens`, opened, opened ? 'the report sheet opened' : 'Report tapped: no sheet on screen (see shots)');
      const reason = find(sw, 'accepted') || find(sw, 'Other');
      let sentOk = false;
      if (reason) {
        await step(`${p}-${k}-report-reason`, 'tap', tap(...reason), { wait: 1200 });
        const sb = find(ocr(`${p}-${k}-report-ready`), 'Send') || find(ocr(`${p}-${k}-report-ready2`), 'SEND') || greenBtn(`${p}-${k}-report-btn`, 1500, 2300, 'accent');
        if (sb) { await step(`${p}-${k}-report-send`, 'tap', tap(...sb), { wait: 2500 }); sentOk = !!(await run(`(window.__qaSent || []).filter((u) => /send_report/.test(u)).length`)); }
        check(`${p}-${k}-report-sent`, sentOk, sentOk ? 'Send reached send_report' : 'no send_report call after Send');
      }
      if (opened && !sentOk) await step(`${p}-${k}-report-close`, 'key', key('KEYCODE_BACK'));
      continue;
    }
    const full = find(words, 'full', { ymin: 300 });
    if (full && !fullDone) {
      fullDone = true;
      await step(`${p}-${k}-full-hadith`, 'tap', tap(...full), { wait: 2000 });
      const fw = ocr(`${p}-${k}-full-open`);
      const ar = find(fw, 'AR') || find(fw, 'ع') || find(fw, 'Arabic');
      if (ar) { await step(`${p}-${k}-full-ar`, 'tap', tap(...ar), { wait: 2000 }); const en = find(ocr(`${p}-${k}-full-ar-on`), 'EN'); if (en) await step(`${p}-${k}-full-en`, 'tap', tap(...en), { wait: 2000 }); }
      check(`${p}-${k}-full-toggle`, !!ar, ar ? 'AR switch found and tapped' : 'no AR switch found in the full hadith');
      continue;
    }
    // A right answer's sheet ("Great!" / "Well done!" / "Excellent!"): the options above it must not move (courses fix, 7 Dec).
    const good = /Great!|Well done|Excellent!|Good guess/i.test(all);
    if (good && rightPick && !stayDone) {
      stayDone = true;
      const sheetTop = Math.min(...words.filter((w) => /Great|Well|Excellent|Good/.test(w.t) && w.y > 1200).map((w) => w.y), 2000) - 60;
      const mv = moved(rightPick, words, 700, sheetTop);
      check(`${p}-answers-stay`, mv === 0, `options above the "${(all.match(/Great!|Well done!?|Excellent!|Good guess!?/i) || ['?'])[0]}" sheet moved ${mv ?? '?'} px`);
    }
    // The answer sheet's own Continue (white on green or red: OCR misses it).
    // 15 Dec (run 304): the wrong-answer sheets "Free try, no lamp lost" (red / orange Continue) and "That's fine..." too.
    const wrongSheet = /Free try|lamp lost|That's fine|Not quite|Here's how it goes|learn it together/i.test(all); // 24 Dec: the "Already know this hadith by heart?" card's answer panel (run 413 tapped its Report for 50 min)
    if ((good || wrongSheet || /Correct solution|solution:/i.test(all)) && !find(words, 'Check', { ymin: 1500 }) && !find(words, 'CHECK', { ymin: 1500 })) {
      const sb = find(words, 'CONTINUE', { ymin: 1900 }) || find(words, 'Continue', { ymin: 1900 }) || greenBtn(`${p}-${k}-sheet-btn`, 1900, 2330, 'accent') || (wrongSheet ? [540, 2198] : null);
      if (sb && (reported || !find(words, 'Report', { ymin: 1200 }))) { picked = false; rightPick = null; await step(`${p}-${k}-sheet-continue`, 'tap', tap(...sb), { wait: 2000 }); continue; }
    }
    const cont = find(words, 'Continue', { ymin: 1500 }) || find(words, 'CONTINUE', { ymin: 1500 }) || find(words, 'Got', { ymin: 1500 });
    const chk = find(words, 'Check', { ymin: 1500 }) || find(words, 'CHECK', { ymin: 1500 });
    if (cont) { picked = false; await step(`${p}-${k}-continue`, 'tap', tap(...cont)); continue; }
    // Any answer panel (24 Dec: "We'll learn it together", "Let's find out!"): its Report link sits ~260 px above the panel's
    // own Continue (white on green, OCR misses it). The green-band tap used to land on Report (runs 413/416: 50 min looping).
    const repLink = reported && !chk ? find(words, 'Report', { ymin: 1700 }) : null;
    if (repLink && !/What went wrong/i.test(all)) { picked = false; rightPick = null; await step(`${p}-${k}-panel-continue`, 'tap', tap(540, Math.min(repLink[1] + 262, 2232)), { wait: 2000 }); continue; }
    const gbtn = !chk && picked ? greenBtn(`${p}-${k}-btn`, 1500) : null;
    if (gbtn) { picked = false; await step(`${p}-${k}-green-button`, 'tap', tap(...gbtn), { wait: 2000 }); continue; }
    if (chk && picked) { picked = false; await step(`${p}-${k}-check`, 'tap', tap(...chk), { wait: 2000 }); continue; }
    // The Report sheet ("What went wrong?") opened by a stray tap (run 307 toggled "Something else" for 38 min): close it.
    if (/What went wrong/i.test(all)) {
      const cl = find(words, 'CLOSE', { ymin: 1800 }) || find(words, 'Close', { ymin: 1800 }) || [540, 2234];
      picked = false; await step(`${p}-${k}-report-close`, 'tap', tap(...cl), { wait: 1500 }); continue;
    }
    // Stuck on one card (the lesson's own index has not moved for 6 rounds) on a choice: pick the right one through the
    // lesson, then Check by a real tap, so the lesson ends the normal way (no forced skip: run 305's finish was blank).
    if (p === 'fin') {
      const atNow = await run('window.__qaRun ? window.__qaRun.at : -1');
      lessonRun.atSame = atNow === lessonRun.atWas ? (lessonRun.atSame || 0) + 1 : 0; lessonRun.atWas = atNow;
      if (lessonRun.atSame >= 6 && !picked) {
        const ch = await run(`(() => { const r = window.__qaRun; const c = r && r.cards[r.at]; if (!c || r.sheet || c.k !== 'choice') return null; r.choose(c.right); return String(c.right); })()`);
        if (ch != null) { lessonRun.atSame = 0; picked = true; log(`lesson ${k}: stuck on card ${atNow}, right option ${ch} picked through the lesson`); await sleep(1500); continue; }
      }
    }
    // A picture choice (Al-Fatiha, 15 Dec: "Which picture shows it?") has no words to OCR: tap the right tile of the 2x2 grid.
    const pic = picked ? null : await run(`(() => { const r = window.__qaRun; const c = r && r.cards[r.at]; return c && c.k === 'choice' && c.opts.some((o) => o.pic) ? JSON.stringify([c.opts.length, c.right]) : null; })()`);
    if (pic) {
      const [n, right] = JSON.parse(pic);
      picked = true; log(`lesson ${k}: picture choice, right tile ${right + 1} of ${n}`);
      await step(`${p}-${k}-picture`, 'tap', tap([284, 792][right % 2], [1162, 1648, 2000][Math.floor(right / 2)]), { wait: 1500 });
      continue;
    }
    // "Tap the word that means ..." on a mushaf page: Arabic words OCR can't place. Pick the right word through the running
    // lesson (choose), then Check by a real tap (run 306 stopped here; a forced skip in 305 left a blank finish screen).
    const pg = picked ? null : await run(`(() => { const r = window.__qaRun; const c = r && r.cards[r.at]; return c && c.k === 'choice' && (c.page || c.spot) && !r.sheet ? String(c.right) : null; })()`);
    if (pg != null) {
      picked = true; log(`lesson ${k}: word on the mushaf page picked through the lesson (choose ${pg}), Check by a real tap`);
      await run(`window.__qaRun.choose(${Number(pg)})`); await sleep(1500); shot(`${p}-${k}-page-pick`);
      continue;
    }
    // an option: the last one on screen (often a wrong answer, so the Report button shows too)
    const opt = words.filter((w) => w.y > 900 && w.y < (chk ? chk[1] - 80 : 2000) && w.t.length > 1);
    if (!opt.length) { log(`lesson ${k}: nothing to tap`); misses = lessonMissK === k - 1 ? misses + 1 : 1; lessonMissK = k; if (misses > 2) break; /* 3 in a row, not 3 in the lesson (run 304 stopped at the review) */ const gb2 = greenBtn(`${p}-${k}-any`, 1500); if (gb2) await step(`${p}-${k}-any-green`, 'tap', tap(...gb2), { wait: 2000 }); else await sleep(2500); continue; }
    if (p === 'fin' && (lessonRun.same = (lessonRun.lastK === all.slice(0, 120) ? (lessonRun.same || 0) + 1 : 0)) >= 3) { lessonRun.same = 0; log(`fin ${k}: same card 3 times, moved on by the rig`); await run('window.__qaRun.continueRead()'); await sleep(2500); continue; }
    lessonRun.lastK = all.slice(0, 120);
    let o = opt.reduce((x, y) => (y.y > x.y ? y : x));
    // After the one wrong answer (for Report), answer right: the running lesson's own right option, found by its words.
    if (reported) {
      const rl = await run(`(() => { const r = window.__qaRun; const c = r && r.cards[r.at]; return c && c.k === 'choice' ? JSON.stringify([c.opts[c.right].label, c.opts.filter((_, i) => i !== c.right).map((x) => x.label).join(' ')]) : null; })()`);
      if (rl) {
        const [lab, others] = JSON.parse(rl); const oth = new Set(others.split(/\s+/).map(norm));
        const key = lab.split(/\s+/).map(norm).filter((x) => x.length >= 4 && !oth.has(x));
        const hit = opt.filter((w) => key.includes(norm(w.t))).sort((a, b) => b.y - a.y)[0]; // the option itself, not the same word in the passage above (run 157)
        if (hit) { o = hit; rightPick = words; log(`lesson ${k}: right answer "${lab.slice(0, 40)}"`); }
      }
    }
    picked = true;
    await step(`${p}-${k}-option`, 'tap', tap(o.x + o.w / 2, o.y + o.h / 2), { wait: 1500 });
  }
  if (p === 'fin') { shot('fin-end'); ocr('fin-end'); return; }
  // Back in the middle of a lesson asks first ("Wait, don't go"); Back again keeps going; then leave for real.
  await step(`${p}-leave`, 'key', key('KEYCODE_BACK'), { wait: 2000 });
  const lw = ocr(`${p}-leave-sheet`); const lt = lw.map((w) => w.t).join(' ');
  check(`${p}-back-asks`, /wait|don.?t go|lose|quit/i.test(lt), /wait|don.?t go|lose|quit/i.test(lt) ? 'Back mid-lesson shows the quit sheet' : 'Back mid-lesson: no quit sheet (left at once?)');
  const endB = find(lw, 'End', { ymin: 1000 }) || find(lw, 'END', { ymin: 1000 }) || find(lw, 'Quit', { ymin: 1000 }) || find(lw, 'QUIT', { ymin: 1000 }) || find(lw, 'Leave', { ymin: 1000 }) || find(lw, 'LEAVE', { ymin: 1000 });
  if (endB) await step(`${p}-leave-confirm`, 'tap', tap(...endB), { wait: 2500 });
}
// The Ramadan teaser's own "Later" (exact word, under a teaser), never the pace card's "...any goal later."
const laterPop = (w) => { const x = w.find((z) => z.t === 'Later' && z.y >= 1500); return x && w.some((z) => /Ramadan|coming|season/i.test(z.t)) ? [x.x + x.w / 2, x.y + x.h / 2] : null; };
// The gift calendar popup's title "Seven days of gifts" (title case; the Goals card's is SEVEN DAYS OF GIFTS).
const calPop = (w) => { const x = w.find((z) => z.t === 'Seven' && z.y <= 900 && w.some((d) => d.t === 'days' && Math.abs(d.y - z.y) < 30)); return x ? [x.x + x.w / 2, x.y + x.h / 2] : null; };
// Closes a popup seen in words already read (calendar X, teaser Later, slow toast). True if it tapped.
async function popupIn(w, name) {
  const later = laterPop(w); const seven = calPop(w);
  const slow = find(w, 'loading...') || find(w, 'Still'); const cont = slow && (find(w, 'CONTINUE', { ymin: 1900 }) || find(w, 'Continue', { ymin: 1900 }));
  if (cont) await step(`${name}-toast`, 'tap', tap(...cont), { wait: 1500 });
  else if (later) await step(`${name}-later`, 'tap', tap(...later), { wait: 2000 });
  else if (seven) await step(`${name}-x`, 'tap', tap(964, Math.max(150, Math.round(seven[1] - 124))), { wait: 2000 });
  else return false;
  return true;
}
async function clearPopups(name) {
  for (let i = 0; i < 3; i++) {
    const w = ocr(`${name}-${i}`);
    const later = laterPop(w); const seven = calPop(w);
    const slow = find(w, 'loading...') || find(w, 'Still'); const cont = slow && (find(w, 'CONTINUE', { ymin: 1900 }) || find(w, 'Continue', { ymin: 1900 }));
    if (cont) await step(`${name}-toast-${i}`, 'tap', tap(...cont), { wait: 1500 });
    else if (later) await step(`${name}-later-${i}`, 'tap', tap(...later), { wait: 2000 });
    else if (seven) await step(`${name}-x-${i}`, 'tap', tap(964, Math.max(150, Math.round(seven[1] - 124))), { wait: 2000 });
    else return;
  }
}
async function tapText(name, wants, o = {}) {
  if (ONLY.length && !ONLY.includes(phase)) return false;
  const words = ocr(name);
  for (const want of [].concat(wants)) {
    const at = find(words, want, o);
    if (at) { await step(name, 'tap', tap(at[0], at[1]), o); steps[steps.length - 1].text = want; save(); return true; }
  }
  log(`?? ${phase} ${name}: none of ${JSON.stringify(wants)} on screen (ocr/${name}.txt)`);
  steps.push({ name, phase, kind: 'missing', want: wants }); save();
  return false;
}


let picked = false;
const inApp = () => /ayahstudio/.test(shq('adb shell dumpsys window | grep mCurrentFocus'));
async function scrollFind(name, wants, o = {}) {
  for (let i = 0; i <= (o.swipes ?? 4); i++) {
    const w = ocr(`${name}-${i}`);
    for (const want of [].concat(wants)) { const at = find(w, want, o); if (at) return at; }
    swipe(540, 1800, 540, 1000, 500); await sleep(1300);
  }
  return null;
}
async function scrollTap(name, wants, o = {}) {
  if (ONLY.length && !ONLY.includes(phase)) return false;
  const at = await scrollFind(name, wants, o);
  if (!at) { steps.push({ name, phase, kind: 'missing', want: wants }); save(); log(`?? ${phase} ${name}: none of ${JSON.stringify(wants)} after scrolling`); return false; }
  await step(name, 'tap', tap(...at), o); steps[steps.length - 1].text = String(wants); save(); return true;
}
// A note's Continue (white on teal: OCR misses it): by words, else by the colour of the button.
async function pathCoach(name) {
  const w = ocr(name);
  // Any tour coachmark on the path (run 143: a second one, "This card shows the unit you are on... Guidebook").
  // The 4 tour tips on a course path (courseModel TIPS: path, unit + Guidebook, level + Download, Topics; run 145 met the 3rd).
  const words = w.filter((z) => /glowing|coin|guidebook|grouped|download|internet|topics?|shows/i.test(z.t)).length >= 2;
  const cont = find(w, 'CONTINUE', { ymin: 900 });
  if (!words && !cont) return false;
  const at = cont || greenBtn(`${name}-btn`, 1200, 2100, 'green');
  if (!at) return false;
  await step(`${name}-continue`, 'tap', tap(...at), { wait: 1500 }); return true;
}
async function noteContinue(name) {
  if (ONLY.length && !ONLY.includes(phase)) return false;
  const w = ocr(name), at = find(w, 'CONTINUE', { ymin: 1500 }) || find(w, 'Continue', { ymin: 1500 }) || greenBtn(`${name}-btn`, 1900, 2340, 'accent');
  if (!at) { steps.push({ name, phase, kind: 'missing', want: ['Continue'] }); save(); return false; }
  await step(name, 'tap', tap(...at)); return true;
}
function check(name, ok, note) { if (ONLY.length && !ONLY.includes(phase)) return; steps.push({ name, phase, kind: 'check', ok, note }); save(); log(`${ok ? 'PASS' : 'FAIL'} ${phase} ${name}: ${note}`); }
/** Taps every quest row it can read on this screen; each must open where the quest is done (never stay on Goals). */
async function questNav(name, back) {
  if (ONLY.length && !ONLY.includes(phase)) return;
  const words = ocr(name), seen = new Set();
  for (const w of words) {
    const k = /page/i.test(w.t) ? 'pages' : /listen/i.test(w.t) ? 'listen' : /lesson/i.test(w.t) ? 'lessons' : /adhkar/i.test(w.t) ? 'adhkar' : /dhikr|tasbih/i.test(w.t) ? 'dhikr' : '';
    if (!k || seen.has(k) || w.y < 350 || w.y > 2150) continue;
    seen.add(k);
    const before = await run('location.hash');
    await step(`${name}-${k}`, 'tap', tap(w.x + w.w / 2, w.y + w.h / 2), { wait: 2500 });
    const after = await run('location.hash');
    const sheet = await run(`(window.__calls || []).slice(-6).map((c) => c[0] + '.' + c[1]).join(' ')`);
    check(`${name}-${k}-goes`, after !== before || /show/.test(sheet ?? ''), `"${w.t}" (${k}): ${before} -> ${after} [${sheet ?? ''}]`);
    await back();
  }
  if (!seen.size) check(`${name}-found`, false, 'no quest rows read on this screen');
}
/** The unit card's book (Guidebook) button: right end of the pinned card, found from the card's kicker text. */
async function guidebook(name) {
  if (ONLY.length && !ONLY.includes(phase)) return;
  const w = ocr(name).find((x) => x.y < 900 && /^(SURAH|UNIT|PART|SECTION|LEVEL)$/i.test(x.t));
  // The card's words are white on green (OCR often misses them): its book button sits at the card's right, near (855, 420).
  await step(name, 'tap', w ? tap(915, w.y + w.h / 2 + 90) : tap(855, 420), { wait: 2500 });
  const g = ocr(`${name}-open`);
  check(`${name}-opens`, !!(find(g, 'GUIDEBOOK') || find(g, 'Guidebook')), 'book button -> guidebook sheet');
  await step(`${name}-close`, 'key', key('KEYCODE_BACK'));
}
/** The course picker (the flag): a Topics row for a hadith course that opens its topics; none for Memorise. */
async function picker(name, wantTopics) {
  if (ONLY.length && !ONLY.includes(phase)) return;
  await step(name, 'route', route('#/learn/courses'), { wait: 2500 });
  const w = ocr(`${name}-read`);
  const t = find(w, 'Topics', { ymax: 1200 });
  if (!wantTopics) { check(`${name}-no-topics`, !t, t ? 'Memorise shows a Topics row' : 'no Topics row on Memorise'); }
  else if (!t) check(`${name}-topics`, false, 'no Topics row at the top of the picker');
  else { await step(`${name}-topics-tap`, 'tap', tap(...t), { wait: 2500 }); const h = await run('location.hash'); check(`${name}-topics-opens`, /topics/.test(h ?? ''), `Topics row -> ${h}`); }
  await step(`${name}-back`, 'route', route('#/learn'), { wait: 2000 });
}
/** Median vertical move of the words seen in both readings, inside a band of the screen. */
function moved(a, b, ymin, ymax) {
  const d = [];
  for (const w of a) { if (w.y < ymin || w.y > ymax || w.t.length < 4) continue; const m = b.filter((x) => x.t === w.t && Math.abs(x.x - w.x) < 30); if (m.length === 1) d.push(m[0].y - w.y); }
  d.sort((x, y) => x - y);
  return d.length ? d[d.length >> 1] : null;
}
/** Swipes inside the hadith, then inside the options; what else moved with each. */
async function layoutCheck(name, w0) {
  const q = w0.find((w) => /hadith/i.test(w.t)) ?? { y: 400 };
  const btn = find(w0, 'CHECK') || find(w0, 'Check') || [540, 2150];
  const hy = q.y + 380, oy = btn[1] - 260;
  await step(`${name}-scroll-hadith`, 'swipe', async () => { swipe(540, hy + 250, 540, hy - 100, 500); return {}; }, { wait: 1200 });
  const w1 = ocr(`${name}-after-hadith-swipe`);
  const top = moved(w0, w1, 0, q.y + 40), low = moved(w0, w1, oy - 200, btn[1] - 60), mid = moved(w0, w1, q.y + 80, hy + 300);
  check(`${name}-hadith-scrolls-alone`, top === 0 && (low === 0 || low === null) && (mid ?? 0) !== 0,
    `swipe in the hadith: question/bar moved ${top ?? '?'} px, hadith moved ${mid ?? '?'} px, options moved ${low ?? '?'} px`);
  await step(`${name}-scroll-options`, 'swipe', async () => { swipe(540, oy, 540, oy - 300, 500); return {}; }, { wait: 1200 });
  const w2 = ocr(`${name}-after-options-swipe`);
  const top2 = moved(w1, w2, 0, q.y + 40), mid2 = moved(w1, w2, q.y + 80, hy + 200);
  check(`${name}-options-scroll-alone`, top2 === 0 && (mid2 === 0 || mid2 === null),
    `swipe in the options: question/bar moved ${top2 ?? '?'} px, hadith moved ${mid2 ?? '?'} px`);
}

// ———————————————————————————— the run ————————————————————————————
const FLAGS = { onboarded: '1', guideSeen: '1', tourSeen: '1', seasonTeaser: '1', mushafAsked: '1', mushafHint: '1', welcomed: '1', welcomeSeen: '1', obDone: '1',
  whyHere: '[]', comebackSeen: '9999-12-31', appCheck: '1', qaFake: '1', liteMode: 'off', courseNow: 'arbain' };
const logcat = spawn('sh', ['-c', `adb logcat -c; adb logcat -v time NativeUiCheck:W AndroidRuntime:E DEBUG:F *:S > ${OUT}/logcat.txt`]);
// The native thread's bar/Goals lines, kept as they come (the phone's log ring wraps in a long run).
// Own process group, no pipes to us: killing only sh left adb+grep holding node open, so every run sat to the 75-min timeout (runs 142-146).
const natLines = spawn('sh', ['-c', `sleep 2; adb logcat -v time | grep --line-buffered -E "\\[nbar\\]|\\[kit\\] goals slow|\\[goals\\] card|native screen slow|\\[mnat\\]" > ${OUT}/native-lines.txt`], { detached: true, stdio: 'ignore' });
natLines.unref();

phase = 'setup';
for (const s of ['system show_touches 1', 'global window_animation_scale 1', 'global transition_animation_scale 1', 'global animator_duration_scale 1', 'global hide_error_dialogs 1']) shq(`adb shell settings put ${s}`);
shq('adb shell svc power stayon true');
shq('adb shell settings put global anr_show_background 0');
/** The app's own page is up (not the WebView's first blank page): localStorage written before this goes nowhere. */
async function ready(ms = 40000) {
  for (let i = 0; i < ms / 250; i++) { const v = await run(`location.protocol.startsWith('http') && document.readyState === 'complete' ? location.origin : ''`); if (v) return v; await sleep(250); }
  return '';
}
const setFlags = `(() => { for (const [k, v] of Object.entries(${JSON.stringify({ ...FLAGS, uiLang: 'en' })})) localStorage.setItem(k, v); localStorage.removeItem('obProgress'); return 1; })()`;
const flagState = `[localStorage.getItem('onboarded'), localStorage.getItem('qaFake'), localStorage.getItem('appCheck'), Object.keys(localStorage).filter((k) => k.startsWith('sb-')).join(','), localStorage.getItem('theme')].join('|')`;
// API 34+ (run 260): a new install has no exact alarms, and the app's reminder scheduling then opens Android's
// "Alarms & reminders" page by itself, over every screen. Allowed up front, as on a phone where the user said yes;
// the named phase 'exactdeny' tests the no.
const SDK = Number(shq('adb shell getprop ro.build.version.sdk').trim()) || 0;
const exactAlarms = (mode) => { if (SDK >= 31) shq(`adb shell appops set ${PKG} SCHEDULE_EXACT_ALARM ${mode}`); };
// exactdeny: off from the first launch, as on a new Android 14+ install (the native thread's fix check).
exactAlarms(ONLY.includes('exactdeny') ? 'deny' : 'allow');
log(`android sdk ${SDK}, WebView ${shq('adb shell dumpsys package com.google.android.webview | grep -m1 versionName').trim()}, exact alarms ${shq(`adb shell appops get ${PKG} SCHEDULE_EXACT_ALARM`).trim() || '-'}`);
await start(1);
log(`origin ${await ready()}`);
for (let k = 0; k < 3; k++) {
  await sleep(3000);
  await run(setFlags);
  await sleep(9000); // Chromium commits localStorage to disk seconds later: a force-stop before that loses it
  await start(1); await ready(); await sleep(4000);
  const st = await run(flagState);
  log(`flags after restart ${k + 1}: ${st}`);
  if (/^1\|1\|1\|sb-/.test(st ?? '')) break;
}
await sleep(40000); // the first start after install: everything made once
await run(`location.hash = '#/goals'`); await sleep(5000);
shot('setup-first-screen');
if (ONLY.includes('exactdeny')) log(`setup with exact alarms off: focus ${shq('adb shell dumpsys window | grep mCurrentFocus').trim()}`);
const geo = await run(`(() => { const p = document.createElement('div'); p.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top)'; document.body.append(p); const t = parseFloat(getComputedStyle(p).paddingTop) || 0; p.remove();
  const bars = [...document.querySelectorAll('nav.tabbar')].filter((n) => !n.closest('.screen-kept, .screen-warm') && n.getClientRects().length);
  const b = bars[0]; const tabs = b ? [...b.querySelectorAll('.tab-btn')].map((e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, e.className]; }) : [];
  return { dpr: devicePixelRatio, w: innerWidth, h: innerHeight, safeTop: t, tabs, theme: document.documentElement.className + ' ' + (document.documentElement.dataset.theme || ''), lsTheme: localStorage.getItem('theme') }; })()`);
const ui = shq('adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml');
fs.writeFileSync(`${OUT}/uiautomator.xml`, ui);
const top = shq('adb shell dumpsys activity top');
const wv = /class="android\.webkit\.WebView"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(ui) || /WebView\{[^}]*?\s(-?\d+),(-?\d+)-(-?\d+),(-?\d+)/.exec(top);
const off = wv ? [+wv[1], +wv[2]] : [0, 128]; // the WebView sits under the status bar (128 px on this emulator)
const dpr = geo?.dpr || 3;
const ids = ['read', 'goals', 'learn', 'ranks', 'me'];
const TAB = {};
if (process.env.QA_WEB_TABS === '1' && geo?.tabs?.length === 5 && off[1] + geo.tabs[0][1] * dpr > 1800 && off[1] + geo.tabs[0][1] * dpr < 2380) geo.tabs.forEach((t, i) => { TAB[ids[i]] = [off[0] + t[0] * dpr, off[1] + t[1] * dpr]; });
else if (process.env.QA_WEB_TABS === '1' && geo?.tabs?.length === 5) geo.tabs.forEach((t, i) => { TAB[ids[i]] = [t[0] * dpr, 2400 - (geo.h - t[1]) * dpr]; });
else ids.forEach((k, i) => { TAB[k] = [1080 * (i + 0.5) / 5, 2400 - 150]; });
// The tab bar's place from its own layout (barCheck: band top + height in the page's view, px): a newer Android or
// another screen moves it. Used only when it is more than 40 px off the fixed place (API 33: 2241 vs 2250).
const bc = await run(`window.Capacitor.Plugins.Stage.barCheck({}).catch(() => null)`);
if (bc && bc.drawn && !bc.away && bc.top > 0 && bc.bh > 0) {
  const y = Math.round(off[1] + bc.top + bc.bh * 0.55);
  log(`tab bar from layout: top ${bc.top} bh ${bc.bh} (WebView at ${off[1]}) -> y ${y}${Math.abs(y - TAB.goals[1]) > 40 ? ', used' : ', fixed place kept'}`);
  if (Math.abs(y - TAB.goals[1]) > 40) ids.forEach((k) => { TAB[k][1] = y; });
} else log(`tab bar from layout: not drawn at setup ${JSON.stringify(bc)}: fixed place kept`);
const BACK = [off[0] + 36 * dpr, off[1] + (Math.max(10, geo?.safeTop || 0) + 20) * dpr];
log(`geometry ${JSON.stringify({ geo, off, TAB, BACK })}`);
fs.writeFileSync(`${OUT}/geometry.json`, JSON.stringify({ geo, off, TAB, BACK }, null, 1));

// 1. Cold starts, then every tab right after a start (cold) and again (warm), with real taps on the tab bar.
// Setup ran at 1x: from here every step runs at the asked rate, also when the cold phase is skipped (runs 21, 22, 24 ran at 1x).
rate = RATE; await send('Emulation.setCPUThrottlingRate', { rate });
// The shared QA account brings back cleared pop-up flags from other runs: mark today's gifts and this year's teaser as
// shown, unless this run tests them (runs 128/138 lost taps to the Ramadan teaser).
if (!ONLY.some((p) => ['popups', 'fresh', 'welcome'].includes(p))) { await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(9000); await start(rate, 6000); log('pop-up flags set to shown (week gifts today, season teaser)'); }
// exactdeny (named, API 34+): exact alarms off, the default for a new install there. The app must stay in front:
// no "Alarms & reminders" page opened by itself at a start or on a tab (run 260: it opened at every start).
if (ONLY.includes('exactdeny') && !over()) { phase = 'exactdeny';
  const focus = () => shq('adb shell dumpsys window | grep mCurrentFocus').trim();
  exactAlarms('deny'); await sleep(3000);
  log(`exact alarms: ${shq(`adb shell appops get ${PKG} SCHEDULE_EXACT_ALARM`).trim()}`);
  let left = 0;
  const look = async (name) => {
    const f = focus(); shot(name);
    if (/ayahstudio/.test(f)) { log(`${name}: in the app`); return; }
    left++; log(`!! ${name}: the app left for ${f}`);
    shq('adb shell input keyevent 4'); await sleep(4000); log(`${name} after Back: ${focus()}`); shot(`${name}-back`);
  };
  for (const k of [1, 2, 3]) {
    cur = `ex-start-${k}`; await start(rate, 20000); await look(cur);
    for (const t of ['goals', 'learn', 'me']) { cur = `ex-${k}-${t}`; tap(...TAB[t])(); await sleep(6000); await look(cur); }
  }
  // the reminders must still be set, as inexact alarms (exact: window=0 or an exactAllowReason other than none)
  const al = shq('adb shell dumpsys alarm', 60000).split('\n'); const mine = [];
  al.forEach((l, i) => { if (/Alarm\{[^}]*ayahstudio/.test(l)) mine.push(al.slice(i, i + 8).join('\n')); });
  const exact = mine.filter((b) => /window=0\b|exactAllowReason=(?!none)\w/.test(b)).length;
  fs.writeFileSync(`${OUT}/alarms.txt`, `${mine.length} app alarms, ${exact} exact\n\n${mine.join('\n--\n')}\n`);
  log(`app alarms with exact alarms off: ${mine.length}, exact ${exact}`);
  check('exact-reminders-scheduled', mine.length > 0, `${mine.length} app alarms set (alarms.txt)`);
  check('exact-reminders-inexact', exact === 0, `${exact} of ${mine.length} exact`);
  check('exact-no-settings-page', left === 0, `${left} time(s) another screen came over the app with exact alarms off`);
  exactAlarms('allow'); await start(rate, 6000);
}
phase = 'cold';
log(`state before cold: ${await run(flagState)}, CPU ${rate}x`);
for (const k of [1, 2]) {
  if (ONLY.length && !ONLY.includes(phase)) break;
  cur = `cold-start-${k}`;
  // rankweek: last week's league result waits again (the first Ranks open must show the kept league, the moment over it).
  if (ONLY.includes('rankweek')) { log(`rankWeekSeen before cold start ${k}: ${await run(`localStorage.getItem('rankWeekSeen')`)} -> cleared`); await run(`localStorage.removeItem('rankWeekSeen')`); await sleep(9000); }
  shq(`adb shell am force-stop ${PKG}`); await sleep(3000);
  const r = recStart(cur); await sleep(1600);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  const t0 = Date.now(); await attach(rate); const att = Date.now() - t0;
  await run(HOOK);
  await sleep(9000); unblock(); await recStop(r); shot(cur);
  const first = await run(`(() => { try { const l = JSON.parse(localStorage.getItem('perfLog') || '[]').filter((e) => /first screen/i.test(e.name) && e.at >= performance.timeOrigin - 2000); return l.length ? l[l.length - 1].ms : 0; } catch { return 0; } })()`);
  const disp = (/Displayed [^ ]*ayahstudio[^:]*: \+(?:(\d+)s)?(\d+)ms/.exec(shq('adb logcat -d -v brief ActivityTaskManager:I *:S | grep Displayed | tail -1')) || []);
  const displayedMs = disp.length ? (Number(disp[1] || 0) * 1000 + Number(disp[2])) : 0;
  log(`${cur}: first screen ${first || '-'} ms (app's own clock), first frame ${displayedMs || '-'} ms (Android Displayed), CDP attach ${att} ms`);
  steps.push({ name: cur, phase, kind: 'launch', rate, attachMs: att, firstScreenMs: first || 0, displayedMs }); save();
}
const ORDER = ['goals', 'learn', 'ranks', 'me', 'read'];
for (const t of ORDER) {
  const rw = t === 'ranks' && ONLY.includes('rankweek') && ONLY.includes('cold') && !over();
  let p0 = null;
  if (rw) { log(`rankWeekSeen before the first Ranks tap: ${await run(`localStorage.getItem('rankWeekSeen')`)}`); p0 = await run('performance.now()'); }
  await step(`cold-tab-${t}`, 'tap', tab(t));
  if (rw && p0 != null) {
    // What the screen did after the tap: the league (NativeUi.show) must come first, "You moved up" (Moment.play) 1-5 s after it.
    for (const s of [2, 4, 7]) { await sleep(s === 2 ? 0 : (s === 4 ? 2000 : 3000)); shot(`rw-ranks-${s}s`); }
    const calls = JSON.parse(await run(`JSON.stringify((window.__calls || []).filter((c) => c[2] >= ${p0} && /^(NativeUi|Moment)$/.test(c[0])).map((c) => [c[0] + '.' + c[1], Math.round(c[2] - ${p0})]).slice(0, 30))`) || '[]');
    log(`rankweek calls after the Ranks tap: ${JSON.stringify(calls)}`);
    const sh = calls.find((c) => c[0] === 'NativeUi.show'), mo = calls.find((c) => c[0] === 'Moment.play');
    log(`rankWeekSeen after: ${await run(`localStorage.getItem('rankWeekSeen')`)}`);
    check('rw-league-first', !!sh && (!mo || sh[1] < mo[1]), `league shown ${sh ? sh[1] + ' ms' : 'never'}, moment ${mo ? mo[1] + ' ms' : 'not played'}`);
    check('rw-moment-played', !!mo, mo ? `"moved up" moment at ${mo[1]} ms (${sh ? mo[1] - sh[1] : '?'} ms after the league)` : 'no Moment.play within 10 s of the tap');
    await run(`globalThis.__check && globalThis.__check.run('qa:stop')`); await sleep(1500);
  }
}
for (const t of ORDER) await step(`warm-tab-${t}`, 'tap', tab(t));

// 2. Goals: the three sides, today's hifz +N, the rival card, a quest.
phase = 'goals';
await step('goals-open', 'tap', tab('goals'));
if (!ONLY.length || ONLY.includes('goals')) await clearPopups('goals-clear');
if (!ONLY.length || ONLY.includes(phase)) { for (let i = 1; i <= 3; i++) { swipe(540, 1800, 540, 900); await sleep(1500); shot(`goals-scrolled-${i}`); } }
// Each goal's button opens where the goal is done (Read -> the mushaf, Count -> tasbih, Go -> new ayat), and back returns.
// Goals now (8 Dec): the Next up card's "Read a page" button, and Today's hifz "New ayat" row's Go (Count rows are gone).
const sameLine = (w, a, t) => w.find((z) => norm(z.t) === t && Math.abs(z.y - a.y) < 25 && z.x > a.x && z.x - a.x < 260);
const GOALS_BTN = {
  read: (w) => { const r = w.find((z) => z.t === 'Read' && z.x > 250 && z.y > 300 && z.y < 2100 && sameLine(w, z, 'a') && sameLine(w, z, 'page')); if (!r) return null; const pg = sameLine(w, r, 'page'); return [Math.round((r.x + pg.x + pg.w) / 2), r.y + r.h / 2]; },
  go: (w) => { const n = w.find((z) => z.t === 'New' && z.y > 300 && z.y < 2100 && sameLine(w, z, 'ayat')); return n ? [872, n.y + 20] : null; },
};
for (const [k, words] of [['read', ['Read a page']], ['go', ['New ayat Go']]]) {
  if (ONLY.length && !ONLY.includes(phase)) break;
  await step(`goals-top-${k}`, 'route', route('#/goals'), { wait: 1500 });
  swipe(540, 800, 540, 2000, 200); swipe(540, 800, 540, 2000, 200); await sleep(1000);
  const before = await run('location.hash'), c0 = await run('(window.__calls || []).length');
  // The row's own button (right side), not its label ("Read 1 page"); then wait up to 8 s for the screen to change.
  // The button's white-on-teal word is missed by OCR: find the row's label ("Read 1 page") and tap the button at its right.
  let hitQ = false;
  if (ONLY.length === 0 || ONLY.includes(phase)) {
    // A quest row's label, not the pace card's "Read 1 page · 33 dhikr" line (same line has a '·' or 'dhikr').
    let lab = null, pops = 0;
    for (let i = 0; i <= 7 && !lab; i++) {
      const w = ocr(`goals-${k}-${i}`);
      // The gift calendar keeps offering itself until shown: close it here and read again without scrolling.
      if (await popupIn(w, `goals-${k}-pop${i}`)) { i--; if (++pops > 4) break; continue; }
      const at = GOALS_BTN[k](w);
      if (at) { lab = at; break; }
      swipe(540, 1800, 540, 1000, 500); await sleep(1300);
    }
    if (lab) { await step(`goals-${k}`, 'tap', tap(...lab), { wait: 1000 }); hitQ = true; }
    else log(`?? ${phase} goals-${k}: none of ${JSON.stringify(words)} after scrolling`);
  }
  if (hitQ) {
    const tq = Date.now(); let hq = before; while (Date.now() - tq < 8000 && (hq = await run('location.hash')) === before) await sleep(250);
    log(`goals-${k}: screen ${hq !== before ? 'changed after ' + (Date.now() - tq + 1000) + ' ms' : 'unchanged after 9 s'}`);
    await sleep(1500);
    const after = await run('location.hash'), calls = await run(`(window.__calls || []).slice(${c0 ?? 0}).map((c) => c[0] + '.' + c[1]).join(' ')`);
    check(`goals-${k}-goes`, after !== before || /show|play/.test(calls ?? ''), `${k}: ${before} -> ${after} [${(calls ?? '').slice(0, 160)}]`);
    if (k === 'count') { shot('goals-tasbih'); ocr('goals-tasbih'); }
    let h = after;
    for (let b = 0; b < 3 && inApp() && !/goals/.test(h ?? ''); b++) { await step(`goals-${k}-back${b ? b + 1 : ''}`, 'key', key('KEYCODE_BACK'), { wait: 2000 }); h = inApp() ? await run('location.hash') : 'LEFT THE APP'; log(`goals-${k}: Back ${b + 1} -> ${h}`); }
    if (!inApp()) h = 'LEFT THE APP';
    check(`goals-${k}-back-to-goals`, /goals/.test(h ?? ''), `${k} + back -> ${h}`);
    if (!inApp()) await start(rate, 6000);
  }
}

// 3. Ranks: its tabs, then the own row (must open the same profile as Me).
phase = 'ranks';
await step('ranks-open', 'tap', tab('ranks'));
for (const [n, w] of [['friends', ['Friends']], ['global', ['Global', 'World', 'All']], ['boards', ['Boards', 'Groups', 'Circles']], ['league', ['League', 'Week', 'Weekly']]]) {
  if (await tapText(`ranks-tab-${n}`, w, { ymax: 1200 }) && (!ONLY.length || ONLY.includes(phase))) { swipe(540, 1900, 540, 1000); await sleep(1500); shot(`ranks-${n}-scrolled`); swipe(540, 800, 540, 2000, 300); await sleep(1000); }
}
await tapText('ranks-own-row', ['Amina'], { ymin: 300 });
await step('ranks-own-back', 'key', key('KEYCODE_BACK'));

// 4. Me: room, wardrobe, shop (scroll, back on the screen's own button).
phase = 'me';
await step('me-open', 'tap', tab('me'));
if (!ONLY.length || ONLY.includes(phase)) { for (let i = 1; i <= 2; i++) { swipe(540, 1800, 540, 900); await sleep(1500); shot(`me-scrolled-${i}`); } swipe(540, 700, 540, 2000, 300); swipe(540, 700, 540, 2000, 300); await sleep(1000); }
if (!await scrollTap('me-room', ['Room', 'room'], { ymin: 300, ymax: 2100 })) await step('me-room-route', 'route', route('#/me/room'));
await step('me-room-back', 'key', key('KEYCODE_BACK'));
await step('me-open-w', 'tap', tab('me'));
if (!await scrollTap('me-wardrobe', ['Wardrobe', 'wardrobe', 'Outfits'], { ymin: 300, ymax: 2100 })) await step('me-wardrobe-route', 'route', route('#/me/wardrobe'));
await step('me-wardrobe-back', 'key', key('KEYCODE_BACK'));
phase = 'shop';
await step('me-open-2', 'tap', tab('me'));
if (!await tapText('shop-open', ['Shop', 'shop'])) await step('shop-open-hook', 'hook', hook('sheet:shop'));
await step('shop-scroll', 'swipe', async () => { for (let i = 0; i < 4; i++) { swipe(540, 1900, 540, 800, 500); await sleep(900); } for (let i = 0; i < 4; i++) { swipe(540, 800, 540, 1900, 500); await sleep(900); } return {}; }, { wait: 1500 });
if (!ONLY.length || ONLY.includes(phase)) { swipe(540, 1900, 540, 900, 600); await sleep(1500); shot('shop-mid'); swipe(540, 1900, 540, 900, 600); await sleep(1500); shot('shop-lower'); swipe(540, 600, 540, 2100, 200); swipe(540, 600, 540, 2100, 200); await sleep(1200); }
await step('shop-back-button', 'tap', tap(...BACK));
await step('shop-open-again', 'hook', hook('sheet:shop'));
await step('shop-back-key', 'key', key('KEYCODE_BACK'));

// 5. News and Notifications (cold: right after a start too).
phase = 'news';
await step('news-open', 'route', route('#/news'));
await step('notifications-open', 'route', route('#/notifications'));
await step('notifications-back', 'key', key('KEYCODE_BACK'));
if (!ONLY.length || ONLY.includes(phase)) { await start(rate, 2500); await step('notifications-cold', 'route', route('#/notifications')); await step('news-cold', 'route', route('#/news')); }

// 5b. Android back, step by step (Marwan 7 Dec): a sheet closes and the screen stays; a pushed screen goes back to its
// tab; a main tab goes to home; home goes to the background; tab switches are never walked back through.
phase = 'back';
if (!ONLY.length || ONLY.includes(phase)) {
  const hash = () => run('location.hash');
  const focus = () => shq('adb shell dumpsys window | grep mCurrentFocus');
  const inApp = () => /ayahstudio/.test(focus());
  // When a back press leaves the app, note it and bring the app back to Goals, so the next item is not tapped on the launcher.
  const back = async (name) => { await step(name, 'key', key('KEYCODE_BACK')); const ok = inApp(); const h = ok ? await hash() : 'LEFT THE APP'; if (!ok) { await start(rate, 6000); await step(`${name}-relaunch`, 'tap', tab('goals')); } return h; };
  await step('back-goals', 'tap', tab('goals'));
  await step('back-sheet-open', 'hook', hook('sheet:duel'), { wait: 2500 });
  // At 6x the duel page can take longer than 2.5 s (run 173: Back went in first, then the page opened over Read).
  for (let i = 0; i < 6; i++) { const ww = ocr(`back-sheet-wait-${i}`); if (find(ww, 'RIVAL') || find(ww, 'VS') || find(ww, 'duel')) break; await sleep(1000); }
  let h = await back('back-sheet-close');
  check('back-sheet', /goals/.test(h), `Goals -> duel sheet -> back -> ${h}`);
  // Tasbih the way a user opens it: the dhikr goal's Count on Goals.
  if (await scrollTap('back-tasbih-open', ['Count', 'COUNT'], { ymin: 300, ymax: 2100 })) {
    await sleep(2000); shot('back-tasbih-screen'); ocr('back-tasbih-screen');
    h = await back('back-tasbih-close');
    check('back-tasbih', /goals/.test(h), `Goals -> tasbih (Count) -> back -> ${h}`);
  }
  await step('back-pushed-from', 'tap', tab('goals'), { wait: 2000 }); // a known screen to come back to (native thread 13 Dec)
  await step('back-pushed-open', 'route', route('#/me/streak'), { wait: 2500 });
  h = await back('back-pushed-back');
  check('back-pushed', /goals|\/me$/.test(h), `Me -> streak screen -> back -> ${h}`);
  for (const t of ['ranks', 'me', 'learn', 'goals']) {
    await step(`back-from-${t}-open`, 'tap', tab(t));
    h = await back(`back-from-${t}`);
    check(`back-from-${t}-home`, /^#\/s\/|^#\/?$|^#\/read/.test(h), `${t} + back -> ${h} (expected the home tab)`);
  }
  for (const t of ['goals', 'ranks', 'me', 'learn', 'ranks']) await step(`back-switch-${t}`, 'tap', tab(t), { wait: 1200 });
  h = await back('back-after-switches');
  check('back-no-walk-through-tabs', !/ranks|me|goals|LEFT/.test(h), `5 tab switches + back -> ${h}`);
  if (inApp()) {
    const hh = await hash();
    if (!/^#\/s\/|^#\/?$|^#\/read/.test(hh ?? '')) await step('back-home-tab', 'tap', tab('read'));
    // TikTok rule (074f3336, Marwan 8 Dec): on home the first back stays and says "Press back again to exit"; a second
    // back within 2.5 s puts the app away. Wait 3 s first so an earlier back does not count as the first press.
    await sleep(3000);
    shq('adb shell input keyevent KEYCODE_BACK'); await sleep(1400); // the note slides in over ~1 s at 6x (run 127 shot at 0.7 s was too early)
    const f1 = focus(), s1 = shot('back-home-1');
    shq('adb shell input keyevent KEYCODE_BACK'); await sleep(1500);
    const f2 = focus(), w1 = ocr('back-home-1', s1);
    check('back-home-first-stays', /ayahstudio/.test(f1), `home + 1 back -> focus ${f1.trim()} (one back must never leave)`);
    check('back-home-says-again', !!(find(w1, 'again') || find(w1, 'exit')), '"Press back again to exit" after the first back');
    check('back-home-second-leaves', !/ayahstudio/.test(f2), `home + back + back -> focus ${f2.trim()}`);
  }
  await start(rate, 6000);
}

// 6. Learn path: top (START centred, no Level/Download row), the pinned unit card across units both ways.
phase = 'path';
await step('path-open', 'tap', tab('learn'));
// The first-open path coachmark ("This is your path ... CONTINUE"): note it, then dismiss it.
if (!ONLY.length || ONLY.includes(phase)) { await sleep(1500); if (await pathCoach('path-coach')) { shot('path-coachmark-after'); } const w = ocr('path-coach-old'); if (find(w, 'path') && find(w, 'CONTINUE')) { shot('path-coachmark'); await tapText('path-coach-continue', ['CONTINUE']); await sleep(1500); const w2 = ocr('path-coach-after'); if (find(w2, 'path') && find(w2, 'CONTINUE')) await tapText('path-coach-continue-2', ['CONTINUE']); } }
await step('path-scroll', 'swipe', async () => { for (let i = 0; i < 8; i++) { swipe(540, 1900, 540, 1150, 700); await sleep(1300); } for (let i = 0; i < 8; i++) { swipe(540, 1100, 540, 1850, 700); await sleep(1300); } return {}; }, { wait: 1000 });
shot('path-top-after-scroll');
await guidebook('path-course-guidebook');
await picker('path-course-picker', true);
await tapText('path-course-jump', ['Jump', 'JUMP'], { ymin: 300 });
await step('path-course-jump-back', 'key', key('KEYCODE_BACK'));
await tapText('path-jump-leave', ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'], { ymin: 1000 });
await step('path-memorise', 'route', async () => { await run(`localStorage.setItem('courseNow', 'memorise'); dispatchEvent(new Event('course-changed')); location.hash = '#/goals'; setTimeout(() => { location.hash = '#/learn'; }, 400)`); return { route: 'memorise path' }; }, { wait: 3500 });
await guidebook('path-memorise-guidebook');
await picker('path-memorise-picker', false);
// 5de1b200: the Memorise path's START bubble opens the current step's "Start lesson" card, like its coin.
if (!ONLY.length || ONLY.includes(phase)) { const w = ocr('path-memorise-start-find'), b = find(w, 'START', { ymin: 300, ymax: 1700 });
  if (b) { const h0 = await run('location.hash'); await step('path-memorise-start', 'tap', tap(b[0], b[1]), { wait: 3000 }); const w2 = ocr('path-memorise-start-after'), h1 = await run('location.hash');
    // The step's card ("Ayah 1 ... Meaning, listen, repeat ... START LESSON"; OCR misses the white-on-green button text).
    const ok = h1 !== h0 || !!(find(w2, 'Meaning,', { ymin: 1300 }) || find(w2, 'Meaning', { ymin: 1300 }) || find(w2, 'LESSON', { ymin: 1300 }));
    check('path-memorise-start-bubble-opens', ok, `START bubble at ${b[0]},${b[1]}: ${h0} -> ${h1}; ${ok ? 'the Start lesson card / step opened' : 'nothing opened'}`);
    if (h1 !== h0) { shq('adb shell input keyevent KEYCODE_BACK'); await sleep(2000); } else if (ok) { shq('adb shell input keyevent KEYCODE_BACK'); await sleep(1500); } }
  else steps.push({ name: 'path-memorise-start', phase, kind: 'missing', want: ['START'] }); }
await step('path-memorise-scroll', 'swipe', async () => { for (let i = 0; i < 6; i++) { swipe(540, 1900, 540, 1150, 700); await sleep(1300); } return {}; }, { wait: 1000 });
await tapText('path-memorise-jump', ['Jump', 'JUMP'], { ymin: 300 });
await step('path-memorise-jump-back', 'key', key('KEYCODE_BACK'));
await tapText('path-memorise-jump-leave', ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'], { ymin: 1000 });
if (!ONLY.length || ONLY.includes(phase)) await run(`localStorage.setItem('courseNow', 'arbain'); dispatchEvent(new Event('course-changed'))`);

// 7. A lesson while the player is on (Continue above the player bar), its answers and feedback.
// 13 Dec (PR 422 path upgrade + Goals focus), named only: the upgraded path's pictures, a path chest sent by the
// lesson's end (course-path-return) opening on the path, no friends' faces or errors, Goals lighting a waiting chest.
phase = 'pathup';
if (ONLY.includes('pathup') && !over()) {
  await run(`localStorage.setItem('courseNow', 'arbain'); dispatchEvent(new Event('course-changed'))`);
  await step('pu-path', 'tap', tab('learn'), { wait: 3500 });
  for (let i = 1; i <= 4; i++) { swipe(540, 1900, 540, 1000, 700); await sleep(2200); shot(`pu-path-scroll-${i}`); }
  for (let i = 0; i < 4; i++) { swipe(540, 900, 540, 2000, 500); await sleep(800); }
  await sleep(1500); shot('pu-path-top');
  const fe = shq('adb logcat -d -v time | grep -iE "friend|[^r]face" | grep -viE "E/Surface|queueBuffer" | grep -iE "error|fail|denied|42P01|PGRST" | tail -5');
  check('pu-no-friend-face-errors', !fe.trim(), fe.trim() ? `friend/face errors in the log: ${fe.split('\n')[0].slice(0, 160)}` : 'no friend or face errors in the log (faces need a database update that is not live)');
  // The lesson's end sends its ready path chests; they open on the path once the learner is back on it.
  const units = await run(`(() => { try { return JSON.stringify(Object.keys(JSON.parse(localStorage.getItem('courseRounds') || '{}')).slice(0, 3)); } catch { return '[]'; } })()`);
  await step('pu-goals', 'tap', tab('goals'), { wait: 2500 });
  await run(`dispatchEvent(new CustomEvent('course-path-return', { detail: { c: 'arbain', chests: ['a1', 'a2', 'a3', 'a4', 'ch-a1', 'ch-a2'] } }))`);
  const due = await run(`sessionStorage.getItem('cpChestsDue')`);
  log(`pathup: course-path-return fired; cpChestsDue = ${due}; courseRounds keys ${units}`);
  await step('pu-return-to-path', 'tap', tab('learn'), { wait: 7000 });
  shot('pu-return-after');
  log(`pathup: after the path, cpChestsDue = ${await run(`sessionStorage.getItem('cpChestsDue')`)}`);
  // Goals turns to a chest left for later and lights its row for 3.5 s (meFocus 'claim' with no id = the first waiting one).
  await step('pu-goals-back', 'tap', tab('learn'), { wait: 1000 });
  await run(`sessionStorage.setItem('meFocus', 'claim'); sessionStorage.setItem('meFocusId', '')`);
  await step('pu-goals-focus', 'tap', tab('goals'), { wait: 1200 });
  shot('pu-goals-focus-lit'); await sleep(4000); shot('pu-goals-focus-after');
}

phase = 'lesson';
await step('player-start', 'hook', hook('qa:play'), { wait: 6000 });
await clearPopups('lesson-clear0');
await step('path-open-playing', 'tap', tab('learn'));
for (let i = 0; i < 3 && (!ONLY.length || ONLY.includes(phase)); i++) {
  const h = await run('location.hash'); if (/learn/.test(h ?? '')) break;
  log(`lesson: Learn tab tap landed on ${h} (a popup took it?); clearing and tapping again`);
  await clearPopups(`lesson-retab${i}`); await step(`path-open-again-${i}`, 'tap', tab('learn'));
}
await clearPopups('lesson-clear');
await sleep(5000); await clearPopups('lesson-clear2');
for (let i = 0; i < 5; i++) if (!(await pathCoach(`lesson-coach-${i}`))) break;
{ const n = Number(await run(`localStorage.getItem('courseTips') ?? 0`)); if (n < 4) { log(`lesson: ${4 - n} path tips still up after the taps; rig marks them seen`); await run(`localStorage.setItem('courseTips', '4'); dispatchEvent(new Event('course-tip'))`); await sleep(2000); } }
// The current coin opens the lesson (its START bubble is only a label, and the coin carries the hero move to the
// lesson header); the pinned START LESSON card is the fallback (run 147 tapped the bubble and nothing opened).
{ const w = ocr('lesson-open-find'), b = find(w, 'START', { ymin: 300, ymax: 1700 }); let opened = false;
  // 5de1b200: the START bubble opens the step like its coin (Duolingo way, with the hero move): tap the bubble first.
  const inLesson = async () => { for (let i = 0; i < 12; i++) { if (/learn\/c\/[^/]+\/[^/]+\/\d/.test((await run('location.hash')) ?? '')) return true; await sleep(1000); } return false; };
  if (b) { await step('lesson-open', 'tap', tap(b[0], b[1]), { wait: 4000 }); opened = await inLesson(); check('lesson-start-bubble-opens', opened, `START bubble tap at ${b[0]},${b[1]} -> ${await run('location.hash')}`); }
  if (b && !opened) { const cy = b[1] + 190; await step('lesson-open-coin', 'tap', tap(b[0], cy), { wait: 4000 }); opened = await inLesson(); log(`lesson: coin tap at ${b[0]},${cy} -> ${await run('location.hash')}`); }
  if (!opened) opened = !!(await tapText('lesson-open-card', ['LESSON', 'Lesson']));
  if (opened) await lessonRun('lesson'); }
// A long hadith (Arba'in unit a1, hadith 2, Jibril; courses thread 7 Dec): the hadith scrolls on its own, options stay.
if (!ONLY.length || ONLY.includes(phase)) { await step('long-open', 'route', route(await lessonHash()), { wait: 5000 }); await clearPopups('long-clear'); await lessonRun('long'); }
// Lesson open right after a fresh app start, before the path has rested (native thread 12 Dec, 4c9768d9), named only.
if (ONLY.includes('coldlesson') && !over()) { phase = 'coldlesson';
  for (const i of [1, 2]) {
    await start(rate, 6000);
    // The account syncs the pop-up flags back after a start (run 155 cl-1: the Ramadan teaser took the START tap).
    await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups(`cl-${i}-clear`);
    await step(`cl-${i}-learn`, 'tap', tab('learn'), { wait: 900 });
    const w = ocr(`cl-${i}-find`), b = find(w, 'START', { ymin: 300, ymax: 1700 });
    if (!b) { steps.push({ name: `cl-${i}-open`, phase, kind: 'missing', want: ['START'] }); save(); continue; }
    await step(`cl-${i}-open`, 'tap', tap(b[0], b[1]), { wait: 5000 });
    let ok = false; for (let j = 0; j < 10 && !ok; j++) { ok = /learn\/c\/[^/]+\/[^/]+\/\d/.test((await run('location.hash')) ?? ''); if (!ok) await sleep(1000); }
    check(`cl-${i}-lesson-opens`, ok, `fresh start -> Learn -> START at once -> ${await run('location.hash')} (strip sheets/cl-${i}-open.jpg)`);
    await run(`location.hash = '#/learn'`); await sleep(2500);
  }
  phase = 'lesson'; }
// A whole lesson to its end (named only): the last card's move into the reward (native thread 12 Dec, c7856fef).
if (ONLY.includes('finish') && ONLY.includes('finboost') && !over()) {
  // finboost: the lesson inside a Maghrib boost (qa:boost-now, then a fresh start): Lesson complete should say "Maghrib boost", XP doubled.
  await run(`window.__boostKind = 'maghrib'; globalThis.__check.run('qa:boost-now')`); await sleep(2500); log(`finboost: ${JSON.stringify(await run('window.__boostSet'))}`);
  await sleep(9000); await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500);
}
if (ONLY.includes('finish') && !over()) { phase = 'finish'; await step('fin-open', 'route', route(await lessonHash()), { wait: 5000 }); await clearPopups('fin-clear'); await lessonRun('fin');
  // Lesson complete (3ba1bf62): inside a boost XP 30 (50 if Perfect) and a gold "2× Maghrib boost" pill; outside 15, no pill.
  try {
    const lc = fs.readdirSync(`${OUT}/ocr`).filter((f) => /^fin-\d+\.txt$/.test(f)).map((f) => fs.readFileSync(`${OUT}/ocr/${f}`, 'utf8').split('\n').map((l) => l.split('\t')[0]).join(' ')).filter((t) => /Lesson complete/i.test(t));
    const t = lc.join(' | '); log(`fin: Lesson complete screens (${lc.length}): ${t.slice(0, 400)}`);
    if (lc.length) check(ONLY.includes('finboost') ? 'fin-boost-pill' : 'fin-no-boost-pill', ONLY.includes('finboost') ? /Maghrib\s*boost/i.test(t) : !/boost/i.test(t), `Lesson complete: ${lc[0].slice(0, 200)}`);
  } catch (e) { log(`fin: Lesson complete read failed ${e}`); }
  // AYAH-STUDIO-20 (PR 445): after a course lesson the course path threw "object is not iterable" (the lesson log and the
  // spaced-review items shared localStorage 'courseSeen'). Back on the path: it shows, and no native screen failure is said.
  await sleep(3000); await step('fin-path-after', 'route', route('#/learn'), { wait: 7000 }); await clearPopups('fin-path-clear');
  { const pw = ocr('fin-path-after'), sf = screenFails().filter((l) => /course-path|not iterable/i.test(l));
    check('fin-path-after-lesson', pw.length > 8 && !sf.length, `course path after the lesson: ${pw.length} words read; ${sf.length ? sf[0].slice(0, 200) : 'no course-path failure'}`);
    log(`fin: courseLessonLog ${String(await run("localStorage.getItem('courseLessonLog')")).slice(0, 160)}; courseSeen ${String(await run("localStorage.getItem('courseSeen')")).slice(0, 160)}`); }
  phase = 'lesson'; }
// coursekeys: an old-shape courseSeen (the lesson log as it was before PR 445) must not break the course path.
if (ONLY.includes('coursekeys') && !over()) { phase = 'coursekeys';
  // Seeded after the start's sync settles (a seed before the start was replaced by the account's synced copy: run 412).
  await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(12000); await clearPopups('ck-clear');
  await step('ck-away', 'route', route('#/me'), { wait: 4000 });
  await run(`localStorage.setItem('courseSeen', JSON.stringify({ arbain: { n: 3, s: {} } })); localStorage.setItem('courseNow', 'arbain')`); await sleep(1500);
  log(`ck: seeded courseSeen ${await run("localStorage.getItem('courseSeen')")}; courseNow ${await run("localStorage.getItem('courseNow')")}`);
  await step('ck-path', 'route', route('#/learn'), { wait: 8000 }); await clearPopups('ck-path-clear');
  const w = ocr('ck-path'), sf = screenFails();
  check('ck-path-opens-old-courseSeen', w.length > 8 && !sf.some((l) => /course-path|not iterable/i.test(l)), `course path with an old courseSeen: ${w.length} words read; ${sf.join(' | ').slice(0, 200) || 'no screen failure'}`);
  log(`ck: courseSeen ${String(await run("localStorage.getItem('courseSeen')")).slice(0, 160)}; courseLessonLog ${String(await run("localStorage.getItem('courseLessonLog')")).slice(0, 160)}`);
}

// nullfriends (Sentry AYAH-STUDIO-22/23, PR 450): rank_my_friends answers null; friendMoments() read .friends on app open and
// on return (unhandled rejection, ~45 events from the rig 24 Dec). Open, background + back, Ranks -> Friends, News.
if (ONLY.includes('nullfriends') && !over()) { phase = 'nullfriends';
  const friendErr = () => { let a = []; try { a = fs.readFileSync(`${OUT}/errors.txt`, 'utf8').split('\n').filter((l) => l.startsWith('nullfriends/') && /reading 'friends'|\.friends\b/.test(l.slice(l.indexOf(':') + 1))); } catch { /* none */ }
    const lc = shq(`adb logcat -d -v time | grep -F "reading 'friends'" | tail -8`).split('\n').filter(Boolean); return [...a, ...lc]; };
  // The flag is read when qaFake.ts loads: set it on a running page (run 462: set before any start, it never landed), then start again.
  await start(rate, 6000);
  await run(`localStorage.setItem('qaNullFriends', '1'); if (!localStorage.getItem('rankFigure')) localStorage.setItem('rankFigure', '02011010001000')`);
  await sleep(9000); // WebView writes localStorage to disk late: a force-stop 0.8 s after the write lost it (run 466)
  await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(8000); await clearPopups('nf-clear');
  log(`nf: rank_my_friends fake = ${await run("localStorage.getItem('qaNullFriends')")}; sent ${String(await run("(window.__qaSent || []).filter((p) => p.includes('rank_my_friends')).length"))} friends asks`);
  await step('nf-home', 'key', key('KEYCODE_HOME'), { wait: 6000 });
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`); await sleep(9000); await attach(rate); await run(HOOK);
  log(`nf: after return, friends asks ${String(await run("(window.__qaSent || []).filter((p) => p.includes('rank_my_friends')).length"))}`);
  await run(`sessionStorage.setItem('rankView', 'friends')`);
  await step('nf-ranks-friends', 'route', route('#/ranks'), { wait: 7000 }); await clearPopups('nf-ranks-clear');
  const wr = ocr('nf-ranks-friends');
  await step('nf-news', 'route', route('#/news'), { wait: 7000 });
  const wn = ocr('nf-news');
  log(`nf: after Ranks and News, friends asks ${String(await run("(window.__qaSent || []).filter((p) => p.includes('rank_my_friends')).length"))}; fake still ${await run("localStorage.getItem('qaNullFriends')")}`);
  const fe = friendErr(), sf = screenFails().filter((l) => /rank|news|friend/i.test(l));
  fs.writeFileSync(`${OUT}/null-friends.txt`, [...fe, ...sf].join('\n'));
  check('nf-ranks-friends-shows', wr.length > 6, `Ranks on the Friends view with a null friends answer: ${wr.length} words read`);
  check('nf-news-shows', wn.length > 6, `News with a null friends answer: ${wn.length} words read`);
  check('nf-no-friends-error', fe.length === 0 && sf.length === 0, fe.length || sf.length ? `${fe.length + sf.length} lines (null-friends.txt): ${[...fe, ...sf][0].slice(0, 200)}` : "no page error or screen failure reading 'friends' over open, return, Ranks Friends and News");
  await run(`localStorage.removeItem('qaNullFriends')`);
}

// fastmoves (Sentry AYAH-STUDIO-18 regressed 25 Dec, PR 453 main 15b30a52): ShellPlugin.play() posted its animator's start
// for the next frame; when end() ran first (a second move, the app pausing) the posted start ran on a dropped picture:
// NPE View.setAlpha at ShellPlugin.lambda$play$8, the app closed (Class QA run 25 Dec 11:32Z, a redirect right after a move).
if (ONLY.includes('fastmoves') && !over()) { phase = 'fastmoves';
  await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(6000); await clearPopups('fm-clear');
  const pid0 = shq(`adb shell pidof ${PKG}`).trim(); const gone = [];
  const fatal = () => shq(`adb logcat -d -v time | grep -E "FATAL EXCEPTION|ShellPlugin\\.java|AndroidRuntime: Process" | tail -8`).split('\n').filter(Boolean);
  const front = async (why) => {
    if (!alive() || shq(`adb shell pidof ${PKG}`).trim() !== (gone.length ? gone[gone.length - 1].pid : pid0)) {
      gone.push({ why, pid: '' }); log(`fm: the app closed after ${why}`);
    }
    if (!shq('adb shell dumpsys window | grep mCurrentFocus').includes(PKG)) { shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`); await sleep(7000); }
    if (gone.length && !gone[gone.length - 1].pid) { gone[gone.length - 1].pid = shq(`adb shell pidof ${PKG}`).trim(); try { ws && ws.close(); } catch { /* gone */ } ws = null; await attach(rate); await run(HOOK); }
  };
  const order = ['goals', 'ranks', 'learn', 'me'];
  // 1. The move itself: freeze, play, and end (thaw) in the same frame, 12 times, each kind.
  for (let i = 0; i < 12 && !over(); i++) {
    const kind = ['fade', 'push', 'pop', 'up', 'down', 'fade'][i % 6];
    log(`fm: direct ${kind}: ${await run(`(async () => { const C = window.Capacitor; if (!C) return 'no Capacitor';
      try { await C.nativePromise('Shell', 'freeze', {}); } catch (e) { return 'freeze: ' + (e && e.message); }
      C.nativePromise('Shell', 'play', { kind: '${kind}', ms: 220, top: 300, dpr: devicePixelRatio }).catch(() => {}); C.nativePromise('Shell', 'thaw', {}).catch(() => {});
      return 'sent'; })()`)}`);
    await sleep(1500); await front(`direct ${kind} ${i}`);
  }
  // 2. Two tab taps in one adb shell (tens of ms apart), 12 rounds.
  for (let i = 0; i < 12 && !over(); i++) { const a = TAB[order[i % 4]], b = TAB[order[(i + 1) % 4]];
    shq(`adb shell "input tap ${a[0]} ${a[1]}; input tap ${b[0]} ${b[1]}"`); await sleep(1600); await front(`double tab ${i}`); }
  // 3. Moves back to back from the page: same tick, next frame (a redirect right after a move), 10 rounds.
  for (let i = 0; i < 10 && !over(); i++) { await run(`location.hash = '#/ranks'; setTimeout(() => { location.hash = '#/news'; }, 0); requestAnimationFrame(() => requestAnimationFrame(() => { location.hash = '#/goals'; }))`); await sleep(2000); await front(`hash moves ${i}`); }
  // 4. Open a screen and go back at once: page back in the next frame, and a tab tap + the Back key in one shell, 8 rounds each.
  for (let i = 0; i < 8 && !over(); i++) { await run(`location.hash = '#/news'; requestAnimationFrame(() => history.back())`); await sleep(1800); await front(`news + back ${i}`); }
  for (let i = 0; i < 8 && !over(); i++) { const a = TAB[order[(i + 1) % 4]]; shq(`adb shell "input tap ${a[0]} ${a[1]}; input keyevent KEYCODE_BACK"`); await sleep(1800); await front(`tap + Back key ${i}`); }
  // 5. A move and Home in the same moment, 8 rounds (front() brings the app back).
  for (let i = 0; i < 8 && !over(); i++) { const a = TAB[order[i % 4]]; shq(`adb shell "input tap ${a[0]} ${a[1]}; input keyevent KEYCODE_HOME"`); await sleep(2500); await front(`tap + Home ${i}`); }
  const fl = fatal(); fs.writeFileSync(`${OUT}/fast-moves.txt`, [...gone.map((g) => `closed after ${g.why}`), ...fl].join('\n'));
  const npe = fl.filter((l) => /ShellPlugin\.lambda\$play/.test(l));
  check('fm-no-move-npe', npe.length === 0, npe.length ? `a move's frame ran on a dropped picture (row 76): ${npe[0].slice(0, 200)}` : 'no ShellPlugin play-frame crash (row 76)');
  check('fm-app-stays-open', gone.length === 0 && fl.length === 0, gone.length || fl.length ? `${gone.length} closes (first after ${gone[0]?.why ?? '?'}); ${fl[0]?.slice(0, 220) ?? ''}` : `same app (pid ${pid0}) through 58 fast moves: same-frame end, double tab taps, redirects, open + back, move + Home; no FATAL in logcat`);
}

// 8. Notes (the one pop-up that replaced toasts): call to first frame, a long one, Continue.
phase = 'notes';
await step('goals-for-notes', 'tap', tab('goals'));
await step('note-short', 'hook', hook('qa:toast'));
await noteContinue('note-continue');
await step('note-long', 'hook', hook('qa:toast-long'));
await noteContinue('note-long-continue');

// 8b. Welcome back after sign-in with the first sync pending (Marwan 7 Dec: it sat waiting). Shows at once (marker
// breathing, star turning, "Bringing your progress"), Continue dim and dead, then their character + rows + Continue lit
// once the PULL is done (2 x 2 s here), not after the 8 s push.
// 8a. The hadith of the day (Marwan 8 Dec: "production ready from A to Z", every option on it, the saved image, button
// bugs and design). Goals' last card -> #/hadith/{id}: Both / Arabic / Translation, Save (-> My hadiths), Copy, the Arabic
// original, Share (the sheet's options, Android's chooser, the PNG it writes: pulled full size to cards/), Back to Goals.
// Phases: hadith (online, everything), hadithoff (cold start offline), hadithar (Arabic).
let hdId = '';
function pullCard(name) {
  if (!hdId) return 0;
  fs.mkdirSync(`${OUT}/cards`, { recursive: true });
  const f = `${OUT}/cards/${name}.png`;
  try { fs.writeFileSync(f, execSync(`adb exec-out run-as ${PKG} cat cache/hadith-${hdId}.png`, { maxBuffer: 64 << 20, timeout: 30000 })); } catch { return 0; }
  const b = fs.readFileSync(f); if (b.length < 1000 || b.readUInt32BE(0) !== 0x89504e47) return 0;
  return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)} ${Math.round(b.length / 1024)} KB`;
}
// The page's Save / Share / Copy sit under the hadith: from the top, swipe until one of `wants` is read.
async function actFind(name, wants) {
  for (let i = 0; i < 4; i++) swipe(540, 700, 540, 2100, 200);
  await sleep(1200);
  let w = [];
  for (let i = 0; i < 6; i++) {
    w = ocr(`${name}-${i}`);
    if (wants.some((x) => w.some((z) => z.y > 300 && z.y < 2050 && (z.t === x || norm(z.t) === norm(x))))) return w;
    swipe(540, 1800, 540, 1100, 600); await sleep(1400);
  }
  return w;
}
async function hadithRun(t, o = {}) {
  if (!ONLY.includes(phase)) return;
  const words0 = { ofday: /HADITH|حديث/ };
  await run(`globalThis.__check && globalThis.__check.run('qa:hadith-id')`); await sleep(2500);
  hdId = String((await run('window.__hdDay')) || hdId || '');
  log(`${t}: today's hadith ${hdId || '?'}`);
  // Goals, scrolled to its last card.
  await step(`${t}-goals`, 'route', route('#/goals'), { wait: 3000 });
  await clearPopups(`${t}-clear`);
  let card = null;
  for (let i = 0; i < 10 && !card; i++) {
    swipe(540, 1800, 540, 800, 700); await sleep(1400);
    const w = ocr(`${t}-find-${i}`);
    if (await popupIn(w, `${t}-find-pop${i}`)) continue;
    const of = w.find((z) => words0.ofday.test(z.t) && z.y > 250 && z.y < 2050 && (o.ar || w.some((d) => /^DAY$/i.test(d.t) && Math.abs(d.y - z.y) < 30)));
    if (of) card = [of, w];
  }
  check(`${t}-card-shows`, !!card, card ? `the hadith of the day card is on Goals (title at y ${card[0].y})` : 'no HADITH OF THE DAY card found on Goals after 10 swipes');
  if (!card) { shot(`${t}-goals-bottom`); if (!hdId) return; await step(`${t}-open-route`, 'route', route(`#/hadith/${hdId}`), { wait: 3000 }); }
  else {
  // Let the whole card come into view, then picture it for the design review.
  if (card[0].y > 900) { swipe(540, 1700, 540, 1700 - (card[0].y - 500), 700); await sleep(1500); }
  shot(`${t}-card`);
  const cw = ocr(`${t}-card-read`);
  const ty = (cw.find((z) => words0.ofday.test(z.t) && z.y > 250) ?? { y: 400 }).y;
  // The hadith card's Read is the lowest one: the ayah card above has its own Read (run 99 tapped that one in Arabic).
  const rds = o.ar ? cw.filter((z) => /اقرأ|قراءة/.test(z.t) && z.y > ty) : cw.filter((z) => z.t === 'Read' && z.y > ty && !cw.some((d) => Math.abs(d.y - z.y) < 25 && d.x !== z.x && d.t.length > 2 && d.t !== 'Read'));
  const rd = rds.sort((a, b) => b.y - a.y)[0];
  // the card's own Read pill sits about 610 px under its title (white on a pale pill: OCR may miss it)
  const at = rd ? [rd.x + rd.w / 2, rd.y + rd.h / 2] : [540, Math.min(2050, ty + 610)];
  await step(`${t}-open`, 'tap', tap(...at), { wait: 3000 });
  const h = await run('location.hash'); hdId = (h ?? '').match(/#\/hadith\/(\d+)/)?.[1] ?? hdId;
  check(`${t}-opens`, /#\/hadith\/\d+/.test(h ?? ''), `Read on the card -> ${h} (show ${steps[steps.length - 1].showMs || '-'} ms)`);
  if (!/#\/hadith\/\d+/.test(h ?? '')) { if (!hdId) return; await step(`${t}-open-route`, 'route', route(`#/hadith/${hdId}`), { wait: 3000 }); }
  }
  log(`${t}: hadith ${hdId}`);
  // The page, top to bottom (design review: alignment, spacing, cut text).
  for (let i = 1; i <= 4; i++) { swipe(540, 1900, 540, 900, 600); await sleep(1500); shot(`${t}-page-${i}`); }
  for (let i = 0; i < 3; i++) swipe(540, 700, 540, 2100, 200);
  await sleep(1500);
  if (o.full) {
    // Both / Arabic / Translation pills on the card (none when the app is in Arabic).
    let arP = null;
    for (const m of ['Arabic', 'Translation', 'Both']) {
      const w = ocr(`${t}-mode-${m}`);
      let b = find(w, m, { ymin: 250, ymax: 1500 });
      if (m === 'Arabic') arP = b;
      // OCR misses the small pill words on the photo: they sit in one row, Both | Arabic | Translation.
      if (!b && arP) b = [arP[0] + (m === 'Both' ? -192 : 248), arP[1]];
      if (!b) { log(`?? ${phase} ${t}-mode-${m}: no pill`); continue; }
      await step(`${t}-mode-${m.toLowerCase()}`, 'tap', tap(...b), { wait: 2000 });
    }
    // Save -> "Saved to My hadiths", the button turns to Saved; the list has it; Save again takes it off.
    let w = await actFind(`${t}-actions`, ['Save']);
    const sv = find(w, 'Save', { ymin: 300 });
    if (sv) {
      await step(`${t}-save`, 'tap', tap(...sv), { wait: 400, uiWait: 1500 });
      const w2 = ocr(`${t}-save-toast`);
      check(`${t}-save-works`, !!(find(w2, 'Saved') || /Saved to My/i.test(w2.map((z) => z.t).join(' '))), 'Save -> Saved / "Saved to My hadiths"');
      await step(`${t}-mine`, 'route', route('#/hadith'), { wait: 3000 });
      const wm = ocr(`${t}-mine-list`);
      check(`${t}-mine-lists-it`, !/Tap Save on a hadith/i.test(wm.map((z) => z.t).join(' ')), 'My hadiths lists the saved hadith (not the empty line)');
      await step(`${t}-mine-back`, 'key', key('KEYCODE_BACK'), { wait: 2500 });
      w = await actFind(`${t}-actions-2`, ['Saved']);
      const un = find(w, 'Saved', { ymin: 300 });
      if (un) await step(`${t}-unsave`, 'tap', tap(...un), { wait: 1500 });
    } else check(`${t}-save-works`, false, 'no Save button on the hadith page');
    // Copy -> "Copied".
    if (!find(w, 'Copy', { ymin: 300 })) w = await actFind(`${t}-actions-3`, ['Copy']);
    const cp = find(w, 'Copy', { ymin: 300 });
    if (cp) { await step(`${t}-copy`, 'tap', tap(...cp), { wait: 300, uiWait: 1200 }); const wc = ocr(`${t}-copy-toast`); check(`${t}-copy-works`, !!find(wc, 'Copied'), 'Copy -> "Copied"'); if (find(wc, 'Copied')) await noteContinue(`${t}-copy-close`); /* else the next tap only closes the note (run 132) */ }
    else check(`${t}-copy-works`, false, 'no Copy button on the hadith page');
    // The Arabic original opens under its row.
    for (let i = 0; i < 4; i++) {
      const wa = ocr(`${t}-arabic-${i}`);
      const ao = wa.find((z) => z.t === 'Arabic' && wa.some((d) => d.t === 'original' && Math.abs(d.y - z.y) < 25));
      if (ao) { await step(`${t}-arabic-open`, 'tap', tap(ao.x, ao.y + ao.h / 2), { wait: 2000 }); swipe(540, 1700, 540, 1000, 600); await sleep(1500); shot(`${t}-arabic-shown`); break; }
      swipe(540, 1900, 540, 1000, 600); await sleep(1400);
    }
    for (let i = 0; i < 4; i++) swipe(540, 700, 540, 2100, 200);
    await sleep(1500);
  }
  // Share: the sheet, its options, Android's chooser and the picture it makes.
  const shareOnce = async (n, picks) => {
    shq(`adb shell run-as ${PKG} rm -f cache/hadith-${hdId}.png`);
    const w = await actFind(`${t}-${n}-page`, o.ar ? ['شارك'] : ['Share']);
    const sh = o.ar ? w.find((z) => /شارك|مشاركة/.test(z.t) && z.y > 300) : w.find((z) => z.t === 'Share' && z.y > 300);
    if (!sh) {
      if (!o.ar) { check(`${t}-${n}-share-button`, false, 'no Share button on the hadith page'); return; }
      // Arabic: OCR missed شارك; make the picture from the share code itself (the button is the same code as in English).
      log(`${t}: no Share read on the Arabic page; making the picture through the share code`);
      await step(`${t}-${n}-share-hook`, 'hook', hook('qa:hadith-share'), { wait: 5000, uiWait: 6000 });
      let made = 0; for (let i = 0; i < 5 && !made; i++) { made = pullCard(`${t}-${n}`); if (!made) await sleep(1500); }
      check(`${t}-${n}-image`, !!made, made ? `the hadith picture (cards/${t}-${n}.png): ${made}` : `no hadith-${hdId}.png in the app cache`);
      shot(`${t}-${n}-chooser`); await step(`${t}-${n}-chooser-back`, 'key', key('KEYCODE_BACK'), { wait: 2500 });
      if (!inApp()) await start(rate, 6000);
      return;
    }
    await step(`${t}-${n}-share`, 'tap', tap(sh.x + sh.w / 2, sh.y + sh.h / 2), { wait: 2500 });
    const ws = ocr(`${t}-${n}-sheet`);
    const sheetUp = o.ar ? ws.some((z) => /الحديث/.test(z.t)) && ws.some((z) => /هذا/.test(z.t)) : /Share this hadith/i.test(ws.map((z) => z.t).join(' '));
    check(`${t}-${n}-sheet-opens`, sheetUp, sheetUp ? 'Share -> the "Share this hadith" sheet' : 'Share tapped: no "Share this hadith" sheet (see shots)');
    if (!sheetUp) return;
    for (const pk of picks) { const b = find(ws, pk, { ymin: 1800 }); /* pills only: the preview picture above holds words like 'with' (run 100) */ if (b) await step(`${t}-${n}-pick-${norm(pk)}`, 'tap', tap(...b), { wait: 1500 }); else log(`?? ${phase} ${t}-${n}: no "${pk}" in the sheet`); }
    const sbw = ws.find((z) => z.y > 1900 && (o.ar ? /شارك/.test(z.t) : z.t === 'Share'));
    const sb = sbw ? [sbw.x + sbw.w / 2, sbw.y + sbw.h / 2] : greenBtn(`${t}-${n}-sheet-btn`, 1500, 2330, 'accent');
    if (!sb) { check(`${t}-${n}-share-made`, false, 'no Share button in the sheet'); await step(`${t}-${n}-close`, 'key', key('KEYCODE_BACK')); return; }
    await step(`${t}-${n}-sheet-share`, 'tap', tap(...sb), { wait: 5000, uiWait: 6000 });
    const focus = shq('adb shell dumpsys window | grep mCurrentFocus');
    check(`${t}-${n}-chooser`, /Chooser|Resolver|intentresolver|ShareSheet/i.test(focus), `Android's share sheet: ${focus.trim().slice(0, 140)}`);
    shot(`${t}-${n}-chooser`);
    let made = 0; for (let i = 0; i < 5 && !made; i++) { made = pullCard(`${t}-${n}`); if (!made) await sleep(1500); }
    check(`${t}-${n}-image`, !!made, made ? `the hadith picture (cards/${t}-${n}.png): ${made}` : `no hadith-${hdId}.png in the app cache after Share`);
    await step(`${t}-${n}-chooser-back`, 'key', key('KEYCODE_BACK'), { wait: 2500 });
    if (!inApp()) { log(`${t}: the app left after the chooser closed`); await start(rate, 6000); }
    // A note may follow a cancelled share ("Share canceled", run 98): note it and close it so Back tests the page.
    { const wn = ocr(`${t}-${n}-after-chooser`), nt = wn.filter((z) => z.y > 1800 && z.y < 2100).map((z) => z.t).join(' ');
      const cn = find(wn, 'CONTINUE', { ymin: 2050 }) || (/cancel|shared|copied|إلغاء|ألغ/i.test(nt) ? greenBtn(`${t}-${n}-note-btn`, 2100, 2340, 'accent') : null);
      if (cn) log(`${t}-${n}: note after the share sheet: "${nt}"`);
      if (cn) await step(`${t}-${n}-note-close`, 'tap', tap(...cn), { wait: 1500 }); }
    const hb = await run('location.hash');
    check(`${t}-${n}-back-on-hadith`, /#\/hadith\/\d+/.test(hb ?? ''), `after the share sheet: ${hb}`);
  };
  await shareOnce('both-link', o.full ? ['Both', 'With'] : []);
  if (o.full) { await shareOnce('ar-card', ['Arabic', 'Card']); await shareOnce('tr-card', ['Translation', 'Card']); }
  // Back -> Goals.
  await step(`${t}-back`, 'key', key('KEYCODE_BACK'), { wait: 2500 });
  const hg = inApp() ? await run('location.hash') : 'LEFT THE APP';
  check(`${t}-back-to-goals`, /goals/.test(hg ?? ''), `hadith + Back -> ${hg}`);
  if (!inApp()) await start(rate, 6000);
  // Warm: the card again from the same Goals (pieces already made), then the page's own < back.
  if (/goals/.test(hg ?? '')) {
    let cw2 = ocr(`${t}-warm-card`);
    if (!cw2.some((z) => (o.ar ? /اقرأ/.test(z.t) : z.t === 'Read') && z.y > 400)) { swipe(540, 1800, 540, 1300, 600); await sleep(1500); cw2 = ocr(`${t}-warm-card2`); }
    const ty2 = (cw2.find((z) => words0.ofday.test(z.t) && z.y > 250) ?? { y: 300 }).y;
    const rd2 = o.ar ? cw2.find((z) => /اقرأ|قراءة/.test(z.t) && z.y > ty2) : cw2.find((z) => z.t === 'Read' && z.y > ty2 && !cw2.some((d) => Math.abs(d.y - z.y) < 25 && d.x !== z.x && d.t.length > 2 && d.t !== 'Read'));
    if (rd2) {
      await step(`${t}-warm-open`, 'tap', tap(rd2.x + rd2.w / 2, rd2.y + rd2.h / 2), { wait: 3000 });
      const h2 = await run('location.hash');
      check(`${t}-warm-opens`, /#\/hadith\/\d+/.test(h2 ?? ''), `again from Goals -> ${h2} (show ${steps[steps.length - 1].showMs || '-'} ms)`);
      // the in-page back (top bar, left in English, right in Arabic)
      await step(`${t}-warm-back-button`, 'tap', tap(o.ar ? 1080 - BACK[0] : BACK[0], BACK[1]), { wait: 2500 });
      const h3 = inApp() ? await run('location.hash') : 'LEFT THE APP';
      check(`${t}-page-back-to-goals`, /goals/.test(h3 ?? ''), `the page's own back -> ${h3}`);
    } else log(`?? ${phase} ${t}-warm-card: no Read on the card after Back`);
  }
}
phase = 'hadith';
if (ONLY.includes(phase)) { await start(rate, 4000); await hadithRun('hd', { full: true }); }
phase = 'hadithoff';
if (ONLY.includes(phase)) {
  shq('adb shell cmd connectivity airplane-mode enable'); shq('adb shell svc wifi disable'); shq('adb shell svc data disable');
  await start(rate, 9000);
  await hadithRun('hdoff');
  shq('adb shell cmd connectivity airplane-mode disable'); shq('adb shell svc wifi enable'); shq('adb shell svc data enable'); await sleep(4000);
}
phase = 'hadithar';
if (ONLY.includes(phase)) {
  await start(rate, 3000);
  await run(`localStorage.setItem('uiLang', 'ar')`); await sleep(9000);
  await start(rate, 12000);
  globalThis.OCR_LANG = 'ara+eng';
  await hadithRun('hdar', { ar: true });
  globalThis.OCR_LANG = '';
  await run(`localStorage.setItem('uiLang', 'en')`); await sleep(9000);
}

// 8b. App-open popups (owner 7 Dec): with the gift calendar and the Ramadan teaser both due, only one at a time:
// the calendar first, the teaser only after it closes and the screen is quiet again.
phase = 'popups';
if (ONLY.includes(phase)) {
  // Both pop up by themselves once (calendar: once a day, weekGiftPopped; teaser: once a year, seasonTeaserYear), and both sync
  // to the account: make them due again, newer than the synced rows, then a cold start (owner 7 Dec).
  const keys = `JSON.stringify({ weekGiftPopped: localStorage.weekGiftPopped ?? null, seasonTeaserYear: localStorage.seasonTeaserYear ?? null, weekGift: localStorage.weekGift ?? null })`;
  log(`popups state before: ${await run(keys)}`);
  await run(`localStorage.removeItem('weekGiftPopped'); localStorage.removeItem('seasonTeaserYear')`);
  await sleep(9000);
  await start(rate, 2000);
  log(`popups state after restart: ${await run(keys)}`);
  await step('popups-goals', 'route', route('#/goals'), { wait: 500 });
  const seen = []; let closedAt = null;
  const t0 = Date.now();
  for (let i = 0; i < 24 && !over(); i++) {
    await sleep(1200);
    const f = shot(`popups-t${i}`); const w = ocr(`popups-t${i}`, f);
    const seven = calPop(w); const ram = find(w, 'Ramadan');
    seen.push({ i, s: Math.round((Date.now() - t0) / 1000), gifts: !!seven, ramadan: !!ram });
    const later = find(w, 'Later', { ymin: 1500 });
    if (ram && later && seen.filter((x) => x.ramadan).length === 2) shq(`adb shell input tap ${later[0]} ${later[1]}`);
    if (seven && closedAt == null && seen.filter((x) => x.gifts).length >= 2) { shq(`adb shell input tap 964 ${Math.max(150, Math.round(seven[1] - 124))}`); closedAt = seen.length; }
    if (closedAt != null && ram && i > closedAt + 1) break;
  }
  log(`popups timeline ${JSON.stringify(seen)}`);
  log(`popups state at the end: ${await run(keys)}`);
  fs.writeFileSync(`${OUT}/popups.json`, JSON.stringify({ seen, closedAt }, null, 1));
  const both = seen.filter((x) => x.gifts && x.ramadan);
  check('popups-one-at-a-time', !both.length, both.length ? `gift calendar and Ramadan teaser on screen together at ${both.map((x) => x.s + ' s').join(', ')}` : 'never both on screen');
  const firstG = seen.find((x) => x.gifts), firstR = seen.find((x) => x.ramadan);
  check('popups-gifts-first', !!firstG && (!firstR || firstR.i > firstG.i), firstG ? `gift calendar at ${firstG.s} s, Ramadan teaser ${firstR ? 'at ' + firstR.s + ' s' : 'not seen'}` : 'no gift calendar seen');
  if (closedAt != null) check('popups-ramadan-after-close', !!seen.slice(closedAt).find((x) => x.ramadan), seen.slice(closedAt).find((x) => x.ramadan) ? 'the teaser came after the calendar closed' : 'no Ramadan teaser after the calendar closed (not due?)');
}

phase = 'welcome';
if (!ONLY.length || ONLY.includes(phase)) {
  // A timeline: every ~1 s, is the welcome up (its purple), is a lit white Continue there, has the first pull finished?
  // While the pull runs, a lit Continue is tapped once: the welcome must stay (Continue dead until the pull is done).
  const purple = (f) => Number(shq(`python3 -c "import numpy as n;from PIL import Image as I;a=n.asarray(I.open('${f}').convert('RGB'),dtype=n.int16);m=a[600:1400,100:980];r,g,b=m[...,0],m[...,1],m[...,2];print(round(float(((b>r+30)&(b>g+60)&(r>50)).mean()),2))"`)) > 0.35;
  const wbNow = async () => { try { return JSON.parse(await run(`(() => { const w = window.__wb || {}; const e = w.ev || []; const i = e.findIndex((x) => x[2] === true); const d = i < 0 ? null : e.slice(i + 1).find((x) => x[2] === false); return JSON.stringify({ ms: Math.round(performance.now() - (w.t0 || 0)), pulled: d ? d[0] : null }); })()`)); } catch { return { ms: null, pulled: null }; } };
  const tl = []; let earlyTap = null, stayed = null, waitWords = null;
  await step('welcome-goals', 'route', route('#/goals'), { wait: 1500 });
  await clearPopups('welcome-clear');
  await step('welcome-back', 'hook', async () => {
    hook('qa:welcome-back')();
    for (let i = 0; i < 16; i++) {
      await sleep(700);
      const f = shot(`welcome-t${i}`); const st = await wbNow(); const up = purple(f);
      const btn = up ? greenBtn(`welcome-t${i}-btn`, 1700, 2340, 'white') : null;
      tl.push({ i, ms: st.ms, welcome: up, continueLit: !!btn, pulled: st.pulled });
      if (up && st.pulled == null && !waitWords) waitWords = ocr(`welcome-t${i}`, f);
      if (up && btn && st.pulled == null && !earlyTap) { shq(`adb shell input tap ${btn[0]} ${btn[1]}`); earlyTap = st.ms; await sleep(1500); stayed = purple(shot('welcome-wait-after-tap')); }
      if (up && st.pulled != null && i > 2) break;
    }
    return { hook: 'qa:welcome-back', timeline: tl.length };
  }, { wait: 1000, uiWait: 500 });
  log(`welcome timeline ${JSON.stringify(tl)}`);
  const wb = await run('JSON.stringify({ ev: (window.__wb || {}).ev, docs: window.__qaDocs, t0: (window.__wb || {}).t0, calls: (window.__calls || []).filter((c) => c[2] >= ((window.__wb || {}).t0 || 0)).map((c) => [c[0], c[1], Math.round(c[2] - window.__wb.t0)]).slice(0, 40) })');
  fs.writeFileSync(`${OUT}/welcome.json`, JSON.stringify({ timeline: tl, earlyTap, stayed, raw: (() => { try { return JSON.parse(wb); } catch { return null; } })() }, null, 1));
  let pushAt = null; const pulled = tl.map((x) => x.pulled).find((x) => x != null) ?? null;
  try { const j = JSON.parse(wb); const p = (j.docs || []).find((x) => x[0] === 'push'); pushAt = p ? Math.round(p[1] - j.t0) : null; } catch { /* none */ }
  const firstUp = tl.find((x) => x.welcome);
  check('welcome-shows', !!firstUp, firstUp ? `the welcome is up ${firstUp.ms} ms after the sign-in round began` : 'no welcome on screen within the timeline');
  check('welcome-ready-after-pull', pulled != null && (pushAt == null || pulled <= pushAt + 300), `first pull done at ${pulled} ms; the push (8 s) started at ${pushAt} ms (pull 2 x 3 s)`);
  const litEarly = tl.filter((x) => x.welcome && x.continueLit && x.pulled == null);
  check('welcome-continue-dead-while-waiting', earlyTap == null || stayed === true, earlyTap == null ? 'Continue was not lit while the pull ran' : (stayed ? `Continue lit at ${earlyTap} ms (pull not done) but a tap kept the welcome` : `Continue lit and tapped at ${earlyTap} ms, before the pull finished: the welcome closed`));
  if (waitWords) check('welcome-waiting-says-so', !!(find(waitWords, 'Bringing') || find(waitWords, 'progress')), `while the pull ran: ${litEarly.length ? 'Continue lit, ' : ''}"Bringing your progress" ${find(waitWords, 'Bringing') ? 'shown' : 'not shown'}`);
  await run('window.__qaDelay = null');
  await sleep(2500);
  { const f = shot('welcome-ready'); const wbtn = purple(f) ? greenBtn('welcome-ready-btn', 1700, 2340, 'white') : null;
    check('welcome-continue-unlocked', !purple(f) || !!wbtn, wbtn ? 'after the pull: Continue lit' : (purple(f) ? 'after the pull: the welcome is up without a lit Continue' : 'the welcome had already closed'));
    if (wbtn) await step('welcome-continue', 'tap', tap(...wbtn), { wait: 3000 });
    if (wbtn) check('welcome-continue-closes', !purple(shot('welcome-after-continue')), 'Continue after the pull closes the welcome'); }
}

// 9. Moments: a chest opened by a tap, the duel, a second chest in the same session, streak, gift calendar.
// 10. Mushaf while listening: tab bar stays, a page tap hides / shows both bars together, media notification, away bar.
// 10a. Read cold, the reader first (20141e62): 10 taps on the page at 6x (single, fast doubles, one mid page turn);
// the title bar and the tab bar must come and go together every time (bars.py compares the bands).
phase = 'reader';
if (!ONLY.length || ONLY.includes(phase)) {
  await start(rate, 15000);
  log(`reader cold hash: ${await run('location.hash')}`);
  const seq = [], mom = [], P = '540 1250';
  // A reward moment can play over the reader on its own (about 20 s after a start): shots under one don't count.
  const momentOn = () => run(`(() => { const t = performance.now(); return (window.__calls || []).some((c) => c[0] === 'Moment' && c[1] === 'play' && t - c[2] < 12000); })()`);
  const snap = async (label) => { await sleep(2200); mom.push(!!(await momentOn())); seq.push(shot(`reader-${String(seq.length).padStart(2, '0')}-${label}${mom[mom.length - 1] ? '-moment' : ''}`)); };
  const r = recStart('reader-taps');
  await sleep(1500);
  await snap('start');
  shq(`adb shell input tap ${P}`); await snap('tap1');
  shq(`adb shell input tap ${P}`); await snap('tap2');
  shq(`adb shell "input tap ${P} & sleep 0.12; input tap ${P}"`); await snap('double1');
  shq(`adb shell input tap ${P}`); await snap('tap3');
  shq(`adb shell "input tap ${P} & sleep 0.12; input tap ${P}"`); await snap('double2');
  shq(`adb shell "input swipe 950 1250 150 1250 500 & sleep 0.2; input tap ${P}"`); await snap('mid-swipe');
  shq(`adb shell input tap ${P}`); await snap('after-swipe');
  shq(`adb shell input tap ${P}`); await snap('tap4');
  await recStop(r);
  const res = shq(`python3 ${new URL('.', import.meta.url).pathname}bars.py ${Math.round(TAB.read[1])} ${seq.join(' ')}`);
  fs.writeFileSync(`${OUT}/reader-bars.json`, res || 'null');
  let j = null; try { j = JSON.parse(res); } catch { /* none */ }
  const ok = !!j && j.firstTapToggles && j.rows.every((x, i) => mom[i] || x.together);
  check('reader-no-moment-while-tapping', !mom.some(Boolean), `a reward moment played during the taps: ${mom.map((m) => (m ? 'M' : '.')).join('')}`);
  check('reader-bars-together', ok, j ? `first tap toggles both: ${j.firstTapToggles}; per shot top/bottom: ${j.rows.map((x, i) => `${x.top}${x.bottom}${mom[i] ? '(moment)' : ''}`).join(' ')}` : 'bars.py failed');
  // The same while listening: four taps with the recitation playing.
  await run(`globalThis.__check.run('qa:play')`); await sleep(7000);
  const seq2 = [];
  const snap2 = async (label) => { await sleep(2200); seq2.push(shot(`reader-play-${seq2.length}-${label}`)); };
  const r2 = recStart('reader-taps-playing');
  await sleep(1200); await snap2('start');
  for (const k of ['tap1', 'tap2', 'tap3', 'tap4']) { shq(`adb shell input tap ${P}`); await snap2(k); }
  await recStop(r2);
  const res2 = shq(`python3 ${new URL('.', import.meta.url).pathname}bars.py ${Math.round(TAB.read[1])} ${seq2.join(' ')}`);
  let j2 = null; try { j2 = JSON.parse(res2); } catch { /* none */ }
  check('reader-bars-together-playing', !!j2 && j2.allTogether && j2.firstTapToggles, j2 ? `listening: first tap toggles both: ${j2.firstTapToggles}; per shot top/bottom: ${j2.rows.map((x) => `${x.top}${x.bottom}`).join(' ')}` : 'bars.py failed');
  await run(`globalThis.__check.run('qa:stop')`);
}

// 10b. The media card follows the theme (20141e62): play, the shade; another theme; day; night with a third theme.
phase = 'mediatheme';
if (!ONLY.length || ONLY.includes(phase)) {
  const shade = async (name) => { shq('adb shell cmd statusbar expand-notifications'); await sleep(2500); shot(name); shq('adb shell cmd statusbar collapse'); await sleep(1200); };
  await step('mt-play', 'hook', hook('qa:play'), { wait: 6000 });
  await shade('media-theme-1-default-dark');
  await run(`globalThis.__check.run('qa:theme-gold')`); await sleep(5000); await shade('media-theme-2-gold-dark');
  // Day/night while the app runs (f58dee48: the activity is recreated in place on the same hash): re-attach after each.
  const mode = async (m, name) => {
    const h0 = await run('location.hash');
    void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: '${m}', hash: location.hash })`);
    await sleep(7000); await attach(rate); await run(HOOK); await sleep(1500);
    shot(`app-${name}`); const h1 = await run('location.hash');
    check(`appearance-${m}-same-place`, h1 === h0, `${m}: ${h0} -> ${h1}`);
  };
  await mode('light', 'gold-light'); await shade('media-theme-3-gold-light');
  await mode('system', 'gold-system'); await shade('media-theme-3b-gold-system');
  await mode('dark', 'gold-dark');
  await run(`globalThis.__check.run('qa:theme-ocean')`); await sleep(5000); await shade('media-theme-4-ocean-dark');
  await run(`globalThis.__check.run('qa:theme-default')`); await sleep(3000);
  await mode('light', 'default-light'); await shade('media-theme-5-default-light');
  await mode('dark', 'default-dark');
}

// 10c. Room > Decorate (77b49373): the first try-on of a piece in each place swaps in place, the room never blanks,
// also after scrolling the list. Pieces are found by their price chips (numbers) in the sheet.
const DIR = new URL('.', import.meta.url).pathname;
const lum = (...f) => { try { return JSON.parse(shq(`python3 ${DIR}lum.py ${f.join(' ')}`)); } catch { return []; } };
phase = 'decor';
if (!ONLY.length || ONLY.includes(phase)) {
  await run(`localStorage.setItem('rankFigure', '02011010001000')`); await sleep(9000);
  await start(rate, 10000);
  await step('room-open', 'route', route('#/me/room'), { wait: 4500 });
  for (const [name, words] of [['wall', ['Wall']], ['floor', ['Floor']], ['view', ['Window', 'view']], ['rug', ['Rug']], ['seat', ['Seating']]]) {
    let w = ocr(`room-dock-${name}`);
    let at = null; for (const x of words) { at = find(w, x, { ymin: 1300 }); if (at) break; }
    if (!at) { swipe(900, 2000, 200, 2000, 500); await sleep(1200); w = ocr(`room-dock-${name}-2`); for (const x of words) { at = find(w, x, { ymin: 1300 }); if (at) break; } }
    if (!at) { steps.push({ name: `room-place-${name}`, phase, kind: 'missing', want: words }); save(); continue; }
    await step(`room-place-${name}`, 'tap', tap(at[0], at[1]), { wait: 3000 });
    const ws = ocr(`room-sheet-${name}`).filter((x) => x.y > 1100 && /^\d{2,4}$/.test(x.t)).sort((a, b) => a.y - b.y || a.x - b.x);
    let n = 0;
    for (const p of ws.slice(0, 6)) {
      if (n >= 2) break;
      await step(`room-try-${name}-${++n}`, 'tap', tap(p.x + p.w / 2, p.y - 70), { wait: 2500 });
    }
    if (ws.length) { // after scrolling the list
      swipe(900, Math.round(ws[0].y - 60), 200, Math.round(ws[0].y - 60), 500); await sleep(1500);
      const w3 = ocr(`room-sheet-${name}-scrolled`).filter((x) => x.y > 1100 && /^\d{2,4}$/.test(x.t));
      if (w3[1]) await step(`room-try-${name}-scrolled`, 'tap', tap(w3[1].x + w3[1].w / 2, w3[1].y - 70), { wait: 2500 });
    }
    await step(`room-place-${name}-close`, 'key', key('KEYCODE_BACK'), { wait: 1500 });
  }
}

// 10d. Dress up > Personality (77b49373): each one tapped, no dim, the list scrolls at once; the wardrobe's chips.
phase = 'builder';
if (!ONLY.length || ONLY.includes(phase)) {
  // The builder now opens from the wardrobe's own button ("Change clothes" / "Dress up").
  await step('builder-room', 'route', route('#/me/wardrobe'), { wait: 3500 });
  let bOpen = await tapText('builder-open', ['Dress', 'DRESS', 'Change', 'clothes'], { ymin: 900, wait: 4000 });
  if (!bOpen) { const bb = greenBtn('builder-btn', 900, 1800, 'accent'); if (bb) { await step('builder-open-btn', 'tap', tap(...bb), { wait: 4000 }); bOpen = true; } }
  if (bOpen) {
    let w = ocr('builder-tabs'), at = find(w, 'Personality');
    for (let k = 0; !at && k < 6; k++) {
      const strip = find(w, 'Who') || find(w, 'Skin') || find(w, 'Hair') || find(w, 'Pose') || find(w, 'Outfit');
      if (!strip) break;
      swipe(950, Math.round(strip[1]), 150, Math.round(strip[1]), 400); await sleep(1300);
      w = ocr(`builder-tabs-${k}`); at = find(w, 'Personality');
    }
    if (at) {
      await step('builder-persona', 'tap', tap(at[0], at[1]), { wait: 2500 });
      for (const p of ['Calm', 'Cheerful', 'Thoughtful', 'Playful']) {
        const before = shot(`persona-${p}-before`);
        const pw = ocr(`persona-${p}`), pa = find(pw, p, { ymin: 300 });
        if (!pa) { steps.push({ name: `persona-${p}`, phase, kind: 'missing', want: [p] }); save(); continue; }
        await step(`persona-${p}`, 'tap', tap(pa[0], pa[1]), { wait: 1500 });
        const after = shot(`persona-${p}-after`);
        swipe(540, 1900, 540, 1200, 400); await sleep(900);
        const scrolled = shot(`persona-${p}-scrolled`);
        swipe(540, 1100, 540, 1900, 300); await sleep(700);
        const [b, a, s] = lum(before, after, scrolled);
        check(`persona-${p}-no-dim`, b != null && a != null && a > b * 0.85, `brightness before ${b}, after the tap ${a}`);
        const d = shq(`python3 -c "import numpy as n;from PIL import Image as I;a=n.asarray(I.open('${after}').convert('L'),dtype=n.int16);b=n.asarray(I.open('${scrolled}').convert('L'),dtype=n.int16);print(round(float(n.abs(a[300:-200]-b[300:-200]).mean()),1))"`);
        check(`persona-${p}-scrolls`, Number(d) > 3, `screen change after a swipe right after the tap: ${d}`);
      }
    } else steps.push({ name: 'builder-persona', phase, kind: 'missing', want: ['Personality'] });
    save();
    const ww = ocr('builder-tabs-wardrobe'); let wa = find(ww, 'Wardrobe');
    for (let k = 0; !wa && k < 6; k++) { const strip = find(ww, 'Personality') || find(ww, 'Pose') || find(ww, 'Who'); if (!strip) break; swipe(150, Math.round(strip[1]), 950, Math.round(strip[1]), 400); await sleep(1300); wa = find(ocr(`builder-tabs-w${k}`), 'Wardrobe'); }
    if (wa) {
      await step('builder-wardrobe', 'tap', tap(wa[0], wa[1]), { wait: 2500 });
      for (let i = 1; i <= 3; i++) { swipe(540, 1900, 540, 1100, 600); await sleep(1500); shot(`builder-wardrobe-${i}`); }
    } else { steps.push({ name: 'builder-wardrobe', phase, kind: 'missing', want: ['Wardrobe'] }); save(); }
    await step('builder-close', 'key', key('KEYCODE_BACK'), { wait: 2000 });
  }
  // The picked personality at rest and its move every 14-22 s: 25 s on the path, in the room, Goals and Me.
  await step('persona-path', 'tap', tab('learn'), { wait: 25000 });
  await step('persona-room', 'route', route('#/me/room'), { wait: 25000 });
  await step('persona-goals', 'tap', tab('goals'), { wait: 25000 });
  await step('persona-me', 'tap', tab('me'), { wait: 25000 });
}

phase = 'mushaf';
await step('mushaf-open', 'route', route('#/s/2'), { wait: 4000 });
await step('mushaf-play', 'hook', hook('qa:play'), { wait: 6000 });
await step('mushaf-tap-hide', 'tap', tap(540, 1250), { wait: 2000 });
await step('mushaf-tap-show', 'tap', tap(540, 1250), { wait: 2000 });
if (!ONLY.length || ONLY.includes(phase)) {
  shq('adb shell cmd statusbar expand-notifications'); await sleep(2500); shot('media-card-no-character'); shq('adb shell cmd statusbar collapse'); await sleep(1500);
}
await step('player-away-goals', 'tap', tab('goals'), { wait: 2500 });
await tapText('back-to-recitation', ['recitation', 'Back', 'Return', 'page'], { ymin: 1500 });
// The media card with the user's own character as its cover (92cc2477): a character saved, the app started again, Listen.
if (!ONLY.length || ONLY.includes(phase)) {
  log(`character before: ${await run(`localStorage.getItem('rankFigure')`)}`);
  await run(`localStorage.setItem('rankFigure', '02011010001000')`); await sleep(9000);
  await start(rate, 10000);
  await step('media-play-with-character', 'hook', hook('qa:play'), { wait: 7000 });
  shq('adb shell cmd statusbar expand-notifications'); await sleep(2500); shot('media-card-with-character'); shq('adb shell cmd statusbar collapse'); await sleep(1500);
  log(`character after: ${await run(`localStorage.getItem('rankFigure')`)}`);
}

// 11. Offline: a fresh start with no network, every main tab.
phase = 'offline';
if (!ONLY.length || ONLY.includes(phase)) {
  shq('adb shell cmd connectivity airplane-mode enable'); shq('adb shell svc wifi disable'); shq('adb shell svc data disable');
  shq(`adb shell am force-stop ${PKG}`); await sleep(3000);
  cur = 'offline-cold-start';
  const r = recStart(cur); await sleep(1600);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await attach(rate); await run(HOOK); await sleep(9000); unblock(); await recStop(r); shot(cur);
  steps.push({ name: cur, phase, kind: 'launch', rate }); save();
  for (const t of ORDER) await step(`offline-tab-${t}`, 'tap', tab(t));
  await step('offline-news', 'route', route('#/news'));
  await step('offline-shop', 'hook', hook('sheet:shop'));
  await step('offline-shop-back', 'key', key('KEYCODE_BACK'));
  shq('adb shell cmd connectivity airplane-mode disable'); shq('adb shell svc wifi enable'); shq('adb shell svc data enable'); await sleep(4000);
}

// 12. 12x CPU: a fresh start and every tab cold.
phase = 'x12';
if (!ONLY.length || ONLY.includes(phase)) {
  shq(`adb shell am force-stop ${PKG}`); await sleep(3000);
  cur = 'x12-cold-start';
  const r = recStart(cur); await sleep(1600);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await attach(12); await run(HOOK); await sleep(10000); await recStop(r); shot(cur);
  steps.push({ name: cur, phase, kind: 'launch', rate: 12 }); save();
  for (const t of ORDER) await step(`x12-tab-${t}`, 'tap', tab(t));
  await step('x12-shop', 'hook', hook('sheet:shop'));
  await step('x12-shop-back', 'tap', tap(...BACK));
  rate = RATE;
}

// 12b. Lite mode (old-phone mode on): a fresh start, every tab, the path, a chest.
phase = 'lite';
if (!ONLY.length || ONLY.includes(phase)) {
  await run(`localStorage.setItem('liteMode', 'on')`); await sleep(9000);
  shq(`adb shell am force-stop ${PKG}`); await sleep(3000);
  cur = 'lite-cold-start';
  const r = recStart(cur); await sleep(1600);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await attach(rate); await run(HOOK); await sleep(9000); unblock(); await recStop(r); shot(cur);
  steps.push({ name: cur, phase, kind: 'launch', rate }); save();
  for (const t of ORDER) await step(`lite-tab-${t}`, 'tap', tab(t));
  await step('lite-path', 'tap', tab('learn'));
  await step('lite-path-scroll', 'swipe', async () => { for (let i = 0; i < 5; i++) { swipe(540, 1900, 540, 1150, 700); await sleep(1300); } return {}; }, { wait: 1000 });
  await step('lite-chest', 'hook', hook('moment:chest'), { wait: 1500 });
  await step('lite-chest-tap', 'tap', tap(540, 1300), { wait: 4000 });
  await run(`localStorage.setItem('liteMode', 'off')`); await sleep(9000);
}

// 13. Arabic: every main screen (cut text is logged by the kit: logcat NativeUiCheck "cut").
phase = 'arabic';
if (!ONLY.length || ONLY.includes(phase)) {
  await start(rate, 3000);
  await run(`localStorage.setItem('uiLang', 'ar')`); await sleep(9000);
  await start(rate, 20000);
  for (const [n, h] of [['goals', '#/goals'], ['learn', '#/learn'], ['ranks', '#/ranks'], ['me', '#/me'], ['news', '#/news'], ['notifications', '#/notifications'], ['read', '#/s/2'], ['room', '#/me/room'], ['wardrobe', '#/me/wardrobe'], ['streak', '#/me/streak'], ['stats', '#/me/stats'], ['level', '#/me/level'], ['badges', '#/me/badges'], ['path', '#/learn']]) await step(`ar-${n}`, 'route', route(h));
  await step('ar-shop', 'hook', hook('sheet:shop'));
  await step('ar-note', 'hook', hook('qa:toast'));
  await run(`localStorage.setItem('uiLang', 'en')`); await sleep(9000);
}

fs.writeFileSync(`${OUT}/vibrations.txt`, shq('adb shell dumpsys vibrator_manager'));
// Moments near the end: the emulator's software GPU went down at native moments (runs 19, 22, 28).
phase = 'moments';
log(`state before moments: ${await run(flagState)}`);
if (!ONLY.length || ONLY.includes(phase)) await start(rate, 12000);
await step('goals-before-moments', 'tap', tab('goals'));
async function chest(name) {
  await step(`${name}-show`, 'hook', hook('moment:chest'), { wait: 6000 });
  if (ONLY.length && !ONLY.includes(phase)) return;
  // Cold sheet-path chest at 6x: the character and "Tap the chest" line can arrive 3-4 s in (moments thread 8 Dec): look to +8 s.
  await sleep(1500); shot(`${name}-show-8s`);
  const w = ocr(`${name}-hint`), at = find(w, 'chest') || find(w, 'tapping') || find(w, 'Keep') || find(w, 'Tap');
  const y = at ? Math.max(450, Math.round(at[1] - 540)) : 830;
  await step(`${name}-taps`, 'tap', async () => { for (let i = 0; i < 6; i++) { shq(`adb shell input tap 540 ${y}`); await sleep(300); } return { x: 540, y }; }, { wait: 6000 });
  // Moments thread 8 Dec: prize cards, title and Alhamdulillah within about 6 s of the taps.
  const done = await tapText(`${name}-continue`, ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah']);
  check(`${name}-ends-in-6s`, !!done, done ? 'the closing button was up 6 s after the taps' : 'no Continue/Alhamdulillah 6 s after the taps');
  if (!done) await noteContinue(`${name}-continue-btn`);
}
// Every other moment first: opening a chest crashed the emulator's graphics process in runs 19 and 22, so chests go last.
await step('duel-sheet', 'hook', hook('sheet:duel'), { wait: 3000 });
if (!ONLY.length || ONLY.includes(phase)) { swipe(540, 1900, 540, 1100); await sleep(1500); shot('duel-sheet-scrolled'); swipe(540, 900, 540, 2000, 300); await sleep(800); }
await questNav('duel-quest', async () => { await step('duel-reopen', 'hook', hook('sheet:duel'), { wait: 2500 }); });
await step('duel-close', 'key', key('KEYCODE_BACK'));
await step('streak-moment', 'hook', hook('moment:streak'), { wait: 4000 });
await noteContinue('streak-close');
await step('gift-calendar', 'hook', hook('sheet:week-gifts'), { wait: 3000 });
await step('gift-calendar-close', 'key', key('KEYCODE_BACK'));
await step('harvest-moment', 'hook', hook('qa:harvest'), { wait: 5000 });
await tapText('harvest-continue', ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM']);
await step('medal-moment', 'hook', hook('moment:medal'), { wait: 4000 });
await noteContinue('medal-close');
await step('streak-moment-2', 'hook', hook('moment:streak'), { wait: 4000 });
await noteContinue('streak-close-2');


// 9a. Full pages with the player up (frame thread 8 Dec, Marwan's phone): the rival page opened from a scrolled Goals
// (both characters inside their circles, never over the score), and no tab bar or player bar over any full page.
// bars(name): the player bar's reciter line (OCR "Alaf..."/"Al-...") and the tab bar's lit tab (orange) at the bottom.
function bars(name) {
  const f = shot(name);
  const orange = Number(shq(`python3 -c "import numpy as n;from PIL import Image as I;a=n.asarray(I.open('${f}').convert('RGB'),dtype=n.int16);b=a[-240:-100];r,g,c=b[...,0],b[...,1],b[...,2];print(int(((r>200)&(g>110)&(g<190)&(c<90)).sum()))"`) || 0);
  const w = ocr(`${name}-bars`, f);
  const player = w.some((z) => z.y > 1850 && z.y < 2200 && /^Alaf|^Al-\.\.\.|^Al-…/.test(z.t));
  return { tabs: orange > 250, player, orange, w };
}
async function fullPage(name, open, back = key('KEYCODE_BACK')) {
  await step(name, 'route', open, { wait: 3500 });
  const b = bars(`${name}-bottom`);
  check(`${name}-no-bars`, !b.tabs && !b.player, `${b.player ? 'PLAYER BAR over the page' : 'no player bar'}, ${b.tabs ? `TAB BAR over the page (${b.orange} lit px)` : 'no tab bar'}`);
  if (back) await step(`${name}-back`, 'key', back, { wait: 2000 });
}
phase = 'rival';
if (ONLY.includes(phase)) {
  await start(rate, 3000);
  await run(`globalThis.__check && globalThis.__check.run('figure')`); await sleep(9000); // the player's own character
  await start(rate, 8000);
  await step('rv-player', 'hook', hook('qa:play'), { wait: 6000 });
  await clearPopups('rv-clear0');
  // qa:play opens the reader (its bars hidden, no tab bar): go to Goals by its address.
  await step('rv-goals', 'route', route('#/goals'), { wait: 3000 });
  await clearPopups('rv-clear');
  const b0 = bars('rv-goals-bars');
  check('rv-goals-has-bars', b0.tabs, `Goals itself shows its tab bar (${b0.orange} lit px; the check's own sanity) and ${b0.player ? 'the player bar' : 'no player bar'}`);
  let rc = null, pops = 0;
  swipe(540, 1900, 540, 1300, 500); await sleep(1200);
  for (let i = 0; i < 6 && !rc; i++) {
    const w = ocr(`rv-find-${i}`);
    if (pops < 3 && await popupIn(w, `rv-find-pop${i}`)) { pops++; i--; continue; }
    const r = w.find((z) => z.t === 'rival' && z.y > 250 && z.y < 1900);
    if (r) rc = [540, Math.min(2000, r.y + 260)]; else { swipe(540, 1900, 540, 1100, 500); await sleep(1300); }
  }
  if (!rc) check('rv-card', false, 'no "This week\'s rival" card found on Goals');
  else {
    await step('rv-open', 'tap', tap(...rc), { wait: 3500 });
    const b = bars('rv-page-bottom');
    check('rv-page-no-bars', !b.tabs && !b.player, `rival page: ${b.player ? 'PLAYER BAR over it' : 'no player bar'}, ${b.tabs ? `TAB BAR over it (${b.orange} lit px)` : 'no tab bar'}`);
    for (let i = 1; i <= 3; i++) { swipe(540, 1900, 540, 1000, 600); await sleep(1500); shot(`rv-page-${i}`); }
    for (let i = 0; i < 3; i++) swipe(540, 700, 540, 2100, 200);
    await sleep(1500); shot('rv-page-top-again');
    await step('rv-back', 'key', key('KEYCODE_BACK'), { wait: 2500 });
    const h = inApp() ? await run('location.hash') : 'LEFT THE APP';
    check('rv-back-to-goals', /goals/.test(h ?? ''), `rival page + Back -> ${h}`);
    if (!inApp()) await start(rate, 6000);
  }
  // Other full pages with the player still up.
  await run(`globalThis.__check && globalThis.__check.run('qa:hadith-id')`); await sleep(2500);
  const hid = await run('window.__hdDay');
  for (const [n, r] of [['fp-news', '#/news'], ['fp-notifications', '#/notifications'], ['fp-room', '#/me/room'], ['fp-wardrobe', '#/me/wardrobe'], ['fp-hadith', hid ? `#/hadith/${hid}` : ''], ['fp-myhadiths', '#/hadith']]) {
    if (!r || over()) continue;
    await fullPage(n, route(r));
  }
  await fullPage('fp-shop', hook('sheet:shop'));
  await fullPage('fp-duel-hook', hook('sheet:duel'));
  // From Read (frame thread 8 Dec, 0c48fad3): the rival page and the Shop over the reader, its bars up and then hidden:
  // no reader bar (title, Listen/Memorise, stats), no tab or player bar, no Quran text through the page.
  for (const up of [true, false]) {
    const tg = up ? 'up' : 'hidden';
    await step(`rd-${tg}-read`, 'route', route('#/s/1'), { wait: 3500 });
    if (barsUp() !== up) { shq('adb shell input tap 540 1250'); await sleep(2000); }
    shot(`rd-${tg}-reader`);
    for (const [n, hk] of [['rival', 'sheet:duel'], ['shop', 'sheet:shop']]) {
      const nm = `rd-${tg}-${n}`;
      await step(nm, 'hook', hook(hk), { wait: 3500 });
      const b = bars(`${nm}-bottom`);
      const rb = b.w.filter((z) => z.y < 700 && /^(Listen|Memorise|Juz|Al-Faatiha)$/.test(z.t)).map((z) => z.t);
      check(`${nm}-clean`, !b.tabs && !b.player && !rb.length, `${n} over Read (bars ${tg}): ${rb.length ? 'READER BAR (' + rb.join(' ') + ')' : 'no reader bar'}, ${b.player ? 'PLAYER BAR' : 'no player bar'}, ${b.tabs ? 'TAB BAR' : 'no tab bar'}`);
      await step(`${nm}-back`, 'key', key('KEYCODE_BACK'), { wait: 2500 });
      if (!inApp()) await start(rate, 6000);
    }
  }
}

// 9c. Insets (frame thread 8 Dec): a tall notch (cutout emulation) and gesture navigation. No screen, sheet, moment or
// overlay may draw under the status bar / notch or behind the gesture bar. Shots of each for review.
phase = 'insets';
if (ONLY.includes(phase)) {
  shq('adb shell cmd overlay enable com.android.internal.systemui.navbar.gestural');
  shq('adb root'); shq('adb wait-for-device', 60000); await sleep(3000);
  shq('adb shell cmd overlay enable-exclusive --category com.android.internal.display.cutout.emulation.tall');
  // The cutout only applies once the framework restarts (run 85: overlay on, status bar unchanged).
  shq('adb shell stop'); await sleep(3000); shq('adb shell start');
  for (let i = 0; i < 60 && shq('adb shell getprop sys.boot_completed').trim() !== '1'; i++) await sleep(2000);
  await sleep(20000);
  shq('adb shell input keyevent KEYCODE_WAKEUP'); shq('adb shell wm dismiss-keyguard');
  shot('in-launcher');
  log(`insets: ${shq('adb shell dumpsys window').split('\n').filter((l) => /DisplayCutout\{|cutout=|mStableInsets|statusBars/i.test(l)).slice(0, 3).join(' | ').slice(0, 400)}`);
  log(`insets overlays: ${shq('adb shell cmd overlay list').split('\n').filter((l) => /cutout|navbar/.test(l) && /\[x\]/.test(l)).join(' | ')}`);
  log(`insets cutout: ${shq('adb shell dumpsys window displays').split('\n').filter((l) => /cutout/i.test(l)).slice(0, 2).join(' | ').slice(0, 300)}`);
  await start(rate, 9000);
  await clearPopups('in-clear');
  for (const t of ['goals', 'learn', 'ranks', 'me', 'read']) await step(`in-tab-${t}`, 'tap', tab(t), { wait: 2500 });
  await step('in-read-bars', 'tap', tap(540, 1250), { wait: 2000 });
  for (const [n, a] of [['in-rival', hook('sheet:duel')], ['in-shop', hook('sheet:shop')], ['in-calendar', hook('sheet:week-gifts')], ['in-news', route('#/news')], ['in-notifications', route('#/notifications')], ['in-room', route('#/me/room')], ['in-hadiths', route('#/hadith')]]) {
    await step(n, n.startsWith('in-rival') || n.startsWith('in-shop') || n.startsWith('in-cal') ? 'hook' : 'route', a, { wait: 3000 });
    await step(`${n}-back`, 'key', key('KEYCODE_BACK'), { wait: 2000 });
  }
  await step('in-toast', 'hook', hook('qa:toast'), { wait: 600 });
  await step('in-lesson', 'route', route(await lessonHash()), { wait: 4000 });
  await step('in-lesson-quit', 'key', key('KEYCODE_BACK'), { wait: 2000 });
  const lw = ocr('in-lesson-quit-sheet'); const endB = find(lw, 'END', { ymin: 1000 }) || find(lw, 'End', { ymin: 1000 });
  if (endB) await step('in-lesson-end', 'tap', tap(...endB), { wait: 2500 }); else await step('in-lesson-end-route', 'route', route('#/goals'));
  await step('in-streak', 'hook', hook('moment:streak'), { wait: 4000 });
  await noteContinue('in-streak-close');
  await step('in-medal', 'hook', hook('moment:medal'), { wait: 4000 });
  await noteContinue('in-medal-close');
  await chest('in-chest');
  shq('adb shell cmd overlay disable com.android.internal.display.cutout.emulation.tall');
  await sleep(3000);
}

// 9b. Moments over a SCROLLED native screen (Marwan's phone, 8 Dec): with Goals / Me / Ranks scrolled so the card is
// low, his character must stand beside the chest on "Tap the chest to open it" and through the opening, never in the
// top-left corner under the status bar (fix f4fd4a7b: stageActor place(r, ms, win)). Shots + frame strips per moment.
phase = 'momscroll';
if (ONLY.includes(phase)) {
  await start(rate, 3000);
  await run(`globalThis.__check && globalThis.__check.run('figure')`); await sleep(9000); // the player's own character
  await start(rate, 8000);
  for (const [scr, n, hk] of [['goals', 'chest'], ['goals', 'medal', 'moment:medal'], ['goals', 'harvest', 'qa:harvest'], ['me', 'chest'], ['ranks', 'medal', 'moment:medal']]) {
    if (over()) break;
    await step(`ms-${scr}-${n}-open`, 'route', route(`#/${scr}`), { wait: 2500 });
    await clearPopups(`ms-${scr}-${n}-clear`);
    for (let i = 0; i < 3; i++) { swipe(540, 1900, 540, 1000, 500); await sleep(900); }
    await sleep(1500); shot(`ms-${scr}-${n}-scrolled`);
    log(`ms-${scr}-${n}: page scrolled ${await run('Math.round(scrollY)')} (web), native screen swiped 3 x 900 px`);
    if (n === 'chest') await chest(`ms-${scr}-chest`);
    else {
      await step(`ms-${scr}-${n}`, 'hook', hook(hk), { wait: 4000 });
      if (n === 'harvest') await tapText(`ms-${scr}-${n}-continue`, ['Alhamdulillah', 'Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM']);
      else await noteContinue(`ms-${scr}-${n}-close`);
    }
  }
}

// 9c. Old bugs Marwan reported (REGRESSIONS.md): each fixed one gets a check so it can never come back unseen.
phase = 'regress';
if (ONLY.includes(phase)) {
  const focus = () => shq('adb shell dumpsys window | grep mCurrentFocus');
  const plays = async () => (await run(`(window.__calls || []).filter((c) => c[0] === 'Moment' && /play/.test(c[1])).length`)) ?? 0;
  const std = (f) => Number(shq(`python3 -c "import numpy as n;from PIL import Image as I;a=n.asarray(I.open('${f}').convert('L'),dtype=n.float32);print(round(float(a[400:1900].std()),1))"`) || 0);
  await start(rate, 8000);
  // R1 (7 Dec): Back while a reward moment plays waits; it never leaves the screen under it, never the app.
  await step('rg-goals', 'route', route('#/goals'), { wait: 3000 }); await clearPopups('rg-goals-clear');
  await step('rg-moment', 'hook', hook('moment:streak'), { wait: 2000 });
  shq('adb shell input keyevent KEYCODE_BACK'); await sleep(1500); shot('rg-moment-after-back');
  const f = focus(), h = /ayahstudio/.test(f) ? await run('location.hash') : 'LEFT THE APP';
  check('rg-back-during-moment', /goals/.test(h ?? ''), `Goals + streak moment + back -> ${h}`);
  await noteContinue('rg-moment-close');
  // R2 (11 Nov, #212): a tap on Me's flame does not play the power-up.
  await step('rg-me', 'route', route('#/me'), { wait: 3500 }); await clearPopups('rg-me-clear');
  const wm = ocr('rg-me'), fl = wm.find((z) => /streak/i.test(z.t) && z.y > 250 && z.y < 1500);
  if (fl) {
    const n0 = await plays();
    await step('rg-me-flame', 'tap', () => { shq(`adb shell input tap ${fl.x + fl.w / 2} ${fl.y + fl.h / 2}`); return { x: fl.x, y: fl.y }; }, { wait: 3000 });
    const n1 = await plays(); check('rg-me-flame-no-powerup', n1 === n0, `Moment.play calls ${n0} -> ${n1} after tapping the streak on Me`);
    if (!/\/me/.test((await run('location.hash')) ?? '')) await step('rg-me-flame-back', 'key', key('KEYCODE_BACK'), { wait: 2000 });
  } else log('rg-me-flame: no streak word found on Me, skipped');
  // R3 (5 Dec, c964d8cf): the mushaf page is not blank after leaving the app and coming back.
  await step('rg-mushaf', 'route', route('#/s/2'), { wait: 5000 });
  const sa = std(shot('rg-mushaf-before'));
  shq('adb shell input keyevent KEYCODE_HOME'); await sleep(5000);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`); await sleep(4000);
  const sb = std(shot('rg-mushaf-resumed'));
  check('rg-mushaf-not-blank-after-resume', sb > Math.max(8, sa * 0.5), `page contrast ${sa} before, ${sb} after home + back to the app`);
  // R4 (9 Nov, #139): a page opened while a recitation plays stays put; the reader does not jump back to the reciter.
  await step('rg-play', 'hook', hook('qa:play'), { wait: 5000 });
  await step('rg-history-page', 'route', route('#/s/50'), { wait: 12000 });
  const hp = await run('location.hash'); shot('rg-history-page-12s');
  check('rg-history-page-stays', /^#\/s\/50/.test(hp ?? ''), `opened Qaf while 2:1 plays, after 12 s -> ${hp}`);
  // R4b (7 Dec, d0b9dad6): Learn's dock (Continue, tour cards, Jump here) sits above the player bar while it plays.
  await step('rg-learn-with-player', 'tap', tab('learn'), { wait: 4000 }); shot('rg-learn-dock-over-player');
  await run(`globalThis.__check && globalThis.__check.run('qa:stop')`); await sleep(1500);
  // R4c (4 Dec): a moment is never left over another screen: play one, change screen at once, the new screen is clean.
  await step('rg-moment-away', 'hook', hook('moment:medal'), { wait: 800 });
  await step('rg-moment-away-route', 'route', route('#/ranks'), { wait: 4000 }); shot('rg-moment-away-ranks');
  await noteContinue('rg-moment-away-close');
  // R6 (12 Dec batch): the native picture cap + onTrimMemory: pictures repaint after the app comes back from the background.
  shq('adb shell input keyevent KEYCODE_HOME'); await sleep(3000);
  for (const lv of ['RUNNING_CRITICAL', 'COMPLETE']) shq(`adb shell am send-trim-memory ${PKG} ${lv}`);
  await sleep(3000); shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`); await sleep(4000);
  for (const t of ['goals', 'me', 'ranks', 'learn']) {
    await step(`rg-trim-${t}`, 'tap', tab(t), { wait: 3000 });
    const c = std(`${OUT}/shots/rg-trim-${t}.png`); check(`rg-trim-${t}-repaints`, c > 8, `after trim memory + back: ${t} page contrast ${c}`);
  }
  // R7 (12 Dec batch, dc5a9832): a Ranks write made offline is kept on the phone and sent when the connection is back.
  shq('adb shell cmd connectivity airplane-mode enable'); shq('adb shell svc wifi disable'); shq('adb shell svc data disable'); await sleep(5000);
  await run(`globalThis.__check && globalThis.__check.run('qa:rank-flag')`); await sleep(4000);
  const q1 = (await run(`localStorage.getItem('rankOutbox') || ''`)) ?? '';
  shq('adb shell cmd connectivity airplane-mode disable'); shq('adb shell svc wifi enable'); shq('adb shell svc data enable'); await sleep(25000);
  const q2 = (await run(`localStorage.getItem('rankOutbox') || ''`)) ?? '', refused = await run(`window.__qaRefused || ''`);
  check('rg-ranks-offline-kept', /flag/.test(q1), `offline flag change -> outbox ${q1.slice(0, 120) || '(empty)'}`);
  check('rg-ranks-offline-sent', /flag/.test(q1) && !/flag/.test(q2) && !refused, `25 s after the connection came back -> outbox ${q2.slice(0, 120) || '(empty)'}${refused ? `, refused: ${refused}` : ''}`);
  // R5 (frame thread 8 Dec): the new quest rows (chest at the bar's end, hours left, hourglass, clock, +30): shots to review.
  await step('rg-quests', 'route', route('#/goals'), { wait: 3000 }); await clearPopups('rg-quests-clear');
  const q = await scrollFind('rg-quests-find', ['HOURS', 'hours', 'Hours']);
  if (q) { await sleep(800); shot('rg-quests-rows'); }
  check('rg-quests-time-left', !!q, q ? 'quest rows show the hours left' : 'no "HOURS" on Goals');
}

// Light mode sweep (named only; Marwan 14 Dec: dark AND light both as main modes, working perfectly and lightly). Every
// main tab cold + warm, sub-screens, sheets and moments: first in dark, then in light, same order. Per screen: OCR words
// (fewer in light = hard-to-read text) and brightness (still dark in light = a screen that ignores the mode); both switches
// recorded (strips sheets/lm-switch-*.jpg); moments carry fps. Pairs side by side in shots/lm-pairs-N.jpg, table lightmode.txt.
if ((ONLY.includes('lightmode') || ONLY.includes('lightmain')) && !over()) { phase = ONLY.includes('lightmode') ? 'lightmode' : 'lightmain';
  // lightmain (Marwan 14 Dec: "start by a batch of a couple of screens, start with main"): the 5 main tabs only, cold + warm.
  const mainOnly = phase === 'lightmain';
  const words = {}, order = [];
  const look = (m, k) => { const n = ocr(`lm-${m}-${k}`).length; if (!words[k]) { words[k] = { k }; order.push(k); } words[k][m] = n; };
  const appearance = async (m) => {
    const h0 = await run('location.hash');
    await step(`lm-switch-to-${m}`, 'hook', () => { void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: '${m}', hash: location.hash })`); return { mode: m }; }, { wait: 6000, uiWait: 500 });
    await attach(rate); await run(HOOK); await sleep(1500);
    const h1 = await run('location.hash'); check(`lm-switch-to-${m}-same-place`, h1 === h0, `${m}: ${h0} -> ${h1}`);
  };
  // Cold start timed in each mode (14 Dec: light's first screen looked slower): force-stop, launch, recorded strip.
  const coldStart = async (m) => {
    for (const k of [1, 2]) {
      cur = `lm-${m}-cold-start-${k}`; shq(`adb shell am force-stop ${PKG}`); await sleep(3000);
      const r = recStart(cur); await sleep(1600);
      shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
      const t0 = Date.now(); await attach(rate); const att = Date.now() - t0; await run(HOOK);
      await schemeProbe(`${cur} at attach (+${Date.now() - t0} ms)`);
      await sleep(7000); unblock(); await recStop(r); shot(cur); await schemeProbe(`${cur} after the shot (+${Date.now() - t0} ms)`);
      const first = await run(`(() => { try { const l = JSON.parse(localStorage.getItem('perfLog') || '[]').filter((e) => /first screen/i.test(e.name) && e.at >= performance.timeOrigin - 2000); return l.length ? l[l.length - 1].ms : 0; } catch { return 0; } })()`);
      const disp = (/Displayed [^ ]*ayahstudio[^:]*: \+(?:(\d+)s)?(\d+)ms/.exec(shq('adb logcat -d -v brief ActivityTaskManager:I *:S | grep Displayed | tail -1')) || []);
      const dms = disp.length ? (Number(disp[1] || 0) * 1000 + Number(disp[2])) : 0;
      log(`${cur}: first screen ${first || '-'} ms (app's own clock), first frame ${dms || '-'} ms (Android Displayed), CDP attach ${att} ms`);
    }
  };
  const sweep = async (m) => {
    if (mainOnly) await coldStart(m);
    await start(rate, 6000); await run(HOOK);
    await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups(`lm-${m}-clear`);
    look(m, 'cold-start');
    for (const t of ['goals', 'learn', 'ranks', 'me', 'read']) {
      // Read: shots about 1 s and 3 s after the tap (frame thread 14 Dec: plain paper, then the grain).
      const rd = mainOnly && t === 'read' ? { uiWait: 300, wait: 400, during: async () => { shot(`lm-${m}-cold-read-1s`); await sleep(1700); shot(`lm-${m}-cold-read-3s`); } } : {};
      await step(`lm-${m}-cold-${t}`, 'tap', tab(t), { wait: 2500, ...rd }); look(m, `cold-${t}`); if (mainOnly) log(`bars lm-${m}-cold-${t}: ${await run(BARS)} ${await run(BARCHECK)}`); }
    for (const t of ['goals', 'learn', 'ranks', 'me', 'read']) { await step(`lm-${m}-warm-${t}`, 'tap', tab(t), { wait: 1500 }); if (mainOnly) look(m, `warm-${t}`); }
    if (mainOnly) {
      // Read in each mode (frame thread 14 Dec, plain web paper under the phone's pages): the page after the quiet moment
      // (grain, edge shading), then a slow swipe each way, recorded, for the page gap.
      if (/^#\/s\//.test(await run('location.hash') ?? '')) {
        await sleep(8000); look(m, 'read-quiet'); shot(`lm-${m}-read-quiet`);
        await step(`lm-${m}-read-swipe`, 'swipe', () => { swipe(250, 1250, 900, 1250, 1200); return {}; }, { wait: 2500 });
        await step(`lm-${m}-read-swipe-back`, 'swipe', () => { swipe(900, 1250, 250, 1250, 1200); return {}; }, { wait: 2500 });
        await sleep(8000); shot(`lm-${m}-read-quiet-2`);
      } else log(`lm-${m}: not on Read after the warm tabs (${await run('location.hash')}), no swipe`);
      return;
    }
    for (const [k, h] of [['news', '#/news'], ['mail', '#/notifications'], ['settings', '#/me/settings'], ['streak', '#/me/streak'], ['wardrobe', '#/me/wardrobe'], ['room', '#/me/room'], ['devoted', '#/me/devoted'], ['hadith', '#/hadith'], ['courses', '#/learn/courses'], ['lesson', '#/learn/c/arbain/a1/1'], ['reader', '#/s/2']]) {
      if (over()) break;
      await step(`lm-${m}-${k}`, 'route', route(h), { wait: 3000 }); look(m, k);
    }
    for (const [k, hk] of [['duel', 'sheet:duel'], ['shop', 'sheet:shop'], ['week-gifts', 'sheet:week-gifts'], ['tasbih', 'sheet:tasbih'], ['create', 'sheet:create'], ['feedback', 'sheet:feedback'], ['lamps', 'sheet:lamp-wall']]) {
      if (over()) break;
      await step(`lm-${m}-goals-${k}`, 'route', route('#/goals'), { wait: 2000, shot: false });
      await step(`lm-${m}-sheet-${k}`, 'hook', hook(hk), { wait: 2500 }); look(m, `sheet-${k}`);
      shq('adb shell input keyevent KEYCODE_BACK'); await sleep(1500);
    }
    for (const [k, hk] of [['streak', 'moment:streak'], ['medal', 'moment:medal'], ['star', 'moment:star'], ['unlock', 'moment:unlock-shop'], ['welcome-back', 'qa:welcome-back'], ['toast', 'qa:toast']]) {
      if (over()) break;
      await step(`lm-${m}-moment-${k}`, 'hook', hook(hk), { wait: 2500 }); look(m, `moment-${k}`);
      await noteContinue(`lm-${m}-moment-${k}-close`);
    }
    await step(`lm-${m}-end-goals`, 'route', route('#/goals'), { wait: 2500, shot: false });
  };
  await start(rate, 6000); await run(HOOK); await appearance('dark');
  await sweep('dark');
  await appearance('light');
  await sweep('light');
  await appearance('dark');
  fs.writeFileSync(`${OUT}/lm-names.json`, JSON.stringify(order.map((k) => words[k])));
  log(`lightmode: ${shq(`python3 ${new URL('.', import.meta.url).pathname}lmpairs.py ${OUT} ${OUT}/lm-names.json`)} screens compared (lightmode.txt, shots/lm-pairs-*.jpg)`);
  const bad = fs.existsSync(`${OUT}/lightmode.txt`) ? fs.readFileSync(`${OUT}/lightmode.txt`, 'utf8').split('\n').filter((l) => /STILL DARK|fewer readable/.test(l)) : ['no table'];
  check('lm-light-readable', !bad.length, bad.length ? bad.map((l) => l.replace(/\s+/g, ' ')).join(' | ').slice(0, 900) : 'every screen is light and as readable as in dark');
}

// Duel quests from Goals and from Read (named only, 14 Dec run 186: "Pass 3 Learn lessons" landed on Read; overlay close
// raced history.back at 6x). Each quest is tapped from a fresh duel page over each origin; lessons must reach Learn, pages Read.
if (ONLY.includes('duelq') && !over()) { phase = 'duelq';
  await start(rate, 6000);
  await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups('dq-clear');
  const want = { pages: /^#\/s\//, lessons: /^#\/learn/ };
  for (const [o, oh] of [['goals', '#/goals'], ['read', '#/s/1/1']]) {
    const done = new Set();
    for (let n = 0; n < 6 && !over(); n++) {
      await step(`dq-${o}-${n}-origin`, 'route', route(oh), { wait: 3000 });
      await step(`dq-${o}-${n}-duel`, 'hook', hook('sheet:duel'), { wait: 3000 });
      const pick = (ws) => ws.find((z) => { const k = /page/i.test(z.t) ? 'pages' : /listen/i.test(z.t) ? 'listen' : /lesson/i.test(z.t) ? 'lessons' : /adhkar/i.test(z.t) ? 'adhkar' : /dhikr|tasbih/i.test(z.t) ? 'dhikr' : ''; z.k = k; return k && !done.has(k) && z.y > 350 && z.y < 2150; });
      let w = pick(ocr(`dq-${o}-${n}`));
      // The last quests sit below the fold (run 195 read only 2 of 5 over Read): scroll the duel page once.
      if (!w) { swipe(540, 1900, 540, 1000, 600); await sleep(1500); w = pick(ocr(`dq-${o}-${n}-scrolled`)); }
      if (!w) break;
      done.add(w.k);
      await step(`dq-${o}-${w.k}`, 'tap', tap(w.x + w.w / 2, w.y + w.h / 2), { wait: 5000 });
      const h = (await run('location.hash')) ?? '', calls = await run(`(window.__calls || []).slice(-6).map((c) => c[0] + '.' + c[1]).join(' ')`);
      shot(`dq-${o}-${w.k}-after`);
      const ok = want[w.k] ? want[w.k].test(h) : (h !== oh || /show/.test(calls ?? ''));
      check(`dq-${o}-${w.k}-goes`, ok, `${oh} -> duel -> "${w.t}" (${w.k}) -> ${h} [${calls ?? ''}]`);
    }
    log(`duelq from ${o}: ${[...done].join(', ') || 'no quest rows read'}`);
  }
}

// Devoted paid plan (PR 423, 14 Dec; named only). The server side is not live yet: missing answers are fine, but no
// raw key, undefined/NaN or broken screen. Walks the join steps with Continue (never buys), Back, and Me -> settings row.
if ((ONLY.includes('devoted') || ONLY.includes('devlite')) && !over()) { phase = ONLY.includes('devoted') ? 'devoted' : 'devlite';
  // devlite (14 Dec, build-dec14): the same walk with lite mode on.
  if (phase === 'devlite') { await run(`localStorage.setItem('liteMode', 'on')`); await sleep(9000); }
  await start(rate, 6000);
  await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups('dv-clear');
  // Cold first opens from the top bar's Devoted chip (6675d832: each step makes only its own pictures), twice; then warm.
  for (const i of [1, 2]) {
    if (i > 1) { await start(rate, 6000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups(`dv-cold-${i}-clear`); }
    await step(`dv-cold-${i}-me`, 'tap', tab('me'), { wait: 2500 });
    const chip = find(ocr(`dv-cold-${i}-chip`), 'Devoted', { ymax: 420 });
    if (!chip) { check(`dv-cold-${i}-chip`, false, 'no Devoted chip in the top bar on Me'); continue; }
    await step(`dv-cold-${i}-open`, 'tap', tap(...chip), { wait: 1500, uiWait: 20000 });
    const st = steps[steps.length - 1], hh = await run('location.hash');
    check(`dv-cold-${i}-opens-fast`, /me\/devoted/.test(hh ?? '') && st.uiMs > 0 && st.uiMs < 2500, `fresh start -> Me -> Devoted chip: screen changed after ${st.uiMs || 'never'} ms (show ${st.showMs || '-'} ms) -> ${hh}`);
    await step(`dv-cold-${i}-back`, 'key', key('KEYCODE_BACK'), { wait: 2000 });
  }
  await step('dv-me', 'tap', tab('me'), { wait: 2500 });
  await step('dv-open', 'route', route('#/me/devoted'), { wait: 4000, uiWait: 20000 });
  { const st = steps[steps.length - 1]; check('dv-warm-opens-fast', st.uiMs > 0 && st.uiMs < 2500, `warm open: screen changed after ${st.uiMs || 'never'} ms`); }
  check('dv-opens', /me\/devoted/.test((await run('location.hash')) ?? ''), `#/me/devoted -> ${await run('location.hash')}`);
  const bad = [];
  for (let k = 1; k <= 7; k++) {
    const w = ocr(`dv-step-${k}`), all = w.map((z) => z.t).join(' ');
    if (/\bdv\.|undefined|NaN|\[object|null\b/.test(all)) bad.push(`step ${k}: ${(all.match(/\S*(dv\.|undefined|NaN|\[object|null)\S*/) || [''])[0]}`);
    if (/Start \d+ days|Restore purchases|Sign in/i.test(all) || !/me\/devoted/.test((await run('location.hash')) ?? '')) { log(`devoted: plans reached at step ${k}`); break; }
    const c = find(w, 'Continue', { ymin: 1500 }) || greenBtn(`dv-step-${k}-btn`, 1700, 2300, 'accent');
    if (!c) { log(`devoted: no Continue at step ${k}`); break; }
    await step(`dv-step-${k}-continue`, 'tap', tap(...c), { wait: 2000 });
  }
  shot('dv-plans'); swipe(540, 1800, 540, 900, 500); await sleep(1500); shot('dv-plans-scrolled');
  check('dv-no-raw-text', !bad.length, bad.length ? bad.join('; ') : 'no raw keys, undefined or NaN on any step');
  await step('dv-back', 'key', key('KEYCODE_BACK'), { wait: 2500 });
  if (/me\/devoted/.test((await run('location.hash')) ?? '')) await step('dv-back-2', 'key', key('KEYCODE_BACK'), { wait: 2500 });
  const hb = alive() ? await run('location.hash') : 'LEFT THE APP';
  check('dv-back-to-me', /^#\/me/.test(hb ?? '') && !/devoted/.test(hb ?? ''), `Me -> Devoted -> back -> ${hb}`);
  await step('dv-settings', 'route', route('#/me/settings'), { wait: 3500 });
  let row = await scrollFind('dv-settings-row', ['Devoted', 'DEVOTED'], { swipes: 2 });
  // 14 Dec (runs 183, 191): the row sits at the top of Settings -> Reading, not on Settings itself.
  if (!row) { log('devoted: no Devoted row on Settings itself; trying Settings -> Reading'); await step('dv-settings-top', 'route', route('#/me/settings'), { wait: 2500 });
    const rd = find(ocr('dv-settings-reading-find'), 'Reading', { ymin: 300 }); if (rd) { await step('dv-settings-reading', 'tap', tap(...rd), { wait: 3000 }); row = await scrollFind('dv-settings-reading-row', ['Devoted', 'DEVOTED'], { swipes: 2 }); } }
  if (row) {
    await step('dv-settings-tap', 'tap', tap(...row), { wait: 3500 });
    check('dv-settings-opens', /me\/devoted/.test((await run('location.hash')) ?? ''), `settings Devoted row -> ${await run('location.hash')}`);
    await step('dv-settings-back', 'key', key('KEYCODE_BACK'), { wait: 2500 });
    if (/me\/devoted/.test((await run('location.hash')) ?? '')) await step('dv-settings-back-2', 'key', key('KEYCODE_BACK'), { wait: 2500 });
    check('dv-back-to-settings', /me\/settings/.test((await run('location.hash')) ?? ''), `settings -> Devoted -> back -> ${await run('location.hash')}`);
  } else check('dv-settings-row', false, 'no "Devoted" row in settings after scrolling');
  if (phase === 'devlite') { await run(`localStorage.setItem('liteMode', 'off')`); await sleep(9000); }
  // The member's jewel badge (build-dec14: kit anims sheen + fling): the phone's own Devoted state set as a member, then
  // Me (profile) and Goals recorded; the state is taken away again after. Server calls fail until the migrations are live.
  if (phase === 'devoted' && !over()) {
    const now = Date.now();
    await run(`localStorage.setItem('devoted', JSON.stringify({ on: true, plan: 'devoted', until: ${now} + 30 * 864e5, trial: false, renews: true, member: false, via: 'play', at: ${now}, months: 3 }))`); await sleep(9000);
    await start(rate, 6000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups('dv-badge-clear');
    await step('dv-badge-me', 'tap', tab('me'), { wait: 5000 }); shot('dv-badge-me-later');
    await step('dv-badge-goals', 'tap', tab('goals'), { wait: 4000 });
    await step('dv-badge-ranks', 'tap', tab('ranks'), { wait: 4000 });
    await step('dv-badge-page', 'route', route('#/me/devoted'), { wait: 4000 });
    await run(`localStorage.removeItem('devoted')`); await sleep(9000);
  }
}

// Devoted member's jewel badge (named only; native thread 14 Dec): the member state written WHILE the app runs (the test
// copy keeps 'devoted' on the phone, patch.sh), then 'devoted-changed'. Recorded: the top bar badge's sheen on Me, the
// own profile beside the name, the Goals hero crest, Settings saying Devoted is on. Ranks' row badge needs the server.
if (ONLY.includes('devbadge') && !over()) { phase = 'devbadge';
  await start(rate, 6000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups('db-clear');
  await step('db-me-before', 'tap', tab('me'), { wait: 2500 });
  await step('db-member', 'hook', () => { void run(`localStorage.setItem('devoted', JSON.stringify({ on: true, plan: 'year', until: Date.now() + 30 * 864e5, trial: false, renews: true, member: false, via: 'play', at: Date.now(), months: 3 })); dispatchEvent(new Event('devoted-changed'))`); return { member: true }; }, { wait: 6000 });
  const st = await run(`localStorage.getItem('devoted')`); log(`devbadge: devoted state ${String(st).slice(0, 160)}`);
  shot('db-me-1'); await sleep(1200); shot('db-me-2'); await sleep(1200); shot('db-me-3');
  await step('db-me-top', 'route', route('#/me'), { wait: 5000 });
  swipe(540, 700, 540, 1800, 400); await sleep(1500); shot('db-me-profile');
  await step('db-goals', 'tap', tab('goals'), { wait: 5000 });
  await step('db-settings', 'route', route('#/me/settings'), { wait: 4000 });
  await step('db-page', 'route', route('#/me/devoted'), { wait: 4000 });
  const st2 = await run(`localStorage.getItem('devoted')`);
  check('db-state-kept', /"on":true/.test(st2 ?? ''), `member state after the screens: ${String(st2).slice(0, 120)}`);
  await run(`localStorage.removeItem('devoted'); dispatchEvent(new Event('devoted-changed'))`); await sleep(9000);
}

// R8 (13 Dec, run 165, Sentry AYAH-STUDIO-18, fixed #424): the voice-support probe (Speech.available, asked once per
// launch when a lesson opens) must never close the app. Android 13 now skips the probe; QA_API=34 walks the real probe.
if ((ONLY.includes('recog') || ONLY.includes('regress')) && !over()) { phase = ONLY.includes('recog') ? 'recog' : 'regress'; // step/check run only for a named phase (run 189 skipped R8)
  const fatals = () => shq(`adb logcat -d -s AndroidRuntime:E | grep -E "FATAL EXCEPTION|checkRecognitionSupport"`).split('\n').filter(Boolean);
  for (const i of [1, 2]) {
    const f0 = fatals().length;
    await start(rate, 6000);
    await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups(`rc-${i}-clear`);
    await step(`rc-${i}-lesson`, 'route', route(await lessonHash()), { wait: 12000 });
    const h = alive() ? await run('location.hash') : 'APP CLOSED';
    const fx = fatals().slice(f0).join(' ');
    check(`rc-${i}-no-recogniser-crash`, alive() && !fx, `fresh start -> lesson -> 12 s later ${h}${fx ? `; ${fx.replace(/\s+/g, ' ').slice(0, 200)}` : ''}`);
  }
}

// 9d. Power-ups with characters (moments thread 8 Dec, Marwan's phone: a white niqab + white abaya friend looked like a
// blob, loose hands, flames up to the knees). Shots when they stand in the flame and 1.5 s later; review by eye.
phase = 'powerups';
if (ONLY.includes(phase)) {
  await start(rate, 3000); await run(`globalThis.__check && globalThis.__check.run('figure')`); await sleep(9000);
  await start(rate, 8000);
  for (const [n, hk] of [['pu-friend', 'qa:pu-friend'], ['pu-friend-none', 'qa:pu-friend-none'], ['pu-level', 'qa:pu-level']]) {
    if (over()) break;
    await step(`${n}-goals`, 'route', route('#/goals'), { wait: 2500 }); await clearPopups(`${n}-clear`);
    await step(n, 'hook', hook(hk), { wait: 3500 });
    shot(`${n}-in-flame`); await sleep(1500); shot(`${n}-in-flame-1500`); await sleep(2500); shot(`${n}-late`);
    await noteContinue(`${n}-close`);
  }
}

// Chests at the very end: opening one crashed the emulator's graphics process in runs 19 and 22.
phase = 'moments';
if ((!ONLY.length || ONLY.includes('moments')) && process.env.QA_CHESTS !== '0') { await start(rate, 3000); await run(`globalThis.__check && globalThis.__check.run('figure')`); await sleep(9000); /* the player's own character (Marwan's bug: stuck top-left) */ await start(rate, 8000); await step('goals-before-chests', 'tap', tab('goals')); await chest('chest-1'); await chest('chest-2'); }
// 10. A brand-new install (last: it wipes the test account). Onboarding first; no gift or season pop-up before it;
// no notification ask on launch (a05a8e33); no white or blank frame while it opens (#282, 15 Nov).
phase = 'fresh';
if (ONLY.includes(phase) && !over()) {
  shq(`adb shell am force-stop ${PKG}`); shq(`adb shell pm clear ${PKG}`); exactAlarms('allow'); await sleep(2000);
  cur = 'fresh-launch'; const r = recStart(cur); await sleep(1600);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await sleep(3000); const f3 = shq('adb shell dumpsys window | grep mCurrentFocus');
  await attach(rate); await run(HOOK); await sleep(9000); unblock(); await recStop(r);
  steps.push({ name: cur, phase, kind: 'launch', rate }); save();
  const f12 = shq('adb shell dumpsys window | grep mCurrentFocus'), w = ocr('fresh-first', shot('fresh-first'));
  check('fresh-no-permission-ask', !/permissioncontroller|GrantPermissions/i.test(f3 + f12), `focus at 3 s: ${f3.trim()}; at 12 s: ${f12.trim()}`);
  check('fresh-no-popup-first', !calPop(w) && !laterPop(w) && !find(w, 'Seven'), 'no week gifts or season teaser on a new install');
  check('fresh-onboarding-first', !!(find(w, 'started') || find(w, 'STARTED') || find(w, 'already')), 'the first screen (Get started / I already have an account) comes first');
}
// Page errors over the whole run (Sentry AYAH-STUDIO-F, 8 Dec: 'dialog:modal' threw "is not a valid selector" on old WebViews).
{ const bad = shq('adb logcat -d -v time | grep -E "is not a valid selector|Uncaught (\\(in promise\\) )?(Syntax|Type|Reference)Error" | tail -20');
  fs.writeFileSync(`${OUT}/page-errors.txt`, bad);
  const n = bad.split('\n').filter(Boolean).length; phase = 'console';
  steps.push({ name: 'console-no-page-errors', phase, kind: 'check', ok: n === 0, note: n ? `${n} page errors (page-errors.txt): ${bad.split('\n')[0].slice(0, 160)}` : 'no uncaught page errors or bad selectors in the log' }); save();
  log(`${n ? 'FAIL' : 'PASS'} console console-no-page-errors: ${n} lines`); }
// Native screen failures over the whole run (patch.sh says them on the console; Sentry AYAH-STUDIO-20 course-path, 24 Dec).
{ const lc = shq('adb logcat -d -v time | grep -F "[qa] native screen failed" | tail -20').split('\n').filter(Boolean), sf = screenFails();
  const all = [...new Set([...sf, ...lc].map((l) => l.replace(/^.*\[qa\] native screen failed/, '').trim().slice(0, 300)))];
  fs.writeFileSync(`${OUT}/screen-failed.txt`, all.join('\n'));
  steps.push({ name: 'console-no-screen-failed', phase: 'console', kind: 'check', ok: !all.length, note: all.length ? `${all.length} native screen failures (screen-failed.txt): ${all[0].slice(0, 200)}` : 'no native screen failed' }); save();
  log(`${all.length ? 'FAIL' : 'PASS'} console console-no-screen-failed: ${all.length ? all.join(' | ').slice(0, 300) : 'none'}`); }
// The phone's own bar and Goals lines for the native thread (12 Dec round 3): [nbar], [kit] goals slow, [goals] card.
{ const nb = fs.existsSync(`${OUT}/native-lines.txt`) ? fs.readFileSync(`${OUT}/native-lines.txt`, 'utf8') : '';
  log(`native lines ([nbar], goals slow, card times): ${nb.split('\n').filter(Boolean).length} (native-lines.txt)`); }
// 10a. Goals' second open with a CPU profile (native thread 12 Dec: fresh build arrives 40-66 s late; what eats the page thread?).
phase = 'goalsprof';
// recite (named, mushaf thread 14 Dec): Recite mode phase 1. The emulator hears no voice: localStorage reciteTest = 1 gives
// __reciteSay(n, skip, wrong) (patch.sh lets the test copy pass the "can listen in Arabic" check then). Dark, then light,
// at QA_RATE: the words fly in, a skip -> dot + card after the ayah, on to the next page, Hide the text, X -> finish page,
// then 2:282 with two 3-word gaps -> "Let's go slower", Android back ends it. Every feed: recording + frame stats (gfxinfo).
// Background CPU (named only; 15 Dec, Sentry AYAH-STUDIO-1T: Android closed the app in the background for excessive CPU,
// 6.65 s in 5 min, ~18 min after leaving it). A chest moment left waiting for its tap on Goals, Home, then the app's own
// process and the WebView renderer's CPU from /proc/<pid>/stat (utime+stime) over 1-6 min and 6-11 min. Then back: the
// chest still there and moving, it opens, and Goals' countdown text after the return. bgcpu.txt has the numbers.
if (ONLY.includes('bgcpu') && !over()) { phase = 'bgcpu';
  await start(rate, 8000);
  await step('bg-goals', 'tap', tab('goals'), { wait: 5000 });
  const cdBefore = ocr('bg-goals-before').map((w) => w.t).join(' ').match(/\b\d+\s?[dhm]\b[^A-Za-z]*(\d+\s?[hms]\b)?/g) || [];
  await step('bg-chest-show', 'hook', hook('moment:chest'), { wait: 7000 });
  shot('bg-chest-waiting');
  const hz = Number(shq('adb shell getconf CLK_TCK').trim()) || 100;
  const pids = () => {
    const app = shq(`adb shell pidof ${PKG}`).trim().split(/\s+/).filter(Boolean);
    const rend = shq(`adb shell ps -A -o PID,NAME`).split('\n').filter((l) => /sandboxed_process|webview_zygote|privileged_process/.test(l)).map((l) => l.trim().split(/\s+/)[0]).filter(Boolean);
    return { app, rend };
  };
  const ticks = (ps) => ps.reduce((n, pid) => { const st = shq(`adb shell cat /proc/${pid}/stat 2>/dev/null`).trim(); if (!st) return n; const f = st.slice(st.lastIndexOf(')') + 2).split(' '); return n + Number(f[11]) + Number(f[12]); }, 0);
  const lines = [];
  const note = (t) => { lines.push(t); log(`bgcpu ${t}`); };
  const st0 = pids(); note(`pids app ${st0.app.join(',')} renderer ${st0.rend.join(',')}, CLK_TCK ${hz}`);
  const fg = async (label) => { const a0 = [ticks(st0.app), ticks(st0.rend), Date.now()]; await sleep(60000); const a1 = [ticks(st0.app), ticks(st0.rend), Date.now()];
    note(`${label}: app ${(((a1[0] - a0[0]) / hz) / ((a1[2] - a0[2]) / 1000) * 100).toFixed(2)} %, renderer ${(((a1[1] - a0[1]) / hz) / ((a1[2] - a0[2]) / 1000) * 100).toFixed(2)} %`); };
  // run 312/313: the renderer used ~98 % of a core in the background on both heads. Is it the rig (DevTools attached,
  // CPU throttle) or the page? Foreground minute with DevTools + throttle, then one with neither, then Home without them.
  await run(`(() => { window.__bgVis = []; document.addEventListener('visibilitychange', () => window.__bgVis.push([document.visibilityState, Math.round(performance.now())])); return 1; })()`);
  await fg('foreground 1 min, chest waiting, DevTools attached, throttle ' + rate + 'x');
  await send('Emulation.setCPUThrottlingRate', { rate: 1 }); try { ws.close(); } catch { /* gone */ } ws = null; shq('adb forward --remove tcp:9222');
  await fg('foreground 1 min, chest waiting, DevTools detached, no throttle');
  await step('bg-home', 'key', key('KEYCODE_HOME'), { wait: 60000 });
  const t1 = [ticks(st0.app), ticks(st0.rend), Date.now()];
  await sleep(300000);
  const t2 = [ticks(st0.app), ticks(st0.rend), Date.now()];
  await sleep(300000);
  const t3 = [ticks(st0.app), ticks(st0.rend), Date.now()];
  const pct = (a, b, i) => (((b[i] - a[i]) / hz) / ((b[2] - a[2]) / 1000) * 100).toFixed(2);
  const sec = (a, b, i) => ((b[i] - a[i]) / hz).toFixed(2);
  note(`1-6 min after Home: app ${sec(t1, t2, 0)} s CPU (${pct(t1, t2, 0)} %), renderer ${sec(t1, t2, 1)} s (${pct(t1, t2, 1)} %)`);
  note(`6-11 min after Home: app ${sec(t2, t3, 0)} s CPU (${pct(t2, t3, 0)} %), renderer ${sec(t2, t3, 1)} s (${pct(t2, t3, 1)} %)`);
  note(`state: ${shq(`adb shell dumpsys activity processes ${PKG} | grep -i -E 'frozen|procState=|curProcState' | head -6`).replace(/\s+/g, ' ').slice(0, 400)}`);
  note(`cpuinfo: ${shq(`adb shell dumpsys cpuinfo | grep -E 'ayahstudio|sandboxed' | head -4`).replace(/\s+/g, ' ').slice(0, 300)}`);
  const alive = pids().app.join(',') === st0.app.join(',');
  check('bg-app-not-killed', alive, alive ? 'the app process lived through 11 min in the background' : `the app process changed: ${pids().app.join(',')}`);
  check('bg-cpu-low', Number(pct(t2, t3, 0)) + Number(pct(t2, t3, 1)) < 2, `6-11 min after Home: app + renderer ${(Number(pct(t2, t3, 0)) + Number(pct(t2, t3, 1))).toFixed(2)} % (the old limit is 2 %)`);
  // back to the app: the chest must still be there, moving, and open
  await step('bg-return', 'tap', () => { shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`); return { launcher: 1 }; }, { wait: 4000 });
  await attach(rate);
  note(`visibility changes seen by the page: ${await run('JSON.stringify(window.__bgVis || null)')}`);
  const a = shot('bg-back-1'); await sleep(350); const b = shot('bg-back-2');
  const mv = Number(shq(`python3 -c "
from PIL import Image, ImageChops
a=Image.open('${a}').convert('L').crop((200,500,880,1500)); b=Image.open('${b}').convert('L').crop((200,500,880,1500))
import statistics; d=ImageChops.difference(a,b); print(round(sum(d.getdata())/(680*1000),2))"`).trim());
  const w = ocr('bg-back-hint'); const hint = find(w, 'chest') || find(w, 'Tap') || find(w, 'tapping');
  check('bg-chest-still-there', !!hint, hint ? 'the chest moment is still up after the return' : 'no "Tap the chest" after the return');
  check('bg-chest-moving', mv > 0.3, `mean pixel change over 350 ms in the chest area: ${mv}`);
  const y = hint ? Math.max(450, Math.round(hint[1] - 540)) : 830;
  await step('bg-chest-taps', 'tap', async () => { for (let i = 0; i < 6; i++) { shq(`adb shell input tap 540 ${y}`); await sleep(300); } return { x: 540, y }; }, { wait: 6000 });
  const done = await tapText('bg-chest-continue', ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah']);
  check('bg-chest-opens', !!done, done ? 'the chest opened and its closing button came up' : 'no closing button after the taps');
  await sleep(2500); shot('bg-goals-after');
  const cdAfter = ocr('bg-goals-after').map((w2) => w2.t).join(' ').match(/\b\d+\s?[dhm]\b[^A-Za-z]*(\d+\s?[hms]\b)?/g) || [];
  note(`Goals countdown text before Home: ${JSON.stringify(cdBefore)}; after the return (11+ min later): ${JSON.stringify(cdAfter)}`);
  note(`hash after: ${await run('location.hash')}, clock ${shq('adb shell date +%H:%M').trim()}`);
  fs.writeFileSync(`${OUT}/bgcpu.txt`, lines.join('\n') + '\n');
}

// Unit titles (named only; 15 Dec, next-update f787c46a): Understand units take their surah names ("Al-Fatiha") and the
// path waits for meta.json before its first paint. 3 cold Learn opens in path mode on the Understand course (title, no
// "Unit n" first: look at the ut-cold-learn sheets), Arabic once, then the course list and Topics still open.
if (ONLY.includes('unittitle') && !over()) { phase = 'unittitle';
  await start(rate, 3000);
  const was = await run(`localStorage.getItem('courseNow')`);
  await run(`localStorage.setItem('courseNow', 'understand')`); await sleep(9000);
  // run 317/318: a cold start lands on Read with its bars hidden; on 6777e5d7 the first tab tap only shows the bars (stays
  // on Read), on f787c46a it shows them and then opens Learn. Open 1 taps the tab straight away (that behaviour); opens
  // 2-4 show the bars with a page tap first, so both heads time the same Learn tap.
  for (let i = 1; i <= 4; i++) {
    await start(rate, 12000);
    if (i > 1) { shq('adb shell input tap 540 1300'); await sleep(2500); log(`ut ${i}: after the page tap ${await run('location.hash')}`); }
    await step(`ut-cold-learn-${i}`, 'tap', tab('learn'), { wait: 6000 });
    const all = ocr(`ut-learn-${i}`).map((w) => w.t).join(' ');
    const card = (all.match(/Level \d+\W+Unit \d+.{0,40}/) || [all.slice(0, 80)])[0];
    check(`ut-card-title-${i}`, /Al-?Fa/i.test(all) && !/Unit \d+\s+Unit \d+/.test(all), `path card after a cold Learn open: "${card}"`);
  }
  await run(`localStorage.setItem('uiLang', 'ar')`); await sleep(9000);
  await start(rate, 15000);
  await step('ut-ar-learn', 'tap', tab('learn'), { wait: 6000 }); shot('ut-ar-learn');
  await run(`localStorage.setItem('uiLang', 'en')`); await sleep(9000);
  await run(`localStorage.setItem('courseNow', ${JSON.stringify(was || 'hadith')})`); await sleep(9000);
  await start(rate, 12000);
  await step('ut-learn-back', 'tap', tab('learn'), { wait: 5000 });
  await step('ut-courses', 'route', route('#/learn/courses'), { wait: 3000 });
  const cl = ocr('ut-courses').map((w) => w.t).join(' ');
  check('ut-course-list', /Understand/i.test(cl) && /Hadith|Memorise/i.test(cl), `course list: ${cl.slice(0, 160)}`);
  const t = find(ocr('ut-courses-2'), 'Topics', { ymax: 1200 });
  if (t) { await step('ut-topics', 'tap', tap(...t), { wait: 3000 }); const h = await run('location.hash'); shot('ut-topics-open'); check('ut-topics-opens', /topics/.test(h ?? ''), `Topics row -> ${h}`); }
  else check('ut-topics-opens', false, `no Topics row in the course list (course ${was})`);
}

// Reciter names (named only; 17 Dec, next-update 7e3c35cf: Marwan saw English reciter names in the Arabic app). The
// player's own reciter sheet in Arabic, then in English: names and the recording chips (Murattal / Mujawwad / Muallim).
// The phone's sheet has no search box (only the web lists: Studio, lessons), so the search runs through the app's own
// reciterSearchBox on the real list (qa:rec-search): English spellings must still find the Arabic names.
// —— gapless (named): PR 434, per-ayah (everyayah) reciters played through src/ui/ayahChain.ts on the Web Audio clock.
// The chain is instrumented (patch.sh qa:chain-log): every file laid down (ayah, start on the audio clock, end, MP3
// padding left out) and every event. A join is sample-exact when a file starts exactly where the last one ends
// (|gap| < 2 ms); a late one (slow download) starts later. Fares Abbad (1005, one of Marwan's reported reciters)
// across Al-Fatiha and on into Al-Baqara, then pause/resume, next/previous ayah (bar), repeat ayah (⋯), a switch to
// Maher Al-Muaiqly mid-surah from the reciter sheet; then a Quran.com (Alafasy) and an mp3quran (Nufais) reciter
// must play and light words. The emulator has no sound card: judged on the audio clock and the player's position.
// Boost hours, League goal, Hijri month badges and friends' wins (next-update 1868b2b0, 22 Dec). Flags: boostlight (light
// mode), boostar (Arabic), boostfajr (the Fajr window instead of Maghrib). With QA_RATE 12: the x12 frame rate on Ranks
// and Goals (gfx steps; judge against a same-time run on the old sha). Text checks are English only (Arabic: shots).
if (ONLY.includes('boost') && !over()) { phase = 'boost';
  const light = ONLY.includes('boostlight'), ar = ONLY.includes('boostar'), kind = ONLY.includes('boostfajr') ? 'fajr' : 'maghrib';
  const text = (w) => w.map((z) => z.t).join(' ');
  const en = !ar;
  const relaunch = async (n) => { await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups(`bo-clear-${n}`); };
  // A reward moment (the weekly league's rays on Ranks) eats taps: close it by its button first.
  const momentAway = async (n) => {
    for (let i = 0; i < 3; i++) {
      let o = ''; try { o = JSON.stringify(JSON.parse(await run(BARCHECK)).barCheck.over || []); } catch { /* none */ }
      if (!/MomentView/.test(o)) return;
      log(`bo ${n}: a moment is up (${o}), closing it`);
      if (!(await tapText(`${n}-moment-${i}`, ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah', 'متابعة'], { ymin: 1200 }))) {
        const g = greenBtn(`${n}-moment-btn-${i}`, 1300, 2300, 'green'); if (g) await step(`${n}-moment-btn-${i}`, 'tap', tap(...g), { wait: 2500 }); else await sleep(4000);
      }
    }
  };
  // The course path's coach tips and the coin's "Level 1 · Beginner" sheet hide the boost chip (coursePath.ts: !tip && !ask).
  const pathClear = async (n) => {
    for (let i = 0; i < 3; i++) {
      const w = ocr(`${n}-sheet-${i}`);
      if (w.filter((z) => /glowing|coin|guidebook|grouped|download|internet|topics?|shows/i.test(z.t)).length >= 2) { if (await pathCoach(`${n}-coach-${i}`)) continue; }
      const c = find(w, 'CANCEL', { ymin: 1200 }) || find(w, 'إلغاء', { ymin: 1200 });
      if (c) { await step(`${n}-cancel-${i}`, 'tap', tap(...c), { wait: 2000 }); continue; }
      return;
    }
  };
  const scroll = (n, k = 2) => step(n, 'swipe', () => { for (let i = 0; i < k; i++) swipe(540, 1800, 540, 900, 700); for (let i = 0; i < k; i++) swipe(540, 900, 540, 1800, 700); return { swipes: k * 2 }; }, { gfx: true, wait: 2500 });
  const chipRe = /XP\s*\S{0,2}\s*(Maghrib|Fajr)\b/i;
  await relaunch(0);
  await run(`globalThis.__check.run('qa:boost-off')`); await sleep(9000); await relaunch(1);
  if (ar) { void run(`globalThis.__check.run('qa:lang-ar')`); try { ws && ws.close(); } catch { /* gone */ } ws = null; await sleep(12000); await attach(rate); await run(HOOK); await clearPopups('bo-clear-ar'); }
  if (light) { void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: 'light', hash: location.hash })`); await sleep(6000); await attach(rate); await run(HOOK); }
  const course0 = await run("localStorage.getItem('courseNow')");
  log(`bo: clock ${await run('new Date().toString()')}; uiLang ${await run("localStorage.getItem('uiLang')")}; courseNow ${course0}; maghribAt ${await run("localStorage.getItem('maghribAt')")}; light ${light}`);
  // A. Outside a boost.
  await step('bo-ranks', 'tap', tab('ranks'), { wait: 4500 }); await momentAway('bo-ranks');
  let w = ocr('bo-ranks-top');
  if (en) check('bo-ranks-next-line', /Next\s*\S{0,3}\s*XP/i.test(text(w)) && /after\s*(Maghrib|Fajr)/i.test(text(w)), `hero: ${text(w).slice(0, 260)}`);
  await momentAway('bo-ranks-2');
  const pill = ar ? [100, 358] : [980, 358]; // the top-right "i" opens How Ranks work (the 340 pill does not)
  if (pill) {
    await step('bo-how', 'tap', tap(...pill), { wait: 3500 });
    const hw = []; for (let i = 0; i < 12; i++) { const t = text(ocr(`bo-how-${i}`)); hw.push(t); if (/whole league works/i.test(hw.join(' ')) && /Boost hours/i.test(hw.join(' '))) break; swipe(540, 1900, 540, 900, 500); await sleep(1500); }
    if (en) {
      check('bo-how-boost-block', /Boost hours/i.test(hw.join(' ')) && /after Fajr/i.test(hw.join(' ')), `How sheet: ${(/Boost hours.{0,160}/i.exec(hw.join(' ')) || ['(not read)'])[0]}`);
      check('bo-how-goal-block', /whole league works/i.test(hw.join(' ')), `How sheet: ${(/Each week your whole.{0,160}/i.exec(hw.join(' ')) || ['(not read)'])[0]}`);
    }
    await step('bo-how-close', 'key', key('KEYCODE_BACK'), { wait: 2500 });
    if (!/ranks/.test(await run('location.hash') ?? '')) await step('bo-ranks-again', 'tap', tab('ranks'), { wait: 3000 });
  } else log(`?? bo: no "340" week pill on the Ranks hero (ocr/bo-ranks-top.txt)`);
  await momentAway('bo-lg-pre');
  swipe(540, 1700, 540, 1150, 600); await sleep(2000); await momentAway('bo-lg-pre2');
  const lg = await scrollFind('bo-lg', ['goal', 'هدف'], { swipes: 3 });
  shot('bo-league-goal');
  const lw = text(ocr('bo-league-goal-read'));
  if (en) check('bo-league-goal-card', !!lg && /[\d.,]+k?\s*\/\s*[\d.,]+k?\s*XP/i.test(lw), `League goal card ${lg ? 'found' : 'not found'}; ${(/League goal.{0,200}/i.exec(lw) || [lw.slice(0, 200)])[0]}`);
  await step('bo-ranks-top-again', 'tap', tab('goals'), { wait: 2500 }); await step('bo-ranks-fps-open', 'tap', tab('ranks'), { wait: 3500 }); await momentAway('bo-ranks-fps');
  await scroll('bo-ranks-scroll');
  await step('bo-goals', 'tap', tab('goals'), { wait: 4500 });
  const pc = await scrollFind('bo-pace', ['Steady', 'ثابت'], { swipes: 4, ymin: 300, ymax: 1800 });
  if (pc) {
    log(`bo: Goals asks for a pace (no month card until one is picked): Steady at ${pc}`);
    let at = pc;
    if (pc[1] > 1500) { swipe(540, 1700, 540, 1000, 600); await sleep(2000); at = find(ocr('bo-pace-up'), 'Steady', { ymin: 300, ymax: 1700 }) || find(ocr('bo-pace-up2'), 'ثابت', { ymin: 300, ymax: 1700 }) || pc; }
    await step('bo-pace-steady', 'tap', tap(...at), { wait: 5000 });
    if (await run("localStorage.getItem('goals') === null")) { log(`bo: pace tap at ${at} did not choose a pace; tapping the card's lower line`); await step('bo-pace-steady2', 'tap', tap(at[0] + 200, at[1] + 60), { wait: 5000 }); }
    log(`bo: pace chosen: ${await run("localStorage.getItem('goals') !== null")}`); await step('bo-goals-again', 'tap', tab('ranks'), { wait: 2500 }); await step('bo-goals-2', 'tap', tab('goals'), { wait: 5000 }); }
  const mc = await scrollFind('bo-month', ['Monthly', 'Rajab', 'رجب'], { swipes: 5 });
  shot('bo-goals-month'); const mw = text(ocr('bo-goals-month-read'));
  if (en) check('bo-goals-month-card', !!mc && /Meet\s*\d+\s*goals\s*in\s*Rajab/i.test(mw) && /days? left/i.test(mw), `month card ${mc ? 'found' : 'not found'}; ${(/(Monthly|Rajab).{0,200}/i.exec(mw) || [mw.slice(0, 200)])[0]}`);
  await step('bo-goals-top', 'tap', tab('ranks'), { wait: 2500 }); await step('bo-goals-fps-open', 'tap', tab('goals'), { wait: 4000 });
  await scroll('bo-goals-scroll');
  await step('bo-stats', 'route', route('#/me/stats'), { wait: 4500 });
  const hm = await scrollFind('bo-hijri', ['Hijri', 'الهجرية', 'هجرية'], { swipes: 7 });
  shot('bo-stats-hijri'); const hw2 = text(ocr('bo-stats-hijri-read'));
  if (en) check('bo-stats-hijri-shelf', !!hm && /Hijri month badges/i.test(hw2), `shelf ${hm ? 'found' : 'not found'}; ${(/Hijri.{0,200}/i.exec(hw2) || [''])[0]}`);
  await step('bo-news', 'route', route('#/news'), { wait: 5500 });
  const nf = await scrollFind('bo-feats', ['Finished', 'Won', 'أنهى', 'فاز'], { swipes: 6 });
  shot('bo-news-feats'); let nw = text(ocr('bo-news-feats-read')); swipe(540, 1700, 540, 1200, 500); await sleep(1500); nw += ' ' + text(ocr('bo-news-feats-read2'));
  if (en) {
    check('bo-news-unit-row', /Finished unit 3 of Understand/i.test(nw), `${(/Finished unit.{0,80}/i.exec(nw) || ['(no "Finished unit" row read)'])[0]}`);
    check('bo-news-month-row', /Won the Rajab badge/i.test(nw), `${(/Won the.{0,60}/i.exec(nw) || ['(no "Won the" row read)'])[0]}`);
  }
  await step('bo-path-off', 'route', route('#/learn'), { wait: 5000 }); await pathClear('bo-path-off');
  shot('bo-path-off-clear'); const pw = text(ocr('bo-path-off-read'));
  check('bo-no-chip-outside', !chipRe.test(pw), `course path outside a boost: ${(chipRe.exec(pw) || ['no chip'])[0]}`);
  // B. Inside a boost: today's ${kind} kept 5 minutes ago (qa:boost-now), then a fresh start.
  await run(`window.__boostKind = '${kind}'; globalThis.__check.run('qa:boost-now')`); await sleep(2500);
  log(`bo: boost set ${JSON.stringify(await run('window.__boostSet'))}`);
  await sleep(9000); await relaunch(2);
  log(`bo: after the restart maghribAt ${await run("localStorage.getItem('maghribAt')")}`);
  await step('bo-on-ranks', 'tap', tab('ranks'), { wait: 8000 }); await momentAway('bo-on-ranks'); await sleep(3000); await momentAway('bo-on-ranks-2');
  w = ocr('bo-on-ranks-top');
  if (en) check('bo-on-ranks-pill', chipRe.test(text(w)) && /min/i.test(text(w)), `hero during the ${kind} boost: ${(new RegExp('.{0,30}' + chipRe.source + '.{0,20}', 'i').exec(text(w)) || [text(w).slice(0, 200)])[0]}`);
  await step('bo-on-ranks-idle', 'hook', () => ({ idle: 1 }), { gfx: true, wait: 5000 });
  await scroll('bo-on-ranks-scroll');
  await step('bo-on-goals', 'tap', tab('goals'), { wait: 4500 });
  await scroll('bo-on-goals-scroll');
  await step('bo-on-path', 'route', route('#/learn'), { wait: 5000 }); await pathClear('bo-on-path');
  shot('bo-on-path-clear'); let cw = text(ocr('bo-on-path-read'));
  check('bo-on-course-chip', chipRe.test(cw), `course path during the ${kind} boost: ${(new RegExp('.{0,20}' + chipRe.source + '.{0,20}', 'i').exec(cw) || ['no chip read'])[0]}`);
  await step('bo-on-path-idle', 'hook', () => ({ idle: 1 }), { gfx: true, wait: 5000 });
  // My path (the hifz path, learnPath.ts) = course "memorise".
  await run(`localStorage.setItem('courseNow', 'memorise')`); await sleep(9000); await relaunch(3);
  await step('bo-on-mypath', 'route', route('#/learn'), { wait: 5000 }); await pathClear('bo-on-mypath');
  shot('bo-on-mypath-clear'); cw = text(ocr('bo-on-mypath-read'));
  check('bo-on-mypath-chip', chipRe.test(cw), `My path during the ${kind} boost: ${(new RegExp('.{0,20}' + chipRe.source + '.{0,20}', 'i').exec(cw) || ['no chip read'])[0]}`);
  await run(`localStorage.setItem('courseNow', ${JSON.stringify(course0 ?? 'arbain')}); globalThis.__check.run('qa:boost-off')`); await sleep(9000);
}
// Hadith level card on your own profile (next-update 8f1c79f4, 22 Dec): Me, bottom, "Hadith level · of the Forty Hadith
// (42)" with Met / Understood / By heart / Lived; a tap opens #/learn/cards; no card without Arba'in progress.
// Flags: hllight (light mode), hlar (Arabic: judged by shots, the card found by its "42").
// howmonth: a short pass on the two things the long boost phase reaches last: does the How Ranks work sheet scroll to its
// end (Leagues, Boost hours, League goal, When blocks), and does the Goals Hijri month card show once a pace is picked.
if (ONLY.includes('howmonth') && !over()) { phase = 'howmonth';
  const text = (w) => w.map((z) => z.t).join(' ');
  await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups('hm-clear-0');
  const har = ONLY.includes('hmar');
  if (har) { void run(`globalThis.__check.run('qa:lang-ar')`); try { ws && ws.close(); } catch { /* gone */ } ws = null; await sleep(12000); await attach(rate); await run(HOOK); await clearPopups('hm-clear-ar'); globalThis.OCR_LANG = 'ara+eng'; }
  const away = async (n) => { for (let i = 0; i < 3; i++) { let o = ''; try { o = JSON.stringify(JSON.parse(await run(BARCHECK)).barCheck.over || []); } catch { /* none */ }
    if (!/MomentView/.test(o)) return; log(`hm ${n}: a moment is up, closing it`);
    if (!(await tapText(`${n}-moment-${i}`, ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'], { ymin: 1200 }))) { const g = greenBtn(`${n}-btn-${i}`, 1300, 2300, 'green'); if (g) await step(`${n}-btn-${i}`, 'tap', tap(...g), { wait: 2500 }); else await sleep(4000); } } };
  await step('hm-ranks', 'tap', tab('ranks'), { wait: 5000 }); await away('hm-ranks'); await sleep(3000); await away('hm-ranks2');
  if (!ocr('hm-ranks-top').length) log('?? hm: OCR read no words on Ranks (tesseract trouble on this runner)');
  if (!ONLY.includes('hmnohow')) {
  for (let i = 0; i < 3; i++) { let ov = ''; try { ov = JSON.stringify(JSON.parse(await run(BARCHECK)).barCheck.over || []); } catch { /* none */ } log(`hm: before How tap ${i + 1}, over the screen: ${ov}`); await step(`hm-how${i ? i : ''}`, 'tap', tap(980, 358), { wait: 4000 }); if (/How Ranks work/i.test(text(ocr(`hm-how-open-${i}`)))) break; log(`hm: How sheet not up after tap ${i + 1}`); await away(`hm-how-m${i}`); }
  const pages = []; let same = 0;
  for (let i = 0; i < 12 && same < 2; i++) {
    const t = text(ocr(`hm-how-${i}`)).replace(/^\S*\d+:\d+\s*/, '');
    if (pages.length && t === pages[pages.length - 1]) same++; else same = 0;
    pages.push(t); if (/fair/i.test(t)) break; swipe(540, 1900, 540, 800, 700); await sleep(2500);
  }
  const all = pages.join(' ');
  log(`hm: How sheet ${pages.length} pages, stopped moving: ${same >= 3}; last page: ${pages[pages.length - 1].slice(0, 300)}`);
  check('hm-how-leagues-block', /Each week you play with up to/i.test(all) && /move up/i.test(all.split(/Each week you play/i)[1] || ''), 'How sheet Leagues block read to its end');
  check('hm-how-boost-block', /Boost hours/i.test(all), `How sheet: ${(/Boost hours.{0,160}/i.exec(all) || ['(Boost hours block never on screen)'])[0]}`);
  check('hm-how-goal-block', /whole league/i.test(all), `How sheet: ${(/Each week your whole.{0,160}/i.exec(all) || ['(League goal block never on screen)'])[0]}`);
  check('hm-how-reaches-end', /fair/i.test(pages.slice(-4).join(' ')) || /When/i.test(pages.slice(-4).join(' ')), `How sheet end: ${pages[pages.length - 1].slice(-200)}`);
  await step('hm-how-close', 'key', key('KEYCODE_BACK'), { wait: 2500 });
  }
  await step('hm-goals', 'tap', tab('goals'), { wait: 5000 });
  log(`hm: goals stored before: ${await run("localStorage.getItem('goals') !== null")}`);
  // The Steady option sits between the pace card's unique words "Gentle" and "Devoted" (the card text also says "steady",
  // and the hifz card says "Ayah"). If a real tap still chooses nothing, the app's own choosePace (hook qa:pace) sets it.
  const g = await scrollFind('hm-pace', ['Gentle'], { swipes: 5, ymin: 300, ymax: 1700 });
  if (g) { await sleep(2500); const w = ocr('hm-pace-settled'); const g2 = find(w, 'Gentle', { ymin: 300 }), d = find(w, 'Devoted', { ymin: 300 });
    if (g2 && d && d[1] > g2[1]) { const at = [540, Math.round((g2[1] + d[1]) / 2)]; log(`hm: Gentle at ${g2}, Devoted at ${d}: tapping Steady at ${at}`); await step('hm-pace-steady', 'tap', tap(...at), { wait: 5000 }); }
    else log(`hm: pace words not both on screen (Gentle ${g2}, Devoted ${d})`); }
  check('hm-pace-tap-chooses', !(await run("localStorage.getItem('goals') === null")), 'a tap on the Steady option sets a pace');
  if (await run("localStorage.getItem('goals') === null")) { log('hm: setting the pace through the app (qa:pace)'); await run(`globalThis.__check.run('qa:pace')`); await sleep(3000); }
  log(`hm: pace chosen: ${await run("localStorage.getItem('goals') !== null")}`);
  await step('hm-ranks2', 'tap', tab('ranks'), { wait: 2500 }); await step('hm-goals2', 'tap', tab('goals'), { wait: 5000 });
  const mc = await scrollFind('hm-month', har ? ['رجب'] : ['Rajab', 'Monthly'], { swipes: 6 });
  if (mc && mc[1] > 1500) { swipe(540, 1700, 540, 1000, 700); await sleep(2500); }
  const mw = text(ocr('hm-month-read'));
  log(`hm: month card text: ${mw.slice(0, 400)}`);
  check('hm-month-no-raw-plural', !!mc && !/plural|\{n|\{#|#\s*day/i.test(mw), `days-left line: ${(/(\{n.{0,60}|\d+\s*days?\s*left|(بقي|بقيت|لم يبق)\S*\s*\S+\s*\S*)/i.exec(mw) || ['(not read)'])[0]}`);
  if (har) check('hm-goals-month-card-ar', !!mc && /رجب/.test(mw) && /(بقي|بقيت|لم يب)/.test(mw), `month card (ar): ${(/.{0,80}رجب.{0,120}/.exec(mw) || [mw.slice(0, 200)])[0]}`);
  else check('hm-goals-month-card', !!mc && /Meet\s*\d+\s*goals\s*in\s*Rajab/i.test(mw) && /days?\s*left/i.test(mw), `month card ${mc ? 'found' : 'not found'}; ${(/(Monthly|Rajab|Meet).{0,200}/i.exec(mw) || [mw.slice(0, 200)])[0]}`);
  if (har) globalThis.OCR_LANG = '';
}
// devsale (Devoted thread, 24 Dec, test APK built with VITE_DEVOTED_SALE=1): Goals "This month's set" card with lit days
// 15-23 Dec (Day 1/3/5 TAKE, Day 7 Devoted tag, TAKE Day 3 = +25 Light), then #/me/support "Not open yet" and the
// thank-you (window.__spThanks, supportTest=1) shot every ~0.7 s. Flag devlight = light appearance.
if (ONLY.includes('devsale') && !over()) { phase = 'devsale';
  const text = (w) => w.map((z) => z.t).join(' ');
  await run(`(() => { const j = JSON.parse(localStorage.getItem('journey') || '{}'); j.days = j.days || {};
    for (let d = 15; d <= 23; d++) { const k = '2026-12-' + d; j.days[k] = Object.assign({}, j.days[k], { o: 1, f: 1 }); }
    localStorage.setItem('journey', JSON.stringify(j)); localStorage.setItem('supportTest', '1'); })()`);
  await run(`globalThis.__check.run('qa:pace')`); await sleep(9000);
  await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(4000); await clearPopups('ds-clear');
  if (ONLY.includes('devlight')) { void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: 'light', hash: location.hash })`); await sleep(6000); await attach(rate); await run(HOOK); }
  if (ONLY.includes('devar')) { void run(`globalThis.__check.run('qa:lang-ar')`); try { ws && ws.close(); } catch { /* gone */ } ws = null; await sleep(12000); await attach(rate); await run(HOOK); await clearPopups('ds-clear-ar'); globalThis.OCR_LANG = 'ara+eng'; }
  const supportOnly = ONLY.includes('dsonly');
  log(`ds: journey lit 15-23: ${await run("(() => { const d = (JSON.parse(localStorage.getItem('journey') || '{}').days) || {}; return Object.keys(d).filter((k) => k >= '2026-12-15' && k <= '2026-12-23' && d[k].f).length; })()")}; goals set ${await run("localStorage.getItem('goals') !== null")}; clock ${await run('new Date().toString()')}`);
  if (!supportOnly) {
  await step('ds-goals', 'tap', tab('goals'), { wait: 6000 });
  const at = await scrollFind('ds-pass', ['set', 'SET', 'Devoted', 'TAKE'], { swipes: 7, ymin: 250, ymax: 1900 });
  if (at && at[1] > 1100) { swipe(540, 1700, 540, 1000, 700); await sleep(2500); }
  shot('ds-pass-card'); const w = ocr('ds-pass-read'), t = text(w);
  log(`ds: pass card text: ${t.slice(0, 500)}`);
  check('ds-pass-card-shows', !!at && /month.?s set/i.test(t), `card ${at ? 'found' : 'not found'}`);
  check('ds-pass-free-line', /free gifts are yours/i.test(t), `${(/The free gifts.{0,90}/i.exec(t) || ['(line not read)'])[0]}`);
  check('ds-pass-day7-devoted', /Devoted/.test(t), 'a Devoted tag read on the card (Day 7)');
  // TAKE on Day 3: the pill under the "Day 3" label (white on violet: OCR may miss the TAKE word itself).
  let d3 = null; for (let i = 0; i < w.length - 1; i++) if (/^Day$/i.test(w[i].t) && w[i + 1].t === '3' && Math.abs(w[i + 1].y - w[i].y) < 30) { d3 = [w[i].x + w[i].w + 6, w[i].y + w[i].h / 2]; break; }
  log(`ds: Day 3 label at ${d3}; top bar before: ${text(w.filter((z) => z.y < 200))}`);
  if (d3) { await step('ds-take-day3', 'tap', tap(d3[0], d3[1] + 62), { wait: 4000, gfx: true }); shot('ds-after-take'); const w2 = ocr('ds-after-take-read'); log(`ds: after TAKE: top bar ${text(w2.filter((z) => z.y < 200))}; card ${text(w2).slice(0, 300)}`); }
  }
  // Support page and its thank-you.
  await step('ds-support', 'route', route('#/me/support'), { wait: 6000 });
  const sw = text(ocr('ds-support-read')); log(`ds: support page: ${sw.slice(0, 400)}`);
  for (let i = 1; i <= 3; i++) { swipe(540, 1800, 540, 900, 700); await sleep(1800); shot(`ds-support-page-${i}`); }
  for (let i = 0; i < 4; i++) { swipe(540, 900, 540, 1900, 500); await sleep(600); } await sleep(1500);
  if (!ONLY.includes('devar')) check('ds-support-not-open', /not open/i.test(sw), `${(/Not open yet.{0,60}/i.exec(sw) || ['("Not open yet" not read)'])[0]}`);
  log(`ds: __spThanks is ${await run('typeof window.__spThanks')}`);
  await step('ds-thanks', 'run', async () => { void run('window.__spThanks && window.__spThanks()'); for (let i = 0; i < 12; i++) { await sleep(300); shot(`ds-thanks-${i}`); } return {}; }, { wait: 1500, gfx: true });
  const tw = text(ocr('ds-thanks-read')); log(`ds: during thanks: ${tw.slice(0, 300)}`);
  await sleep(3000); shot('ds-thanks-after');
  if (ONLY.includes('devar')) globalThis.OCR_LANG = '';
}
if (ONLY.includes('hadlevel') && !over()) { phase = 'hadlevel';
  const light = ONLY.includes('hllight'), ar = ONLY.includes('hlar'), en = !ar;
  const text = (w) => w.map((z) => z.t).join(' ');
  const relaunch = async (n) => { await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups(`hl-clear-${n}`); };
  const meDown = async (n) => { // Me from the top, page by page to the bottom: the words of each page, and where "42" sits
    await step(`${n}-me`, 'tap', tab('me'), { wait: 5000 }); await sleep(3000);
    let all = '', at = null, page = -1;
    for (let i = 0; i < 9; i++) {
      const w = ocr(`${n}-${i}`); all += ' ' + text(w);
      const f = find(w, '42', { ymin: 300, ymax: 2150 });
      if (f && !at) { at = f; page = i; shot(`${n}-card`); break; }
      swipe(540, 1800, 540, 1000, 500); await sleep(1500);
    }
    return { all, at, page };
  };
  await relaunch(0);
  if (ar) { void run(`globalThis.__check.run('qa:lang-ar')`); try { ws && ws.close(); } catch { /* gone */ } ws = null; await sleep(12000); await attach(rate); await run(HOOK); await clearPopups('hl-clear-ar'); }
  if (light) { void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: 'light', hash: location.hash })`); await sleep(6000); await attach(rate); await run(HOOK); }
  log(`hl: before: courseDone ${await run("localStorage.getItem('courseDone')")}; hadithCards ${await run("localStorage.getItem('hadithCards')")}`);
  // 1. No Arba'in progress: no card.
  await run(`localStorage.setItem('courseDone', '{}'); localStorage.setItem('hadithCards', '{}')`); await sleep(9000); await relaunch(1);
  const none = await meDown('hl-none');
  check('hl-no-card-without-progress', !none.at && !/Forty Hadith|Hadith level/i.test(none.all), `no Arba'in progress: ${none.at ? `"42" on page ${none.page}` : 'no "42"'}; ${(/.{0,40}(Forty Hadith|Hadith level).{0,40}/i.exec(none.all) || ['no hadith level words'])[0]}`);
  // 2. The thread's example progress: 4 met, 3 understood, 2 by heart, 1 lived.
  await run(`(() => { const d = 864e5, now = Date.now(); localStorage.setItem('courseDone', JSON.stringify({ 'arbain:h1': 29, 'arbain:h2': 29, 'arbain:h3': 9, 'arbain:h4': 1 })); localStorage.setItem('hadithCards', JSON.stringify({ 1: { e: now - d }, 2: { e: now - 2 * d, s: now } })); return 1; })()`);
  await sleep(9000); await relaunch(2);
  const got = await meDown('hl-some');
  // Run 383: the card was found at the screen's foot (its second tile row hidden): bring it up first.
  if (got.at && got.at[1] > 1300) { swipe(540, 1700, 540, 1100, 600); await sleep(2000); got.at = find(ocr('hl-some-card-up'), '42', { ymin: 300, ymax: 2150 }) || got.at; }
  shot('hl-some-card-full');
  const cw = got.at ? text(ocr('hl-some-card-read')) : '';
  log(`hl: card page ${got.page}, at ${JSON.stringify(got.at)}: ${cw.slice(0, 300)}`);
  check('hl-card-shows', !!got.at, `"42" ${got.at ? `found on page ${got.page}` : 'not found'} (shots hl-some-*)`);
  if (en && got.at) {
    const tail = (/Hadith level.*/is.exec(cw) || [cw])[0];
    check('hl-card-title', /Hadith level/i.test(cw) && /of the Forty Hadith\s*\(42\)/i.test(cw), (/.{0,20}Hadith level.{0,50}/i.exec(cw) || [cw.slice(0, 120)])[0]);
    check('hl-card-tiles', /\b4\b[^]*\b3\b[^]*\b2\b[^]*\b1\b/.test(tail) && /Met[^]*Understood[^]*By\s*heart[^]*Lived/i.test(tail), `tiles: ${tail.slice(0, 160)}`);
  }
  if (got.at) {
    await step('hl-tap', 'tap', tap(got.at[0], got.at[1] + 80), { wait: 4000 });
    const h = await run('location.hash');
    check('hl-tap-opens-cards', h === '#/learn/cards', `tap on the card -> ${h}`);
    await step('hl-back', 'key', key('KEYCODE_BACK'), { wait: 3000 });
    log(`hl: after back ${await run('location.hash')}`);
  }
}
// Hijri month names (3ba1bf62, 22 Dec: WebView 109 named Rajab "July" in English): News "Won the Rajab badge" and the
// Stats shelf tile, in English, Turkish (Recep) and Arabic (رجب, judged by shots and ara OCR).
if (ONLY.includes('monthname') && !over()) { phase = 'monthname';
  const text = (w) => w.map((z) => z.t).join(' ');
  await start(rate, 9000); await run(`globalThis.__check && globalThis.__check.run('qa:quiet-popups')`); await sleep(1500); await clearPopups('mn-clear');
  for (const [lang, want] of [['en', /Rajab/], ['tr', /Recep/], ['ar', /رجب/], ['ru', /Раджаб/]]) {
    if (over()) break;
    if (lang !== 'en' || (await run("localStorage.getItem('uiLang')")) !== 'en') {
      void run(`window.__lang = '${lang}'; globalThis.__check.run('qa:lang')`); try { ws && ws.close(); } catch { /* gone */ } ws = null; await sleep(12000); await attach(rate); await run(HOOK); await clearPopups(`mn-clear-${lang}`);
    }
    const prev = globalThis.OCR_LANG; if (lang === 'ar') globalThis.OCR_LANG = 'ara+eng'; if (lang === 'ru') globalThis.OCR_LANG = 'rus+eng';
    try {
      log(`mn ${lang}: uiLang ${await run("localStorage.getItem('uiLang')")}`);
      let news = '', stats = '';
      await step(`mn-${lang}-news`, 'route', route('#/news'), { wait: 5500 });
      // Run 380: "Friends' news" sits under the friends list (6 friends): up to 12 pages.
      for (let i = 0; i < 12; i++) { const t = text(ocr(`mn-${lang}-news-${i}`)); news += ' ' + t; if (want.test(t)) { shot(`mn-${lang}-news-month`); break; } swipe(540, 1900, 540, 900, 500); await sleep(1500); }
      await step(`mn-${lang}-stats`, 'route', route('#/me/stats'), { wait: 5000 });
      for (let i = 0; i < 9; i++) { const t = text(ocr(`mn-${lang}-stats-${i}`)); stats += ' ' + t; if (want.test(t) && i > 0) { shot(`mn-${lang}-stats-month`); break; } swipe(540, 1800, 540, 1000, 500); await sleep(1500); }
      const bad = /\b(July|Temmuz)\b|يوليو|Июль|июль/;
      check(`mn-${lang}-news`, want.test(news) && !bad.test(news), `News: ${(new RegExp('.{0,40}(' + want.source + '|July|Temmuz|يوليو).{0,20}').exec(news) || ['(month not read)'])[0]}`);
      check(`mn-${lang}-stats`, want.test(stats) && !bad.test(stats), `Stats: ${(new RegExp('.{0,40}(' + want.source + '|July|Temmuz|يوليو).{0,20}').exec(stats) || ['(month not read)'])[0]}`);
    } finally { globalThis.OCR_LANG = prev; }
  }
  void run(`window.__lang = 'en'; globalThis.__check.run('qa:lang')`); await sleep(9000);
}
if (ONLY.includes('gapless') && !over()) { phase = 'gapless';
  const B = { prev: [120, 2032], next: [395, 2032], more: [820, 2032], who: [560, 2062] };
  const pos = async () => { try { return JSON.parse(await run(`JSON.stringify(window.__pl && window.__pl.position())`)); } catch { return null; } };
  const log2 = async () => { try { return JSON.parse(await run(`JSON.stringify({ segs: window.__chain || [], ev: window.__chainEv || [] })`)); } catch { return { segs: [], ev: [] }; } };
  const clear = () => run(`(() => { window.__chain = []; window.__chainEv = []; return 1; })()`);
  const js = (name, e, wait) => step(name, 'hook', () => { void run(e); return { js: e.slice(0, 80) }; }, { wait });
  const watch = async (secs, every = 3) => { const out = []; for (let t = 0; t < secs && !over(); t += every) { const p = await pos(); out.push(p ? `${p.s}:${p.a}:${p.w ?? '-'}` : 'none'); await sleep(every * 1000); } return out; };
  const joins = (segs) => {
    const r = { exact: 0, late: [], restart: 0, pairs: [] };
    for (let i = 1; i < segs.length; i++) {
      const g = segs[i].at - segs[i - 1].end;
      if (segs[i].why === 'pump' && Math.abs(g) < 0.002) { r.exact++; r.pairs.push(`${segs[i - 1].a}>${segs[i].a}`); }
      else if (segs[i].why === 'pump') r.late.push(`${segs[i - 1].a}>${segs[i].a} +${Math.round(g * 1000)} ms`);
      else r.restart++;
    }
    return r;
  };
  const words = (samples) => new Set(samples.filter((x) => !/:-$|none/.test(x))).size;
  await start(rate, 12000);
  await run(`(() => { localStorage.setItem('reelReciter', '1005'); localStorage.setItem('listenRepeat', 'off'); return 1; })()`);
  await step('gl-hooks', 'hook', hook('qa:chain-log'), { wait: 1500 });
  await step('gl-player', 'hook', hook('qa:player'), { wait: 2500 });
  await step('gl-reader', 'route', route('#/s/1/1'), { wait: 4000 });
  await clear();
  // 1. Across Al-Fatiha and on into Al-Baqara.
  await js('gl-play-fatiha', 'window.__pl.playFrom(1, 1)', 1000);
  const w1 = await watch(96, 3);
  let L = await log2();
  log(`gl fatiha->baqara positions ${w1.join(' ')}`);
  log(`gl chain files ${JSON.stringify(L.segs.map((x) => [x.a, x.why, x.at, x.end, x.lead, x.tail, x.st, x.url.slice(-14)]))}`);
  log(`gl chain events ${JSON.stringify(L.ev).slice(0, 1500)}`);
  const j1 = joins(L.segs);
  check('gl-audio-clock-runs', L.segs.length > 0 && L.segs.every((x) => x.st === 'running'), `${L.segs.length} files laid; audio context ${[...new Set(L.segs.map((x) => x.st))].join('/') || 'never started'}`);
  check('gl-joins-sample-exact', j1.exact >= 5 && !j1.late.length, `${j1.exact} sample-exact joins (${j1.pairs.join(' ')}); late: ${j1.late.join(', ') || 'none'}; restarts ${j1.restart}`);
  const end = L.ev.find((e) => e[0] === 'ended'), next = end && L.ev.find((e) => e[0] === 'playing' && e[1] > end[1]);
  check('gl-into-next-surah', w1.some((x) => x.startsWith('2:')) && !!next, `Al-Fatiha ended at ${end ? end[1] : '-'} ms; next "playing" ${next ? `${next[1] - end[1]} ms later` : 'never'}; positions reached ${w1[w1.length - 1]}`);
  check('gl-words-lit', words(w1) >= 8, `${words(w1)} distinct lit words in ${w1.length} samples`);
  check('gl-no-stall', !L.ev.some((e) => e[0] === 'waiting' || e[0] === 'error'), `waiting/error events: ${L.ev.filter((e) => /waiting|error/.test(e[0])).map((e) => e.join(':')).join(' ') || 'none'}`);
  shot('gl-reader-playing');
  // 2. Pause and resume.
  await clear();
  // Timed parts call the player and tap the bar directly: a step() records the screen and costs ~30 s (runs 344/345).
  const p0 = await pos();
  await run('window.__pl.pause()'); await sleep(2500);
  const p1 = await pos(); await sleep(3000); const p2 = await pos();
  await run('window.__pl.toggle()'); await sleep(5000);
  const p3 = await pos(); L = await log2(); shot('gl-resumed');
  const rs = L.segs.find((x) => x.why === 'play');
  check('gl-pause-resume', p1 && p2 && p1.a === p2.a && p1.w === p2.w && rs && rs.a === p1.a && rs.off > rs.lead + 0.05 && p3 && (p3.a > p1.a || (p3.w ?? 0) >= (p1.w ?? 0)), `before ${JSON.stringify(p0)}, paused ${JSON.stringify(p1)} / ${JSON.stringify(p2)}, resumed at ayah ${rs ? `${rs.a} from ${rs.off}s` : '-'}, then ${JSON.stringify(p3)}`);
  // 3. Next and previous ayah from the bar.
  // Run 352: a slow-loading toast (Al-Baqara's first file took ~9 s) covered the bar and ate the next tap: close it first.
  const slowW = ocr('gl-slow');
  if (/CHOOSE|ANOTHER|Still loading|seems slow/i.test(slowW.map((z) => z.t).join(' '))) { log('gl: slow-loading sheet over the bar, Continue'); tap(540, 2208)(); await sleep(2500); }
  const n0 = await pos();
  tap(...B.next)(); await sleep(3000); const n1 = await pos(); shot('gl-next');
  tap(...B.prev)(); await sleep(3000); const n2 = await pos(); shot('gl-prev');
  check('gl-next-prev', n0 && n1 && n2 && n1.a === n0.a + 1 && n2.a === n0.a, `ayah ${n0?.s}:${n0?.a} -> next ${n1?.s}:${n1?.a} -> previous ${n2?.s}:${n2?.a}`);
  // 4. Repeat ayah from ⋯.
  await clear();
  await step('gl-more', 'tap', tap(...B.more), { wait: 3000 });
  const mw = ocr('gl-more-sheet'); const su = find(mw, 'Surah', { ymin: 1000 }), of = find(mw, 'Off', { ymin: 1000 });
  // Run 353: OCR's "Ayah" was the last word of "Make a reel of this ayah" (opened the reel editor): place the chip from its row.
  const ay = su ? [su[0] - 212, su[1]] : of ? [of[0] + 186, of[1]] : [308, 1586];
  log(`gl: repeat chips row: Surah ${JSON.stringify(su)}, Off ${JSON.stringify(of)} -> Ayah tap ${JSON.stringify(ay)}`);
  await step('gl-repeat-ayah', 'tap', tap(...ay), { wait: 2500 });
  const r0 = await pos(); const wr = await watch(30, 3); L = await log2();
  const plays = L.segs.filter((x) => x.why === 'play').map((x) => x.a);
  check('gl-repeat-ayah', r0 && wr.every((x) => x.split(':').slice(0, 2).join(':') === `${r0.s}:${r0.a}`) && plays.filter((a) => a === r0.a).length >= 1, `repeat Ayah on ${r0?.s}:${r0?.a}: positions ${wr.join(' ')}; restarts of ayat ${plays.join(',')}`);
  await step('gl-more-2', 'tap', tap(...B.more), { wait: 3000 });
  const mw2 = ocr('gl-more-sheet-2'); const su2 = find(mw2, 'Surah', { ymin: 1000 }) || su, off2 = find(mw2, 'Off', { ymin: 1000 });
  const offAt = off2 || (su2 ? [su2[0] - 400, su2[1]] : [120, 1586]);
  await step('gl-repeat-off', 'tap', tap(...offAt), { wait: 2500 });
  // 5. Another per-ayah reciter mid-surah, from the reciter sheet.
  await clear();
  const s0 = await pos();
  await step('gl-sheet', 'tap', tap(...B.who), { wait: 3500 });
  let hit = null;
  for (let k = 0; k < 8 && !hit && !over(); k++) {
    const sw = ocr(`gl-sheet-${k}`);
    hit = find(sw, 'Al-Muaiqly') || find(sw, 'Muaiqly') || find(sw, 'Maher');
    if (!hit) { swipe(540, 1900, 540, 1100); await sleep(1500); }
  }
  const s1 = await pos(); log(`gl: position when Maher is picked ${JSON.stringify(s1)} (sheet opened at ${JSON.stringify(s0)})`);
  if (hit) await step('gl-pick-muaiqly', 'tap', tap(...hit), { wait: 9000 });
  else { log('gl: Maher Al-Muaiqly not found in the sheet, switching in code'); await step('gl-sheet-close', 'key', key('KEYCODE_BACK'), { wait: 1500 }); await js('gl-pick-code', `(() => { localStorage.setItem('reelReciter', '1001'); return window.__pl.playFrom(${s0?.s ?? 2}, ${s0?.a ?? 1}); })()`, 9000); }
  const ws = await watch(24, 3); L = await log2();
  const after = L.segs.filter((x) => x.at >= (L.segs.find((y) => /Maher/i.test(y.url))?.at ?? 1e9));
  const j5 = joins(after);
  const oldAfter = after.filter((x) => /Fares/i.test(x.url)).length;
  check('gl-switch-reciter', after.length > 0 && !oldAfter && Math.abs((after[0]?.a ?? -9) - ((s1 || s0)?.a ?? -1)) <= 1, `picked at ${(s1 || s0)?.s}:${(s1 || s0)?.a}: new voice ${after[0] ? `from ayah ${after[0].a} (${after[0].url})` : 'never'}; old voice files after the switch ${oldAfter}; positions ${ws.join(' ')}`);
  check('gl-switch-joins-exact', !j5.late.length, `after the switch: ${j5.exact} sample-exact joins, late ${j5.late.join(', ') || 'none'}`);
  shot('gl-after-switch');
  // 6. Whole-surah reciters still play and light the words.
  for (const [name, id] of [['qurancom-alafasy', 7], ['mp3quran-nufais', 1027]]) {
    await run('window.__pl.stop()'); await sleep(2000); await clear();
    await js(`gl-${name}`, `(() => { localStorage.setItem('reelReciter', '${id}'); return window.__pl.playFrom(1, 1); })()`, 8000);
    const wq = await watch(27, 3); L = await log2();
    if (L.segs.length) log(`gl ${name}: chain files laid while it played ${JSON.stringify(L.segs)}`);
    check(`gl-${name}-plays-and-lights`, words(wq) >= 4 && !L.segs.length, `${words(wq)} distinct lit words; positions ${wq.join(' ')}; chain files ${L.segs.length} (must be 0: whole-surah file)`);
  }
  await js('gl-stop', 'window.__pl.stop()', 1500);
}

// —— momreload (named): run 334 left a moment on screen for good after the page reloaded mid-moment (MomentView@z60 +
// StageView@z61 over the tab bar, no title, no button). 808fab87: the Moment and Stage plugins clear themselves on
// every page start. A reload is fired mid-chest (Goals), mid-streak (Goals) and mid-star (Learn); after each: no
// MomentView over the bar, no rays, Goals/Ranks/Learn taps land; then a normal chest still plays and closes, and Learn
// shows its path people and the own character again (shots mr-learn-before / -after). DevTools is closed during each
// reload (runs 330/331: WebView 109 crashed on reloads with the rig attached).
if (ONLY.includes('momreload') && !over()) { phase = 'momreload';
  const overNow = async () => { try { return JSON.stringify(JSON.parse(await run(BARCHECK)).barCheck.over || []); } catch { return '?'; } };
  const tabsLand = async (name) => {
    const got = [];
    for (const t of ['goals', 'ranks', 'learn']) { await step(`${name}-${t}`, 'tap', tab(t), { wait: 2200 }); got.push(`${t}:${await run('location.hash')}`); }
    return { ok: got.every((g) => g.split(':')[1]?.includes(g.split(':')[0])), got: got.join(' ') };
  };
  await start(rate, 12000);
  await step('mr-learn-before', 'tap', tab('learn'), { wait: 5000 });
  for (const [name, where, hk, ms] of [['mr-chest', 'goals', 'moment:chest', 4500], ['mr-streak', 'goals', 'moment:streak', 2500], ['mr-star', 'learn', 'moment:star', 2500]]) {
    if (over()) break;
    await step(`${name}-at-${where}`, 'tap', tab(where), { wait: 2500 });
    await step(`${name}-show`, 'hook', hook(hk), { wait: ms });
    const before = await overNow();
    shot(`${name}-mid`);
    // Runs 335-337: a reload sent over DevTools and the socket closed 300 ms later may never have run (a busy page at
    // 6x): now the page marks itself and reloads 1.5 s after the socket is closed, and the mark must be gone after.
    const armed = await run(`(() => { window.__mr = 1; setTimeout(() => location.reload(), 1500); return 1; })()`);
    try { ws && ws.close(); } catch { /* gone */ } ws = null; shq('adb forward --remove tcp:9222');
    await sleep(9000); await attach(rate); await sleep(5000);
    const mark = await run('window.__mr'), after = await overNow(); shot(`${name}-after-reload`);
    log(`mr ${name}: reload armed ${armed}, mark after ${mark}; over the bar mid-moment ${before}; after the reload ${after}; pid ${shq(`adb shell pidof ${PKG}`).trim()}`);
    check(`${name}-page-reloaded`, armed === 1 && mark !== 1 && alive(), `reload armed ${armed}; page mark after ${mark} (gone = the page reloaded); app ${alive() ? 'alive' : 'gone'}`);
    check(`${name}-gone-after-reload`, alive() && mark !== 1 && !/MomentView/.test(after), `after a reload mid-moment: over the bar ${after}`);
    const tl = await tabsLand(`${name}-tab`);
    check(`${name}-tabs-answer`, tl.ok, tl.got);
  }
  if (!over()) {
    await step('mr-goals', 'tap', tab('goals'), { wait: 2500 });
    await chest('mr-chest-normal');
    // Plan going native 18 Dec: tidy() takes MomentView off only when the close's fade ends ("gone"), on its frame loop:
    // probe 10 s after the close, after a tab switch, and once the emulator is idle; log the moment's events.
    const tClose = Date.now();
    await sleep(10000); log(`mr probe 10 s after the close: ${await overNow()}`);
    await step('mr-probe-tab', 'tap', tab('ranks'), { wait: 3000 }); log(`mr probe after a tab switch (Ranks): ${await overNow()}`);
    await sleep(30000); log(`mr probe idle (+${Math.round((Date.now() - tClose) / 1000)} s): ${await overNow()}; dumpsys gfx fps n/a`);
    log(`mr moment events since the close:\n${shq(`adb logcat -d -v time | grep -E "MomentPlugin|gone|NativeUiCheck" | tail -25`)}`);
    const after = await overNow(); const tl = await tabsLand('mr-normal-tab');
    check('mr-normal-moment-closes', !/MomentView/.test(after) && tl.ok, `after a normal chest: over the bar ${after}; ${tl.got}`);
    await step('mr-learn-after', 'tap', tab('learn'), { wait: 5000 });
    await sleep(6000); shot('mr-learn-after-11s');
  }
  log(`mr: plugin page-start lines:\n${shq('adb logcat -d -v time | grep -E "page start" | tail -20')}`);
}

// —— fontsig (named): Sentry AYAH-STUDIO-N, a native SIGBUS on the phone. NativeUi.font() wrote the kit's TTFs
// (cache/ui-*.ttf) again in place on every page boot, truncating files that Typefaces map. A language switch reloads
// the page (setLang), so: 10 switches en <-> ar with a kit screen up, Goals/Ranks/Learn after each, then 12 bare reloads
// with Goals scrolled through them; the app's pid must stay the same, no Fatal signal 7, and the font files are listed
// (name, size, inode, mtime) before and after: on the fix they must not change.
if (ONLY.includes('fontsig') && !over()) { phase = 'fontsig';
  const fonts = () => shq(`adb shell "run-as ${PKG} sh -c 'cd cache && stat -c %n:%s:%i:%y ui-*'"`).trim();
  const sig = () => shq('adb logcat -d -b main,crash,system | grep -E "Fatal signal|SIGBUS|signal 7|Tombstone|tombstone" | tail -20').trim();
  await start(rate, 12000);
  await step('fs-goals', 'tap', tab('goals'), { wait: 3000 });
  const pid0 = shq(`adb shell pidof ${PKG}`).trim(), f0 = fonts();
  log(`fs: pid ${pid0}; fonts before:\n${f0}`);
  let lost = '', n = 0;
  // fsquiet: DevTools closed while the page reloads (runs 330/331 both died in WebView's own code on a reload with
  // DevTools attached: is the rig's session part of it?). The 6x throttle goes with it until the next attach.
  const QUIET = ONLY.includes('fsquiet');
  const detach = async () => { if (!QUIET) return; await sleep(300); try { ws && ws.close(); } catch { /* gone */ } ws = null; shq('adb forward --remove tcp:9222'); };
  const reloaded = async (why) => {
    await detach();
    await sleep(QUIET ? 6000 : 2500); await attach(rate); await sleep(5000); n++;
    const pid = shq(`adb shell pidof ${PKG}`).trim();
    if (pid !== pid0 && !lost) lost = `${why}: pid ${pid0} -> ${pid || 'none'}`;
    return pid === pid0;
  };
  for (let i = 0; i < 10 && !over() && !lost; i++) {
    const to = i % 2 ? 'en' : 'ar';
    await step(`fs-lang-${i + 1}-${to}`, 'hook', hook(`qa:lang-${to}`), { wait: 500 });
    if (!(await reloaded(`switch ${i + 1} to ${to}`))) break;
    for (const t of ['goals', 'ranks', 'learn']) await step(`fs-${i + 1}-${t}`, 'tap', tab(t), { wait: 1800 });
    log(`fs: switch ${i + 1} (${to}) pid ${shq(`adb shell pidof ${PKG}`).trim()}; fonts:\n${fonts()}`);
  }
  if (!lost) await step('fs-goals-2', 'tap', tab('goals'), { wait: 3000 });
  for (let i = 0; i < 12 && !over() && !lost; i++) {
    void run('location.reload()');
    for (let k = 0; k < 4; k++) { swipe(540, 1700, 540, 900, 250); swipe(540, 900, 540, 1700, 250); }
    if (!(await reloaded(`bare reload ${i + 1}`))) break;
  }
  const f1 = fonts(), s1 = sig();
  log(`fs: ${n} page boots; fonts after:\n${f1}\nsignals/tombstones in logcat:\n${s1 || '(none)'}`);
  fs.writeFileSync(`${OUT}/fontsig.txt`, `pid ${pid0}\nBEFORE\n${f0}\nAFTER\n${f1}\nLOST ${lost || 'no'}\nLOGCAT\n${s1}\n`);
  check('fs-app-survives', !lost, lost || `same pid ${pid0} through ${n} page boots (10 language switches + bare reloads)`);
  check('fs-no-sigbus', !/signal 7|SIGBUS/.test(s1), s1 ? s1.split('\n').slice(-3).join(' | ') : 'no Fatal signal / SIGBUS in logcat');
  check('fs-fonts-untouched', f0 && f0 === f1, f0 === f1 ? 'cache/ui-*.ttf: same size, inode and mtime after every reload' : 'font files changed between before and after (see fontsig.txt)');
  await step('fs-end', 'shot', () => ({}), { wait: 500 });
}

if (ONLY.includes('reciterar') && !over()) { phase = 'reciterar';
  const uiNodes = () => { const x = shq('adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml'); const o = [];
    for (const mm of x.matchAll(/<node [^>]*>/g)) { const nd = mm[0]; const t = (/ text="([^"]*)"/.exec(nd) || [])[1] || '', d = (/content-desc="([^"]*)"/.exec(nd) || [])[1] || ''; const b = /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(nd); if ((t || d) && b) o.push({ t: t || d, x: (+b[1] + +b[3]) >> 1, y: (+b[2] + +b[4]) >> 1 }); }
    return o; };
  const LATIN = /Alafasy|Mishary|Sudais|Husary|Minshawi|Murattal|Mujawwad|Muallim|AbdulBaset|Rashid/i;
  // The reciter line of the phone's player bar ("Alafasy ▾" under the surah) opens the sheet. Run 323 tapped a fixed
  // place that missed it (the sheet never opened), so: find the name by OCR in the bar, else the measured spot, then
  // check that reciter names fill the screen before reading anything.
  const NAMES = /Sudais|Husary|Hussary|Minshawi|Basit|Shuraim|Ghamdi|Ajmi|Shatri|Dosari|السديس|الحصري|المنشاوي|الباسط|الشريم|الغامدي|العجمي|الشاطري|الدوسري/gi;
  const sheet = async (p, barName, spot) => {
    await step(`${p}-play`, 'hook', hook('qa:play'), { wait: 7000 });
    const lang = globalThis.OCR_LANG; globalThis.OCR_LANG = 'ara+eng';
    try {
      // Run 326: the recording loaded slowly and the "Still loading… / Choose another reciter / Continue" sheet covered
      // the bar; Continue (fixed 540,2208) closes it and leaves the bar showing (with its "loading" text).
      let pre = ocr(`${p}-bar`);
      if (/CHOOSE|ANOTHER|متابعة|اختر|Still|التحميل|CONTINUE/i.test(pre.map((z) => z.t).join(' '))) {
        log(`rn ${p}: slow-loading sheet over the bar, Continue`);
        await step(`${p}-slow-continue`, 'tap', tap(540, 2208), { wait: 3000 }); pre = ocr(`${p}-bar2`);
      }
      // 7265b246: no book button in the bar any more. Away from the page being recited, line 1 (the surah) taps back to
      // it; line 2 ("2:1 · Alafasy ▾") opens the reciter sheet; ⋯ still has "back to the page".
      const L = /ar/.test(p) ? { one: [540, 2008], more: [260, 2032] } : { one: [560, 2008], more: [820, 2032] };
      const isAway = async () => !!(await run(`document.body.classList.contains('listening-away')`));
      await step(`${p}-go-away`, 'route', route('#/s/1/1'), { wait: 4000 });
      const awayBefore = await isAway();
      const aw = ocr(`${p}-bar-away`).filter((z) => z.y > 1960 && z.y < 2130);
      log(`rn ${p}: away from the recited page: listening-away ${awayBefore}, bar words ${JSON.stringify(aw.map((z) => z.t))}`);
      await step(`${p}-more`, 'tap', tap(...L.more), { wait: 3000 });
      const mw = ocr(`${p}-more-sheet`).map((z) => z.t).join(' ');
      check(`${p}-more-has-back-to-page`, /Back to the page|being recited|العودة|الصفحة التي/i.test(mw), `⋯ sheet: ${mw.slice(0, 220)}`);
      await step(`${p}-more-close`, 'key', key('KEYCODE_BACK'), { wait: 2000 });
      if (!(await isAway())) { await step(`${p}-go-away-2`, 'route', route('#/s/1/1'), { wait: 4000 }); }
      const hashAway = String(await run('location.hash'));
      const one = aw.find((z) => /Baq|البق|بقر/.test(z.t));
      const oneXY = one && !/ar/.test(p) ? [one.x + (one.w >> 1), one.y + (one.h >> 1)] : L.one;
      await step(`${p}-surah-back`, 'tap', tap(...oneXY), { wait: 4000 });
      const hashBack = String(await run('location.hash')), awayAfter = await isAway();
      check(`${p}-surah-taps-back`, awayBefore && !awayAfter && /#\/s\/2\b/.test(hashBack), `tap on the surah name at ${oneXY}: ${hashAway} -> ${hashBack}, listening-away ${awayBefore} -> ${awayAfter}`);
      pre = ocr(`${p}-bar-following`);
      const ref = '';
      const bw = pre.filter((z) => z.y > 1960 && z.y < 2130);
      const at = bw.find((z) => barName.test(z.t));
      log(`rn ${p}: bar words ${JSON.stringify(bw.map((z) => z.t))}; reciter ${at ? `"${at.t}" at ${at.x + (at.w >> 1)},${at.y + (at.h >> 1)}` : `not read, measured spot ${spot}`}`);
      let opened = 0, w = '';
      for (const [i, xy] of [at ? [at.x + (at.w >> 1), at.y + (at.h >> 1)] : spot, spot].entries()) {
        await step(`${p}-picker${i ? '-again' : ''}`, 'tap', tap(...xy), { wait: 3500 });
        const sw = ocr(`${p}-sheet`); w = sw.map((z) => z.t).join(' ');
        // The bar's "Al-Baqara" gone from its place also means the sheet is over it (Arabic OCR can miss the names).
        const barGone = !sw.some((z) => z.y > 1960 && z.y < 2130 && /Baqara/i.test(z.t));
        opened = (w.match(NAMES) || []).length;
        if (opened >= 2 || barGone) { log(`rn ${p}: sheet up (${opened} names read, bar covered: ${barGone})`); opened = Math.max(opened, 2); break; }
        log(`rn ${p}: no sheet after the tap at ${xy} (${opened} names read)`);
        if (!i) await step(`${p}-replay`, 'hook', hook('qa:play'), { wait: 5000 });
      }
      check(`${p}-sheet-opens`, opened >= 2, `${opened} reciter names read after tapping the player's reciter line`);
      const nodes = uiNodes().filter((n) => n.y > 300).map((n) => n.t);
      const ws = [w];
      for (const k of [2, 3, 4]) { swipe(540, 1900, 540, 1000); await sleep(1500); ws.push(ocr(`${p}-sheet-${k}`).map((z) => z.t).join(' ')); }
      log(`rn ${p}: sheet OCR ${JSON.stringify(ws.join(' | ')).slice(0, 1400)}`);
      await step(`${p}-close`, 'key', key('KEYCODE_BACK'), { wait: 1500 });
      await run(`globalThis.__check && globalThis.__check.run('qa:stop')`); await sleep(1500);
      const all = `${nodes.join(' ')} ${ws.join(' ')}`;
      return { opened, all, ref, bar: bw.map((z) => z.t).join(' '), latin: (all.match(new RegExp(LATIN.source, 'gi')) || []) };
    } finally { globalThis.OCR_LANG = lang; }
  };
  await start(rate, 3000);
  await run(`localStorage.setItem('uiLang', 'ar')`); await sleep(9000);
  await start(rate, 15000);
  const ar = await sheet('rn-ar', /العفاسي|عفاسي|فاسي/, [530, 2062]);
  const arabicNames = (ar.all.match(/[\u0600-\u06FF]{3,}/g) || []).length;
  log(`rn rn-ar: recording words read ${JSON.stringify(ar.all.match(/مرت\S*|مجو\S*|المعل\S*|معل\S*/g) || [])}`);
  // 307c419b: the player bar names the surah in Arabic in Arabic-script interfaces (was o.meta[].en, "Al-Baqara").
  check('rn-ar-bar-surah', !/Al-|Baq|Faat|loading/i.test(ar.bar), `Arabic bar OCR (judge by the shots ocr-rn-ar-bar*): ${ar.bar}`);
  check('rn-ar-names-arabic', ar.opened >= 2 && ar.latin.length === 0, ar.latin.length ? `English left in the Arabic sheet: ${[...new Set(ar.latin)].join(', ')}` : `no English reciter names or recording words in the Arabic sheet (${arabicNames} Arabic words read)`);
  await run(`globalThis.__check && globalThis.__check.run('qa:rec-search')`); await sleep(2500);
  const rs = JSON.parse((await run('window.__recSearch')) || '{}');
  log(`rn search (Arabic interface): ${JSON.stringify(rs).slice(0, 900)}`);
  const hit = (q, want) => (rs[q] || []).some((x) => want.test(x));
  check('rn-search-english', hit('Alafasy', /العفاسي/) && hit('Sudais', /السديس/) && hit('Husary', /الحصري/), `English spellings -> ${['Alafasy', 'Sudais', 'Husary'].map((q) => `${q}: ${(rs[q] || [])[0] ?? 'nothing'}`).join('; ')}`);
  check('rn-search-arabic', hit('العفاسي', /العفاسي/), `العفاسي -> ${(rs['العفاسي'] || [])[0] ?? 'nothing'}`);
  await run(`localStorage.setItem('uiLang', 'en')`); await sleep(9000);
  await start(rate, 15000);
  const en = await sheet('rn-en', /Alafasy/i, [560, 2062]);
  check('rn-en-bar-surah', /Al/.test(en.bar), `English bar OCR (judge by the shots ocr-rn-en-bar*): ${en.bar}`);
  check('rn-en-names-english', en.opened >= 2 && /Sudais|Husary|Minshawi|Mishary/i.test(en.latin.join(' ')) && !/السديس|الحصري|المنشاوي/.test(en.all), `English sheet: ${[...new Set(en.latin)].slice(0, 8).join(', ') || 'no English names read'}`);
  await run(`globalThis.__check && globalThis.__check.run('qa:rec-search')`); await sleep(2500);
  log(`rn search (English interface): ${String(await run('window.__recSearch')).slice(0, 600)}`);
}

if (ONLY.includes('recite') && !over()) { phase = 'recite';
  const HERE = new URL('.', import.meta.url).pathname;
  shq(`adb shell pm grant ${PKG} android.permission.RECORD_AUDIO`);
  await run(`(() => { localStorage.setItem('reciteTest', '1'); localStorage.removeItem('followBroken'); localStorage.setItem('reciteHide', '0'); return 1; })()`);
  await sleep(9000); await start(rate, 6000);
  const uiAt = (re) => {
    const x = shq('adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml');
    for (const mm of x.matchAll(/<node [^>]*>/g)) {
      const nd = mm[0], t = (/ text="([^"]*)"/.exec(nd) || [])[1] || '', d = (/content-desc="([^"]*)"/.exec(nd) || [])[1] || '';
      const b = /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(nd);
      if ((re.test(t) || re.test(d)) && b && +b[3] > +b[1]) return [(+b[1] + +b[3]) >> 1, (+b[2] + +b[4]) >> 1];
    }
    return null;
  };
  const reciting = async () => !!(await run(`document.body.classList.contains('reciting')`));
  // fd31150c: after leaving Recite the reader stays on the page recited to (the address waited while reciting)
  const stayed = async (name, lo, hi, what) => { const h = (await run('location.hash')) ?? ''; const a = Number((/^#\/s\/2\/(\d+)/.exec(h) ?? [])[1]); check(name, a >= lo && a <= hi, `${what}: hash ${h} (want 2:${lo}-${hi})`); };
  const bars = async (label) => { const v = await run(BARCHECK); log(`rc ${label}: reciting ${await reciting()}, hash ${await run('location.hash')}, tab bar ${v}`); try { return JSON.parse(v).barCheck; } catch { return null; } };
  const feed = (name, expr, o = {}) => step(name, 'hook', () => { void run(expr); return { feed: expr }; }, { gfx: true, uiWait: 800, wait: 2500, ...o });
  const tapIf = async (name, wants, o = {}) => {
    const w = ocr(name);
    for (const want of [].concat(wants)) { const at = find(w, want, o); if (at) { await step(name, 'tap', tap(...at), { wait: 2500 }); return want; } }
    log(`(${name}: none of ${JSON.stringify(wants)} on screen)`); return null;
  };
  const barBtn = (which) => {
    if (which !== 'mic') { const u = uiAt(which === 'stop' ? /^Stop reciting$/ : /^(Hide|Show) the text$/); if (u) return u; }
    const v = shq(`python3 ${HERE}rcbar.py ${shot('_rcbar')}`).trim().split(' ').map(Number);
    if (v.length !== 4) return null;
    const y = (v[2] + v[3] - 12) >> 1; // round buttons (the bar's 4 dp edge left out): X 40 dp at the left, eye 40 dp and mic 46 dp at the right (reciteBars.ts)
    return { stop: [v[0] + 90, y], hide: [v[1] - 252, y], mic: [v[1] - 99, y] }[which];
  };
  const openRecite = async (name) => {
    let at = null, how = '', on = false;
    // the reader's teal title bar (Listen, Memorise, Recite) is down: rows 150-380 mostly teal (run 285: 0.95 down, 0.0 up)
    const titleDown = () => Number(shq(`python3 -c "import numpy as n;from PIL import Image as I;a=n.asarray(I.open('${shot('_title')}').convert('RGB'),dtype=n.int16)[150:380];r,g,b=a[...,0],a[...,1],a[...,2];print(round(float(((g>r+40)&(g>b+5)).mean()),2))"`)) > 0.5;
    for (let k = 0; k < 2 && !on; k++) {
      // a page tap brings the title bar down (a second one sends it away again): tap only while it is up
      if (!titleDown()) { shq('adb shell input tap 540 1250'); await sleep(2500); for (let i = 0; i < 4 && !titleDown(); i++) await sleep(1000); }
      const w = ocr(`${name}-find${k ? '-2' : ''}`); at = find(w, 'Recite', { ymax: 1200 }); how = 'ocr';
      if (!at) { const l = find(w, 'Listen', { ymax: 1200 }) || find(w, 'Memorise', { ymax: 1200 }); if (l) { at = [887, l[1]]; how = 'row of Listen/Memorise'; } }
      // white on violet / green on white can both escape tesseract (dark, runs 279/280): the tile's place on the 360 dp reader
      if (!at) { at = [887, 597]; how = 'fixed place'; }
      await step(k ? `${name}-2` : name, 'tap', tap(...at), { wait: 3000 });
      on = await reciting();
    }
    check(`${name}-on`, on, `body.reciting ${on} after the Recite tap at ${at} (${how})`);
    return on;
  };
  for (const m of ['dark', 'light']) {
    if (over()) break;
    const p = `rc-${m}`;
    void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: '${m}', hash: location.hash })`); await sleep(6000); await attach(rate); await run(HOOK); await sleep(2000);
    await step(`${p}-page2`, 'route', route('#/s/2/1'), { wait: 5000 });
    if (!ONLY.includes('rc282') && await openRecite(`${p}-open`)) {
    const b0 = await bars(`${p}-open`);
    check(`${p}-tabbar-away`, !b0 || b0.away || b0.vis !== 0 || !b0.drawn, `tab bar while reciting: ${JSON.stringify(b0)}`);
    await feed(`${p}-say12`, '__reciteSay(12)');
    await feed(`${p}-say12b`, '__reciteSay(12)');
    await feed(`${p}-skip3`, '__reciteSay(12, 5, -1, 3)'); // 3 words left out (one left out is "unclear" by design)
    await feed(`${p}-say20`, '__reciteSay(20)', { wait: 4000 }); // the ayah with the skip ends: its dot, then the card
    if (await tapIf(`${p}-card-more`, ['More'])) shot(`${p}-card-more-open`);
    await tapIf(`${p}-card-good`, ['Good']);
    await tapIf(`${p}-card-next`, ['Next', 'Close']);
    for (let i = 1; i <= 3; i++) await feed(`${p}-onward-${i}`, '__reciteSay(25)', { wait: 3500 }); // on to the next page (its words added)
    await tapIf(`${p}-card2`, ['Next', 'Close']);
    await bars(`${p}-onward`);
    // a page tap while reciting (mushaf thread: tab and player bars stay away; run 271: it dropped the title bar and the tab bar came back under the Recite bar)
    await step(`${p}-page-tap`, 'tap', tap(540, 1250), { wait: 2500 });
    const b1 = await bars(`${p}-page-tap`);
    check(`${p}-page-tap-tabbar-away`, !b1 || b1.away || b1.vis !== 0 || !b1.drawn, `after a page tap while reciting: ${JSON.stringify(b1).slice(0, 160)}`);
    if (await reciting()) { shq('adb shell input tap 540 1250'); await sleep(2500); shot(`${p}-page-tap-2`); }
    const hb = barBtn('hide');
    if (hb) {
      await step(`${p}-hide`, 'tap', tap(...hb), { wait: 2500 });
      await feed(`${p}-hide-say8`, '__reciteSay(8)', { wait: 3000 });
      await step(`${p}-show`, 'tap', tap(...(barBtn('hide') || hb)), { wait: 2500 });
    } else log(`?? ${p}: no Recite bar found for Hide the text`);
    const sb = barBtn('stop');
    if (sb) {
      // light: end with the Android back after the page turn, no card up (ad687ad6: a page turn kept wiping Recite's
      // history entry, so back only said "press again"); dark keeps the X. Back failing falls back to the X.
      let backed = false;
      if (m === 'light') {
        log(`rc ${p}-before-back: hash ${await run('location.hash')}, history.state ${await run('JSON.stringify(history.state)')}`);
        await step(`${p}-back-stop`, 'key', key(4), { wait: 3500, gfx: true });
        backed = !(await reciting());
        check(`${p}-back-after-turn`, backed, `Android back after a page turn, no card up: reciting ${!backed}, hash ${await run('location.hash')}`);
      }
      if (!backed) await step(`${p}-stop`, 'tap', tap(...(barBtn('stop') || sb)), { wait: 3500, gfx: true });
      if (!(await tapIf(`${p}-finish-continue`, ['Continue', 'CONTINUE']))) await step(`${p}-finish-continue-place`, 'tap', tap(708, 2197), { wait: 2500 }); // white on dark green escapes tesseract
      await sleep(2000); shot(`${p}-after-finish`); await bars(`${p}-after-finish`);
      check(`${p}-finish-ends`, !(await reciting()), 'Recite off after the finish page');
      await stayed(`${p}-stays-on-page`, 6, 16, 'after the finish page (recited 2:1 to 2:13, page 3)');
    } else log(`?? ${p}: no Recite bar found for X`);
    }
    // 2:282: six words left out in one ayah (two 3-word gaps) -> "Let's go slower"; then the Android back ends the mode
    await step(`${p}-page48`, 'route', route('#/s/2/282'), { wait: 5000 });
    await clearPopups(`${p}-clear48`); // a day change mid-run brings the week's gift calendar (run 279 at 00:03)
    if (await openRecite(`${p}-open2`)) {
      await feed(`${p}-p48-say6`, '__reciteSay(6)');
      // two 3-word gaps in the same ayah = 6 shown mistakes (> 3): one wrong word as 'قال' gave only 2 cards of 4 in run 288
      for (let i = 1; i <= 2; i++) await feed(`${p}-p48-gap-${i}`, '__reciteSay(12, 4, -1, 3)', { wait: 1500 });
      await feed(`${p}-p48-end`, '__reciteSay(140)', { wait: 4500 });
      const w = ocr(`${p}-slower`); check(`${p}-slower-card`, !!find(w, 'slower'), find(w, 'slower') ? '"Let\'s go slower" up' : 'no "slower" on screen');
      await tapIf(`${p}-slower-next`, ['Next', 'Close']);
      log(`rc ${p}-before-back: hash ${await run('location.hash')}, history.state ${await run('JSON.stringify(history.state)')}`);
      await step(`${p}-android-back`, 'key', key(4), { wait: 3000 });
      const on = await reciting(), h = await run('location.hash');
      check(`${p}-back-ends`, !on && /^#\/s\//.test(h ?? ''), `after Android back: reciting ${on}, ${h}, history.state ${await run('JSON.stringify(history.state)')}, focus ${shq('adb shell dumpsys window | grep mCurrentFocus').trim()}`);
      await sleep(1500); shot(`${p}-after-back`); await bars(`${p}-after-back`);
      if (on) { // run 288: back did nothing while a card was up; does a second press (card closed first?) end it
        await step(`${p}-android-back-2`, 'key', key(4), { wait: 3000 });
        log(`rc ${p}-back-2: reciting ${await reciting()}, hash ${await run('location.hash')}`); shot(`${p}-after-back-2`);
      }
      if (!(await tapIf(`${p}-p48-continue`, ['Continue', 'CONTINUE']))) await step(`${p}-p48-continue-place`, 'tap', tap(708, 2197), { wait: 2500 });
      await sleep(2000); shot(`${p}-p48-after-finish`);
      await stayed(`${p}-p48-stays-on-page`, 283, 286, 'after back + finish (recited 2:282 to 2:284, page 49)');
      if (m === 'light') { // leaving Recite by a route change (a tab) lands on that tab, not back on the reader
        await step(`${p}-page2-again`, 'route', route('#/s/2/1'), { wait: 5000 });
        if (await openRecite(`${p}-open3`)) {
          await feed(`${p}-open3-say12`, '__reciteSay(12)');
          await step(`${p}-leave-to-ranks`, 'route', route('#/ranks'), { wait: 5000 });
          const h1 = await run('location.hash'), r1 = await reciting();
          await sleep(3000); const h2 = await run('location.hash'); shot(`${p}-left-to-ranks`);
          check(`${p}-leave-by-tab`, !r1 && /^#\/ranks/.test(h1 ?? '') && /^#\/ranks/.test(h2 ?? ''), `route to #/ranks while reciting: reciting ${r1}, hash ${h1}, 3 s later ${h2}`);
        }
      }
    }
  }
  void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: 'dark', hash: location.hash })`); await sleep(6000); await attach(rate); await run(HOOK);
}

if (ONLY.includes('goalsprof') && !over()) {
  const metr = async () => { const m = (await send('Performance.getMetrics')).result?.metrics ?? []; const o = {}; for (const x of m) if (/TaskDuration|ScriptDuration|LayoutDuration|RecalcStyleDuration|JSHeapUsedSize|Nodes|LayoutCount/.test(x.name)) o[x.name] = Math.round(x.value * 1000) / 1000; return o; };
  await send('Performance.enable'); await send('Profiler.enable'); await send('Profiler.setSamplingInterval', { interval: 1000 });
  await step('prof-goals-1', 'tap', tab('goals'), { wait: 25000 });
  const sum = [];
  for (const i of [2, 3]) {
    await step(`prof-read-${i}`, 'tap', tab('read'), { wait: 5000 });
    const m0 = await metr(); await send('Profiler.start');
    await step(`prof-goals-${i}`, 'tap', tab('goals'), { wait: 20000, shot: true });
    const pr = (await send('Profiler.stop')).result?.profile; const m1 = await metr();
    const d = {}; for (const k of Object.keys(m1)) d[k] = Math.round(((m1[k] ?? 0) - (m0[k] ?? 0)) * 1000) / 1000;
    let top = [];
    if (pr) {
      fs.writeFileSync(`${OUT}/goals-open-${i}.cpuprofile`, JSON.stringify(pr));
      const dt = pr.samples?.length ? (pr.endTime - pr.startTime) / pr.samples.length / 1000 : 1, agg = new Map();
      for (const n of pr.nodes) { const c = n.callFrame, k = `${c.functionName || '(anon)'} ${String(c.url).split('/').pop()}:${c.lineNumber + 1}:${c.columnNumber + 1}`; agg.set(k, (agg.get(k) ?? 0) + (n.hitCount ?? 0) * dt); }
      top = [...agg].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => `${Math.round(v)} ms  ${k}`);
    }
    sum.push(`== Goals open ${i} (20 s after the tap)\nmetrics before ${JSON.stringify(m0)}\nmetrics after  ${JSON.stringify(m1)}\ndelta (s)      ${JSON.stringify(d)}\ntop self time:\n${top.join('\n')}\n`);
    log(`goalsprof ${i}: TaskDuration +${d.TaskDuration} s, ScriptDuration +${d.ScriptDuration} s, LayoutDuration +${d.LayoutDuration} s; top: ${top.slice(0, 3).join(' | ')}`);
  }
  fs.writeFileSync(`${OUT}/goals-prof.txt`, sum.join('\n'));
  await send('Profiler.disable');
}
// Start-up profile (named only; 14 Dec: cold start looked 2x slower on 5e51c72b): launch, attach as soon as DevTools is
// up, then a 1 ms CPU profile + every network request for 10 s, twice. Writes start-N.cpuprofile, start-prof.txt (top
// self time, metrics, requests slower than 1 s or failed); [kit]/[nbar] lines stay in native-lines.txt.
if (ONLY.includes('startprof') && !over()) { phase = 'startprof';
  const sum = [];
  const mode = async (m) => { void run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: '${m}', hash: location.hash })`); await sleep(6000); await attach(rate); await run(HOOK); await sleep(9000); log(`startprof: app set to ${m}`); };
  if (ONLY.includes('startlight')) await mode('light');
  if (ONLY.includes('startlite')) { await run(`localStorage.setItem('liteMode', 'on')`); await sleep(9000); log('startprof: lite mode on'); }
  sum.push(`mode: ${ONLY.includes('startlight') ? 'light' : 'dark'}${ONLY.includes('startlite') ? ' + lite' : ''}`);
  for (const i of [1, 2]) {
    shq(`adb shell am force-stop ${PKG}`); await sleep(4000);
    const t0 = Date.now(); shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
    await attach(rate); const ta = Date.now() - t0;
    const sch = await schemeProbe(`startprof ${i} at attach (+${Date.now() - t0} ms)`);
    const reqs = new Map(), prev = ws.onmessage;
    ws.onmessage = (m) => { try { const d = JSON.parse(m.data); const p = d.params ?? {};
      if (d.method === 'Network.requestWillBeSent') reqs.set(p.requestId, { url: p.request.url, t: p.timestamp });
      else if (d.method === 'Network.loadingFinished' && reqs.has(p.requestId)) reqs.get(p.requestId).ms = Math.round((p.timestamp - reqs.get(p.requestId).t) * 1000);
      else if (d.method === 'Network.loadingFailed' && reqs.has(p.requestId)) Object.assign(reqs.get(p.requestId), { ms: Math.round((p.timestamp - reqs.get(p.requestId).t) * 1000), failed: p.errorText }); } catch { /* */ } prev(m); };
    await send('Network.enable'); await send('Performance.enable'); await send('Profiler.enable'); await send('Profiler.setSamplingInterval', { interval: 1000 }); await send('Profiler.start');
    const tp = Date.now() - t0; await sleep(10000);
    const pr = (await send('Profiler.stop')).result?.profile;
    const m = (await send('Performance.getMetrics')).result?.metrics ?? []; const met = {}; for (const x of m) if (/TaskDuration|ScriptDuration|LayoutDuration|RecalcStyleDuration|JSHeapUsedSize|Nodes/.test(x.name)) met[x.name] = Math.round(x.value * 1000) / 1000;
    const first = await run(`(JSON.parse(localStorage.getItem('perfLog') || '[]').slice(-3))`);
    let top = [];
    if (pr) {
      fs.writeFileSync(`${OUT}/start-${i}.cpuprofile`, JSON.stringify(pr));
      const dt = pr.samples?.length ? (pr.endTime - pr.startTime) / pr.samples.length / 1000 : 1, agg = new Map();
      for (const n of pr.nodes) { const c = n.callFrame, k = `${c.functionName || '(anon)'} ${String(c.url).split('/').pop()}:${c.lineNumber + 1}:${c.columnNumber + 1}`; agg.set(k, (agg.get(k) ?? 0) + (n.hitCount ?? 0) * dt); }
      top = [...agg].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, v]) => `${Math.round(v)} ms  ${k}`);
    }
    const all = [...reqs.values()], slow = all.filter((r) => r.failed || r.ms == null || r.ms > 1000);
    ws.onmessage = prev; await send('Network.disable');
    sum.push(`== start ${i}: DevTools up ${ta} ms after launch, profile from ${tp} ms for 10 s\nscheme at attach ${sch}\nperfLog ${JSON.stringify(first)}\nmetrics ${JSON.stringify(met)}\nrequests ${all.length}, slow/failed/unfinished ${slow.length}:\n${slow.map((r) => `  ${r.failed ? 'FAILED ' + r.failed : r.ms == null ? 'UNFINISHED' : r.ms + ' ms'}  ${r.url.slice(0, 160)}`).join('\n')}\ntop self time:\n${top.join('\n')}\n`);
    log(`startprof ${i}: DevTools ${ta} ms, ${all.length} requests (${slow.length} slow/failed), ScriptDuration ${met.ScriptDuration} s; top: ${top.slice(0, 3).join(' | ')}`);
    if (ONLY.includes('tapprof')) {
      // CPU profile around the first Goals tap after the start (frame thread 14 Dec: slow first taps in light).
      await send('Profiler.setSamplingInterval', { interval: 1000 }); await send('Profiler.start');
      await step(`sp-${i}-goals`, 'tap', tab('goals'), { wait: 3000 });
      const tpr = (await send('Profiler.stop')).result?.profile;
      if (tpr) {
        fs.writeFileSync(`${OUT}/tap-${i}.cpuprofile`, JSON.stringify(tpr));
        const dt = tpr.samples?.length ? (tpr.endTime - tpr.startTime) / tpr.samples.length / 1000 : 1, agg = new Map();
        for (const n of tpr.nodes) { const c = n.callFrame, k = `${c.functionName || '(anon)'} ${String(c.url).split('/').pop()}:${c.lineNumber + 1}:${c.columnNumber + 1}`; agg.set(k, (agg.get(k) ?? 0) + (n.hitCount ?? 0) * dt); }
        const ttop = [...agg].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => `${Math.round(v)} ms  ${k}`);
        sum.push(`== first Goals tap after start ${i}: profile ${Math.round((tpr.endTime - tpr.startTime) / 1000)} ms\ntop self time:\n${ttop.join('\n')}\n`);
        log(`tapprof ${i}: ${ttop.slice(0, 3).join(' | ')}`);
      } else log(`tapprof ${i}: no profile came back`);
    } else await step(`sp-${i}-goals`, 'tap', tab('goals'), { wait: 3000 });
    await step(`sp-${i}-ranks`, 'tap', tab('ranks'), { wait: 3000 });
  }
  fs.writeFileSync(`${OUT}/start-prof.txt`, sum.join('\n'));
  await send('Profiler.disable');
  if (ONLY.includes('startlite')) { await run(`localStorage.setItem('liteMode', 'off')`); await sleep(9000); }
  if (ONLY.includes('startlight')) await mode('dark');
}
// 10b. The phone's text size at 130% (12 Dec batch: kit text follows it): Goals, Learn, a lesson, Me, the Read bars.
phase = 'fontscale';
if (ONLY.includes(phase) && !over()) {
  shq('adb shell settings put system font_scale 1.3'); await sleep(1500);
  await start(rate, 8000);
  const cut = (w) => w.filter((z) => /…$|\.\.\.$/.test(z.t)).map((z) => z.t);
  for (const [t, open] of [['goals', tab('goals')], ['learn', tab('learn')], ['me', tab('me')], ['read', tab('read')]]) {
    await step(`fs13-${t}`, 'tap', open, { wait: 3000 }); await clearPopups(`fs13-${t}-clear`);
    if (t === 'read') { shq('adb shell input tap 540 1250'); await sleep(1800); }
    const w = ocr(`fs13-${t}`, shot(`fs13-${t}-shot`)), c = cut(w);
    check(`fs13-${t}-no-cut-text`, !c.length, c.length ? `cut with dots: ${c.slice(0, 6).join(' | ')}` : 'no word ends in dots');
    if (t !== 'read') { swipe(540, 1900, 540, 900); await sleep(1500); const w2 = ocr(`fs13-${t}-2`, shot(`fs13-${t}-scrolled`)), c2 = cut(w2); check(`fs13-${t}-no-cut-text-2`, !c2.length, c2.length ? `scrolled: ${c2.slice(0, 6).join(' | ')}` : 'scrolled: no word ends in dots'); }
  }
  await step('fs13-lesson-open', 'route', route(await lessonHash()), { wait: 5000 }); await clearPopups('fs13-lesson-clear');
  { const w = ocr('fs13-lesson', shot('fs13-lesson')), c = cut(w); check('fs13-lesson-no-cut-text', !c.length, c.length ? `cut with dots: ${c.slice(0, 6).join(' | ')}` : 'no word ends in dots'); }
  shq('adb shell settings put system font_scale 1.0');
}

// 11. Speed budgets (12 Dec): fail when a measure is more than 10% worse than the last green run of its phase
// (perf-baseline.json). Cold start to first screen (the app's own clock, also sent to Sentry), tab to screen shown,
// and moment fps median. A small floor keeps emulator noise from failing: 100 ms (start), 40 ms (screens), 1.5 fps.
{
  const base = (() => { try { return JSON.parse(fs.readFileSync(new URL('./perf-baseline.json', import.meta.url), 'utf8')); } catch { return {}; } })();
  const cur = {}, med = (a) => { const b = a.filter((x) => x > 0).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };
  const st = (re) => steps.filter((x) => re.test(x.name));
  const start = med(st(/^cold-start-\d/).map((x) => x.firstScreenMs || 0)); if (start) cur['start:first-screen'] = start;
  for (const x of st(/^(cold|warm)-tab-(?!read)/)) if (x.showMs > 0) cur[`screen:${x.name}`] = x.showMs; // Read's show is its bars, not the page
  const fps = med(steps.filter((x) => x.fps > 0 && x.frames > 25 && ['moments', 'momscroll', 'powerups'].includes(x.phase)).map((x) => x.fps)); if (fps) cur['fps:moments'] = fps;
  const fpsL = med(steps.filter((x) => x.fps > 0 && x.phase === 'lesson' && /green-button/.test(x.name) && x.frames > 25).map((x) => x.fps)); // answer steps that animated (>25 frames): the others are a still sheet (native thread 12 Dec) if (fpsL) cur['fps:lesson'] = fpsL;
  phase = 'budget';
  for (const [k, v] of Object.entries(cur)) {
    let b = base.values?.[k];
    if (!b) { log(`budget ${k}: ${v} (no baseline yet: this run sets it)`); continue; }
    const isFps = k.startsWith('fps:'), floor = k.startsWith('start:') ? 100 : isFps ? 1.5 : 40;
    const b0 = b; if (k.startsWith('screen:')) b = Math.max(b, 80); // the tab clock resolves ~80 ms (from the adb command's return)
    const bad = isFps ? v < b * 0.9 && b - v > floor : v > b * 1.1 && v - b > floor;
    steps.push({ name: `budget-${k.replace(/[:]/g, '-')}`, phase, kind: 'check', ok: !bad, note: `${v}${isFps ? ' fps' : ' ms'} vs baseline ${b} (${base.from ?? '?'})` }); save();
    log(`${bad ? 'FAIL' : 'PASS'} budget ${k}: ${v} vs ${b}`);
  }
  // Next baseline: this run's values for every phase with no failed check (I commit it after review).
  const failed = new Set(steps.filter((x) => x.kind === 'check' && !x.ok).map((x) => x.phase));
  const ph = { 'start:': 'cold', 'screen:': 'cold', 'fps:moments': 'moments', 'fps:lesson': 'lesson' };
  const next = { from: `run ${process.env.GITHUB_RUN_NUMBER ?? '?'} on ${process.env.APP_SHA ?? (fs.existsSync(`${OUT}/APP_COMMIT`) ? fs.readFileSync(`${OUT}/APP_COMMIT`, 'utf8').trim() : '?')}`, values: { ...(base.values ?? {}) } };
  for (const [k, v] of Object.entries(cur)) { const p = Object.entries(ph).find(([pre]) => k.startsWith(pre))?.[1]; if (!failed.has(p)) next.values[k] = v; }
  fs.writeFileSync(`${OUT}/perf.json`, JSON.stringify({ current: cur, baseline: base, next }, null, 1));
}
fs.writeFileSync(`${OUT}/logcat-full.txt`, shq('adb logcat -d -v time | grep -iE "AndroidRuntime|FATAL|NativeUi|Moment|Stage|chromium" | tail -800'));
logcat.kill(); try { process.kill(-natLines.pid, 'SIGKILL'); } catch { /* gone */ }
save();
log('done');
process.exit(0);
