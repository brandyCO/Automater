// Records character moments from the REAL native scene, frame by frame: the app's stage and moments run on a clock this
// script holds (Stage.clock, debuggable builds only) and moves on 1/60 s at a time; after each step the phone draws that
// exact moment and the screen is grabbed. The page's own timers and performance.now are held the same way, so nothing
// on the page runs ahead while a frame is being grabbed. Then LIVE: each moment played for real at the WebView CPU rates
// asked (1, 6, 12, lite), with the page's long tasks and the phone's own frame counts. Usage: node rec.mjs OUTDIR
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const OUT = process.argv[2] ?? 'out';
const PKG = 'com.brandyco.ayahstudio';
// MOMENTS: hook names without "moment:", each optionally with its own frame count ("fire7:240")
const SPEC = (process.env.MOMENTS || 'row5,row10').split(',').map((s) => s.trim()).filter(Boolean);
const FRAMES = Number(process.env.FRAMES || 100);
const MOMENTS = SPEC.map((s) => s.split(':')[0]);
const FRAMES_OF = Object.fromEntries(SPEC.map((s) => [s.split(':')[0], Number(s.split(':')[1]) || FRAMES]));
const FIG = process.env.FIG || '02010110000000';
const PERSONA = process.env.PERSONA || 'cheerful';
const ROUTE = process.env.ROUTE || '#/learn';
const LIVE = (process.env.LIVE || '').split(',').map((s) => s.trim()).filter(Boolean);
const STEP = 1000 / 60;
fs.mkdirSync(`${OUT}/frames`, { recursive: true });
const sh = (c, t = 90000) => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20, timeout: t }).trim();
const shq = (c, t) => { try { return sh(c, t); } catch { return ''; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T0 = Date.now();
const log = (s) => { const l = `[${((Date.now() - T0) / 1000).toFixed(0).padStart(4)}s] ${s}`; console.log(l); fs.appendFileSync(`${OUT}/log.txt`, l + '\n'); };
setTimeout(() => { log('!! watchdog: 50 min'); process.exit(5); }, 50 * 60000).unref();
process.on('unhandledRejection', (e) => log(`!! unhandled: ${e?.stack ?? e}`));

// —— the WebView over DevTools ——
let ws = null, id = 0;
const waiting = new Map();
async function attach(rate = 1) {
  ws = null;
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
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); return; }
    if (d.method === 'Runtime.exceptionThrown') fs.appendFileSync(`${OUT}/errors.txt`, `[exception] ${d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text}\n`);
    else if (d.method === 'Runtime.consoleAPICalled' && (d.params.type === 'error' || d.params.type === 'warning')) {
      const line = d.params.args.map((x) => x.value ?? x.description ?? x.type).join(' ');
      if (!/Failed to load resource|net::ERR|favicon/.test(line)) fs.appendFileSync(`${OUT}/errors.txt`, `[${d.params.type}] ${line.slice(0, 600)}\n`);
    }
  };
  await send('Runtime.enable');
  await send('Emulation.setCPUThrottlingRate', { rate });
  return true;
}
const send = (method, params = {}, ms = 60000) => new Promise((r) => {
  if (!ws || ws.readyState !== 1) return r({});
  const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params }));
  setTimeout(() => { if (waiting.delete(i)) r({}); }, ms);
});
const run = async (e, ms) => {
  const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }, ms);
  if (r.result?.exceptionDetails) log(`!! eval: ${(r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text ?? '').slice(0, 300)}`);
  return r.result?.result?.value;
};
// every native call the page makes, with its page time (to see when a moment and its leap reached the phone)
const HOOK = `(() => { const C = window.Capacitor; if (!C || C.__qa) return 1; C.__qa = 1; window.__calls = []; const np = C.nativePromise.bind(C);
  C.nativePromise = (p, m, o) => { window.__calls.push([p, m, performance.now()]); return np(p, m, o); }; return 1; })()`;
// The page's clock held with the phone's: timers of 100 ms or more and performance.now wait for __vt.advance().
const VT = `(() => { if (window.__vt) return 1;
  const st = window.setTimeout.bind(window), si = window.setInterval.bind(window), ct = window.clearTimeout.bind(window), ci = window.clearInterval.bind(window);
  const pn = performance.now.bind(performance);
  let on = false, v = 0, seq = 1; const q = new Map(), real = new Map();
  performance.now = () => (on ? v : pn());
  window.setTimeout = (f, d, ...a) => { d = Number(d) || 0; if (!on || d < 100 || typeof f !== 'function') return st(f, d, ...a); const k = 2e9 + seq++; q.set(k, { at: v + d, f, a }); return k; };
  window.setInterval = (f, d, ...a) => { d = Number(d) || 0; if (!on || d < 100 || typeof f !== 'function') return si(f, d, ...a); const k = 2e9 + seq++; q.set(k, { at: v + d, every: d, f, a }); return k; };
  const clr = (k) => { if (q.delete(k)) return; if (real.has(k)) { const r = real.get(k); real.delete(k); ct(r); ci(r); return; } ct(k); ci(k); };
  window.clearTimeout = clr; window.clearInterval = clr;
  window.__vt = {
    start() { if (!on) { v = pn(); on = true; } return v; },
    advance(ms) {
      v += ms;
      for (const [k, e] of [...q.entries()].sort((x, y) => x[1].at - y[1].at)) {
        if (!q.has(k) || e.at > v) continue;
        if (e.every) e.at += e.every; else q.delete(k);
        try { e.f(...e.a); } catch (x) { console.error('vt', x); }
      }
      return v;
    },
    stop() {
      if (!on) return 0;
      on = false;
      for (const [k, e] of q) real.set(k, e.every ? si(e.f, e.every, ...e.a) : st(e.f, Math.max(0, e.at - v), ...e.a));
      q.clear();
      return 1;
    },
  };
  return 1; })()`;

async function start(rate = 1) {
  shq(`adb shell am force-stop ${PKG}`);
  await sleep(1500);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await attach(rate);
}
async function ready(ms = 60000) {
  for (let i = 0; i < ms / 250; i++) { const v = await run(`location.protocol.startsWith('http') && document.readyState === 'complete' ? location.origin : ''`); if (v) return v; await sleep(250); }
  return '';
}
// The emulator's launcher sometimes stops answering behind the app (run 4: "Pixel Launcher isn't responding" over every
// frame): no error dialogs at all, and one that shows anyway is closed and its app stopped (never ours).
const noAnr = () => {
  const f = shq('adb shell dumpsys window | grep -E "mCurrentFocus|Not Responding"');
  if (!/not responding/i.test(f)) return;
  const pkg = /Not Responding: ([\w.]+)/i.exec(f)?.[1];
  log(`ANR dialog over the screen: ${pkg ?? f.slice(0, 120)}`);
  shq('adb shell input keyevent KEYCODE_BACK');
  if (pkg && pkg !== PKG) shq(`adb shell am force-stop ${pkg}`);
};
const shot = (f) => { try { fs.writeFileSync(f, execSync('adb exec-out screencap -p', { maxBuffer: 64 << 20, timeout: 30000 })); return true; } catch { return false; } };

const FLAGS = { onboarded: '1', guideSeen: '1', tourSeen: '1', seasonTeaser: '1', seasonTeaserYear: '9999', mushafAsked: '1', mushafHint: '1', welcomed: '1',
  welcomeSeen: '1', obDone: '1', whyHere: '[]', comebackSeen: '9999-12-31', appCheck: '1', liteMode: 'off', courseNow: 'arbain', uiLang: 'en',
  rankFigure: FIG, figPersona: PERSONA };
const setFlags = (extra = {}) => `(() => { for (const [k, v] of Object.entries(${JSON.stringify({ ...FLAGS, ...extra })})) localStorage.setItem(k, v);
  localStorage.setItem('weekGiftPopped', new Date().toDateString()); localStorage.removeItem('obProgress'); localStorage.removeItem('momentLight'); return 1; })()`;

async function boot(extra = {}, rate = 1) {
  for (let k = 0; k < 3; k++) {
    await run(setFlags(extra));
    await sleep(9000); // Chromium writes localStorage to disk seconds later: a force-stop before that loses it
    await start(rate); await ready(); await sleep(4000);
    const st = await run(`[localStorage.getItem('onboarded'), localStorage.getItem('appCheck'), localStorage.getItem('rankFigure'), localStorage.getItem('liteMode')].join('|')`);
    log(`flags after restart ${k + 1}: ${st}`);
    if (st && st.startsWith('1|1|' + FIG)) break;
  }
  await run(HOOK);
}

const moved = (o) => JSON.stringify(o);
log(`android ${shq('adb shell getprop ro.build.version.sdk')}, WebView ${shq('adb shell dumpsys package com.google.android.webview | grep -m1 versionName')}`);
shq('adb shell settings put global hide_error_dialogs 1');
shq('adb shell settings put global anr_show_background 0');
await start(1);
log(`origin ${await ready()}`);
await sleep(3000);
await boot();
await sleep(35000); // the first start after install: everything made once
await run(`location.hash = ${JSON.stringify(ROUTE)}`);
await sleep(9000);
shot(`${OUT}/screen-before.png`);
log(`checks: ${await run(`globalThis.__check ? globalThis.__check.names.filter((n) => /^moment:(row|fire|power)/.test(n)).join(',') : 'NO __check'`)}`);

// —— frame by frame ——
await run(VT);
for (const m of MOMENTS) {
  const dir = `${OUT}/frames/${m}`; fs.mkdirSync(dir, { recursive: true });
  noAnr();
  const held = await run(`window.Capacitor.Plugins.Stage.clock({ hold: true }).then((x) => (window.__vt.start(), x))`);
  log(`${m}: clock ${moved(held)}`);
  if (!held || !held.held) { log(`!! ${m}: the clock did not hold`); continue; }
  await run(`(window.__calls.length = 0, 1)`);
  const t0 = Date.now();
  await run(`globalThis.__check.run('moment:${m}')`);
  // the moment and the leap have reached the phone (the clock stands still meanwhile, so waiting costs nothing)
  let calls = '';
  for (let i = 0; i < 120; i++) {
    calls = await run(`window.__calls.map((c) => c[0] + '.' + c[1]).join(' ')`) ?? '';
    if (/Stage\.act/.test(calls) && /Moment\.play/.test(calls)) break;
    await sleep(250);
  }
  log(`${m}: ready after ${Date.now() - t0} ms: ${calls.slice(0, 400)}`);
  await sleep(2500); // pictures decoded off the main thread
  let lastT = 0;
  const NF = FRAMES_OF[m];
  for (let i = 0; i < NF; i++) {
    const t = await run(`window.Capacitor.Plugins.Stage.clock({ step: ${i ? STEP : 0} }).then((x) => (window.__vt.advance(${i ? STEP : 0}), x.t))`, 30000);
    if (typeof t !== 'number') { log(`!! ${m}: step ${i} got no answer`); break; }
    if (!shot(`${dir}/f${String(i).padStart(4, '0')}.png`)) log(`!! ${m}: no picture at frame ${i}`);
    lastT = t;
    if (i % 20 === 0) log(`${m}: frame ${i} at ${t.toFixed(1)}`);
    if (i % 10 === 9) noAnr();
  }
  log(`${m}: ${NF} frames, clock moved ${(lastT - held.t).toFixed(1)} ms`);
  await run(`window.Capacitor.Plugins.Stage.clock({ hold: false }).then(() => window.__vt.stop())`);
  await sleep(1500);
  // a moment that waits for Continue (the fire day) is closed as Escape closes it
  await run(`(document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })), 1)`);
  await sleep(2500);
}

// —— live: each moment played for real at each CPU rate ——
const live = [];
const LT = `(() => { window.__lt = []; try { window.__lto?.disconnect(); window.__lto = new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([Math.round(e.startTime), Math.round(e.duration)]); }); window.__lto.observe({ type: 'longtask' }); } catch (e) { window.__lt = ['no longtask: ' + e]; } return 1; })()`;
for (const r of LIVE) {
  const lite = r === 'lite', rate = lite ? 6 : Number(r) || 1;
  if (lite) { await boot({ liteMode: 'on' }, 1); await sleep(15000); await run(`location.hash = ${JSON.stringify(ROUTE)}`); await sleep(8000); }
  await send('Emulation.setCPUThrottlingRate', { rate });
  for (const m of MOMENTS) {
    const n = m.replace(/\D/g, '');
    noAnr();
    if (m.startsWith('row')) await run(`globalThis.__check.run('moment:row-warm${m.slice(3)}')`); // a lesson makes it ready at 3 (or 8) in a row
    await sleep(6000);
    await run(`Promise.all([window.Capacitor.Plugins.Stage.stat({}), window.Capacitor.Plugins.Moment.stat({})])`);
    await run(LT); await run(`(window.__calls.length = 0, window.__t0 = performance.now(), 1)`);
    await send('Profiler.enable'); await send('Profiler.setSamplingInterval', { interval: 1000 }); await send('Profiler.start');
    await run(`globalThis.__check.run('moment:${m}')`);
    await sleep(5000);
    // where the page's time went while the moment started (the long tasks): busiest functions by their own time
    const prof = (await send('Profiler.stop'))?.result?.profile;
    if (prof) {
      fs.writeFileSync(`${OUT}/prof-${r}-${m}.cpuprofile`, JSON.stringify(prof));
      const byId = new Map(prof.nodes.map((n) => [n.id, n])), self = new Map();
      prof.samples.forEach((sid, i) => { const n = byId.get(sid); const f = n?.callFrame; if (!f) return;
        const k = `${f.functionName || '(anon)'} ${String(f.url).split('/').pop()}:${f.lineNumber + 1}`; self.set(k, (self.get(k) ?? 0) + (prof.timeDeltas[i] ?? 0)); });
      const top = [...self].filter(([k]) => !/^\((idle|program|garbage collector)\)/.test(k)).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => `${Math.round(v / 1000)}ms ${k}`);
      log(`prof ${r} ${m}: ${top.join(' | ')}`);
      const gc = self.get('(garbage collector) :0') ?? 0, pg = self.get('(program) :0') ?? 0;
      log(`prof ${r} ${m}: program ${Math.round(pg / 1000)}ms, gc ${Math.round(gc / 1000)}ms`);
    }
    const res = await run(`Promise.all([window.Capacitor.Plugins.Stage.stat({}), window.Capacitor.Plugins.Moment.stat({})]).then(([s, mo]) => {
      const c = window.__calls, t0 = window.__t0, at = (p, mm) => { const x = c.find((y) => y[0] === p && y[1] === mm); return x ? Math.round(x[2] - t0) : null; };
      const lt = window.__lt.filter((x) => typeof x !== 'object' || x[0] >= t0 - 50);
      return { stage: s, moment: mo, playAt: at('Moment', 'play'), leapAt: at('Stage', 'act'), calls: c.slice(0, 60).map((y) => String(y[0])[0] + '.' + y[1] + '@' + Math.round(y[2] - t0)).join(' '), longTasks: lt, longest: Math.max(0, ...lt.filter((x) => typeof x === 'object').map((x) => x[1])) };
    })`);
    live.push({ rate: r, moment: m, ...res });
    log(`live ${r} ${m}: ${moved(res)}`);
    log(`calls ${r} ${m}: ${res?.calls ?? ""}`);
    shot(`${OUT}/live-${r}-${m}.png`);
    await run(`(document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })), 1)`);
    await sleep(2500);
  }
}
fs.writeFileSync(`${OUT}/live.json`, JSON.stringify(live, null, 1));
await send('Emulation.setCPUThrottlingRate', { rate: 1 });
log('done');
process.exit(0);
