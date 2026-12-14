// Walkthrough of Arba'in units 1-3 on the Android emulator, recorded with the phone's own sound (scrcpy), in short clips:
// the path, a whole first lesson (one wrong answer on purpose), a chat lesson with Voice A, the Boss + card win + rewards,
// and a 6x / 12x CPU check of a lesson (long tasks, frame times). The lesson is answered through the running lesson
// object (window.__courseRun) the way a learner would, with pauses so every screen can be seen.
// Usage: node walk/walk.mjs OUTDIR
import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';

const OUT = process.argv[2] ?? 'out';
const PKG = 'com.brandyco.ayahstudio';
fs.mkdirSync(`${OUT}/clips`, { recursive: true });
fs.mkdirSync(`${OUT}/shots`, { recursive: true });
const SOLVE = fs.readFileSync(new URL('./solve.js', import.meta.url), 'utf8');
const sh = (c, t = 90000) => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20, timeout: t }).trim();
const shq = (c, t) => { try { return sh(c, t); } catch { return ''; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T0 = Date.now();
const log = (s) => { const l = `[${Math.round((Date.now() - T0) / 1000)}s] ${s}`; fs.appendFileSync(`${OUT}/log.txt`, l + '\n'); console.log(l); };
process.on('unhandledRejection', (e) => log(`!! ${e?.stack ?? e}`));

// —— the WebView over DevTools (as the QA gate) ——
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
        if (page) { const w = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok, no) => { w.onopen = ok; w.onerror = no; setTimeout(() => no(new Error('ws timeout')), 15000); }); ws = w; }
      } catch { /* not up yet */ }
    }
    if (!ws) await sleep(250);
  }
  if (!ws) { log('!! no DevTools socket'); return false; }
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); return; }
    if (d.method === 'Runtime.exceptionThrown') fs.appendFileSync(`${OUT}/errors.txt`, `${cur}: ${d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text}\n`);
  };
  await send('Runtime.enable');
  await setRate(rate);
  return true;
}
const send = (method, params = {}) => new Promise((r) => { if (!ws || ws.readyState !== 1) return r({}); const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => { if (waiting.delete(i)) r({}); }, 20000); });
const run = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
const setRate = (rate) => send('Emulation.setCPUThrottlingRate', { rate });
let cur = 'setup';

async function start() {
  shq(`adb shell am force-stop ${PKG}`); await sleep(1500);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await attach(1);
  for (let i = 0; i < 160; i++) { if (await run(`location.protocol.startsWith('http') && document.readyState === 'complete'`)) break; await sleep(250); }
}
const shot = (n) => { try { fs.writeFileSync(`${OUT}/shots/${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 64 << 20, timeout: 30000 })); } catch { /* none */ } };

// —— recording: scrcpy (picture + the phone's own sound); screenrecord as a fallback (picture only) ——
let rec = null, recName = '';
async function recStart(name) {
  recName = name;
  const f = `${OUT}/raw-${name}.mkv`;
  const p = spawn('scrcpy', ['--no-window', '--no-playback', '--no-control', (process.env.ASRC ? '--audio-source=' + process.env.ASRC : '--audio-source=playback'), '--audio-codec=aac', '--max-size=1080', '--video-bit-rate=8M', '--max-fps=60', `--record=${f}`], { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy' } });
  let err = ''; p.stdout.on('data', (d) => { err += d; }); p.stderr.on('data', (d) => { err += d; });
  // the computer's side of the emulator's sound as well (used when scrcpy brings no sound)
  const snd = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'pulse', '-i', 'nul.monitor', '-ac', '2', '-ar', '48000', `${OUT}/raw-${name}.wav`], { stdio: 'ignore' });
  rec = { p, f, kind: 'scrcpy', err: () => err, snd };
  await sleep(2500);
  if (p.exitCode !== null) {
    log(`scrcpy failed, screenrecord instead: ${err.slice(-400)}`);
    const sr = spawn('adb', ['shell', 'screenrecord', '--bit-rate', '8000000', '--time-limit', '180', `/sdcard/w-${name}.mp4`]);
    rec = { p: sr, f: `${OUT}/raw-${name}.mp4`, kind: 'sr', err: () => '', snd: rec.snd };
    await sleep(1000);
  }
}
async function recStop() {
  if (!rec) return;
  const r = rec; rec = null;
  await sleep(1200);
  if (r.kind === 'scrcpy') { r.p.kill('SIGINT'); for (let i = 0; i < 40 && r.p.exitCode === null; i++) await sleep(250); if (r.p.exitCode === null) r.p.kill('SIGKILL'); fs.writeFileSync(`${OUT}/scrcpy-${recName}.txt`, r.err()); }
  else { shq(`adb shell pkill -INT screenrecord`); await sleep(2500); shq(`adb pull /sdcard/w-${recName}.mp4 ${r.f}`); }
  r.snd?.kill('SIGINT'); await sleep(1500);
  const hasA = /audio/.test(shq(`ffprobe -v error -show_entries stream=codec_type -of csv=p=0 ${r.f}`));
  const wav = `${OUT}/raw-${recName}.wav`, useWav = !hasA && fs.existsSync(wav) && fs.statSync(wav).size > 100000;
  log(`${recName}: sound from ${hasA ? 'scrcpy' : useWav ? 'the emulator host' : 'nowhere'}; wav level ${useWav ? shq(`ffmpeg -i ${wav} -af volumedetect -f null - 2>&1 | grep max_volume`) : '-'}`);
  // a phone-friendly copy: H.264 + AAC, 720 wide, fast start
  shq(`ffmpeg -y -loglevel error -i ${r.f} ${useWav ? `-i ${wav} -map 0:v -map 1:a -shortest` : ''} -vf scale=720:-2 -c:v libx264 -preset veryfast -crf 25 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ${OUT}/clips/${recName}.mp4`, 600000);
  const info = shq(`ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 ${OUT}/clips/${recName}.mp4`);
  log(`clip ${recName}: ${info.replace(/\n/g, ' | ')}`);
}

// —— answering a lesson ——
const PAUSE = { read: 3200, scene: 7500, pick: 1300, check: 1700, next: 2200, piece: 450, l: 500, r: 700, sort: 900, type: 1500, count: 380, end: 3500 };
async function lesson(hash, o = {}) {
  cur = hash;
  await run(`location.hash = ${JSON.stringify(hash)}`);
  for (let i = 0; i < 60; i++) { if (await run('!!globalThis.__courseRun && location.hash === ' + JSON.stringify(hash))) break; await sleep(500); }
  await run(SOLVE);
  if (o.wrongAt) await run(`window.__wrongNext = 0`);
  let n = 0, picks = 0;
  for (let i = 0; i < 500; i++) {
    const card = await run(`(() => { const r = globalThis.__courseRun; const c = r && r.card; return c ? [c.k, c.key, !!r.sheet, c.chatOut ? 1 : 0, (c.view || []).some((v) => v.t === 'scene') ? 1 : 0, (c.view || []).some((v) => v.t === 'chat') ? 1 : 0].join('|') : '' })()`);
    if (o.wrongAt && picks === o.wrongAt) await run(`window.__wrongNext = 1`);
    const s = await run(`window.__walk()`);
    if (!s || s === 'none' || s === 'norun') break;
    n++;
    const [k, , , , scene, chat] = (card ?? '').split('|');
    if (s === 'pick') picks++;
    const base = s.split(':')[0];
    let wait = PAUSE[base] ?? 1500;
    if (base === 'read' && scene === '1') wait = PAUSE.scene;
    if (base === 'read' && chat === '1') wait = o.chatWait ?? 9000;
    if (base.startsWith('end')) wait = PAUSE.end;
    if (o.fast) wait = Math.min(wait, 700);
    if (k === 'read' && s.startsWith('read:sceneEnd')) shot(`${o.name}-end-scene`);
    await sleep(wait);
  }
  log(`${hash}: ${n} steps`);
}
/** after the lesson's own end screens: the moments (lesson stars, card win, streak, goal chest) want taps to go on */
async function afterMoments(ms = 45000) {
  const t = Date.now();
  while (Date.now() - t < ms) {
    const h = await run('location.hash');
    if (h && !/\/learn\/c\//.test(h)) { log(`back at ${h}`); await sleep(5000); return; }
    shq('adb shell input tap 540 2180'); await sleep(2600);
    shq('adb shell input tap 540 1300'); await sleep(2600);
  }
}

// —— setup ——
const FLAGS = { onboarded: '1', guideSeen: '1', tourSeen: '1', seasonTeaser: '1', seasonTeaserYear: '9999', mushafAsked: '1', mushafHint: '1', welcomed: '1', welcomeSeen: '1', obDone: '1',
  whyHere: '[]', comebackSeen: '9999-12-31', coursePlaceAsked: '["arbain"]', appCheck: '1', qaFake: '1', liteMode: 'off', courseNow: 'arbain', courseTips: '99', uiLang: 'en', rewardSounds: 'on' };
for (const s of ['system show_touches 1', 'global hide_error_dialogs 1']) shq(`adb shell settings put ${s}`);
shq('adb shell svc power stayon true');
shq('adb shell media volume --stream 3 --set 12');
await start();
for (let k = 0; k < 3; k++) {
  await sleep(3000);
  await run(`(() => { for (const [k, v] of Object.entries(${JSON.stringify(FLAGS)})) localStorage.setItem(k, v); localStorage.setItem('weekGiftPopped', new Date().toDateString()); localStorage.removeItem('obProgress'); })()`);
  await sleep(9000);
  await start(); await sleep(4000);
  if ((await run(`localStorage.getItem('qaFake') + localStorage.getItem('onboarded')`)) === '11') break;
}
await sleep(35000); // the first start after install makes everything once
await run(`localStorage.setItem('weekGiftPopped', new Date().toDateString())`);
await run(`location.hash = '#/learn'`); await sleep(6000);
shot('setup');

// The page's sound wants a real touch first (a browser rule): one tap on the empty sky above the path, then a sound test
shq('adb shell input tap 540 300'); await sleep(1500);
await recStart('0-soundtest');
const st = await run(`(async () => { try { const a = new AudioContext(); const o = a.createOscillator(); const g = a.createGain(); g.gain.value = 0.2; o.frequency.value = 440; o.connect(g).connect(a.destination); o.start(); await new Promise((r) => setTimeout(r, 2000)); o.stop(); return a.state + ' ' + (navigator.userActivation ? navigator.userActivation.hasBeenActive : '?'); } catch (e) { return 'err ' + e; } })()`);
log(`sound test: ${st}`);
await sleep(1000);
await recStop();

// 1. The path
cur = 'path';
await recStart('1-path');
await run(`location.hash = '#/goals'`); await sleep(3000);
await run(`location.hash = '#/learn'`); await sleep(6000);
shq('adb shell input swipe 540 1800 540 1100 900'); await sleep(3000);
shq('adb shell input swipe 540 1100 540 1800 900'); await sleep(3000);
await recStop();

// 2. Hadith 1, lesson 1 whole: the scene, the hadith met as its chat, its questions, the scene done right, rewards
for (const u of ['h1', 'h2', 'h3']) await run(`(() => { const d = JSON.parse(localStorage.getItem('courseDone') || '{}'); d['arbain:${u}'] = Math.max(d['arbain:${u}'] || 0, 28); localStorage.setItem('courseDone', JSON.stringify(d)); })()`);
await recStart('01-whole-lesson-hadith1');
await lesson('#/learn/c/arbain/h1/0', { name: 'h1', wrongAt: 3 });
await afterMoments(30000);
await recStop();

// 3. One labelled clip per format: lessons holding them (from the generator's own list), each format recorded once
const TAG = `(() => { const r = globalThis.__courseRun, c = r && r.card; if (!c || r.end) return ''; const v = c.view || [];
  if (v.some((x) => x.t === 'hchat')) return 'meetchat'; if (v.some((x) => x.t === 'scene')) return 'scene'; if (c.speak) return 'speak';
  if (c.chatOut) return 'chatout'; if (c.use !== undefined) return 'use'; if (c.reflect) return 'reflect'; if ((c.key || '').startsWith('tip:')) return 'tip:' + c.key.slice(4);
  return c.fmt || c.k; })()`;
const NAMES = { myth: 'myth-or-fact', sort: 'this-or-that-swipe', tot: 'this-or-that', scenario: 'what-would-you-do', flips: 'flip-cards', gapear: 'gap-by-ear', echo: 'echo',
  pieces: 'puzzle-order', letters: 'first-letters', fade: 'fade-out', spell: 'spell', match: 'match-pairs', type: 'type-it', order: 'order-the-chat', chat: 'chat-question', chatout: 'chat-it-out', use: 'try-it-today', reflect: 'reflection', choice: 'pick-one' };
const left = new Set(Object.keys(NAMES));
const VISIT = ['h1/13', 'h1/16', 'h3/10', 'h2/22', 'h1/15', 'h2/2', 'h1/28', 'h1/4', 'h1/9', 'h3/0', 'h2/3', 'h1/14', 'h3/13', 'h2/5', 'h1/20', 'h2/28'];
let nClip = 2;
for (const L of VISIT) {
  if (!left.size) break;
  const hash = `#/learn/c/arbain/${L}`;
  cur = hash;
  await run(`location.hash = ${JSON.stringify(hash)}`);
  let ok = false;
  for (let i = 0; i < 60 && !ok; i++) { ok = await run('!!globalThis.__courseRun && location.hash === ' + JSON.stringify(hash)); if (!ok) await sleep(500); }
  if (!ok) { log(`${L}: no lesson`); continue; }
  await run(SOLVE);
  for (let i = 0; i < 400; i++) {
    const tag = await run(TAG), sheet = await run('!!(globalThis.__courseRun && globalThis.__courseRun.sheet)');
    // the tip that introduces a format we still want is filmed with it
    const want = tag.startsWith('tip:') ? tag.slice(4) : tag;
    if (!sheet && left.has(want)) {
      left.delete(want);
      const name = `${String(nClip++).padStart(2, '0')}-${NAMES[want]}`;
      await recStart(name); await sleep(1200);
      const at0 = await run('globalThis.__courseRun.at');
      const wrong = want === 'myth' || want === 'fade'; // these two show a wrong answer: the lamp, the right words, the card coming back later
      for (let k = 0; k < 120; k++) {
        const r0 = await run(`(() => { const r = globalThis.__courseRun; return r ? [r.at, !!r.sheet, !!r.end].join('|') : 'x'; })()`);
        const [atNow, sh, en] = r0.split('|');
        if (en === 'true' || Number(atNow) > at0 + (tag.startsWith('tip:') ? 1 : 0)) break;
        if (wrong && sh !== 'true') await run('window.__wrongNext = 1');
        const s = await run(`window.__walk(${wrong && sh !== 'true' ? 'true' : 'false'})`);
        if (!s || s === 'none') break;
        const base = s.split(':')[0];
        await sleep(base === 'read' ? (want === 'flips' || want === 'echo' || want === 'chatout' ? 9000 : 3500) : (PAUSE[base] ?? 1500));
      }
      await sleep(1800); await recStop();
      log(`clip ${name} from ${L}`);
      continue;
    }
    const s = await run('window.__walk(false)');
    if (!s || s === 'none' || s === 'norun' || s.startsWith('end')) break;
    await sleep(250);
  }
  // finish the lesson quickly, then its moments
  for (let i = 0; i < 300; i++) { const s = await run('window.__walk(false)'); if (!s || s === 'none' || s === 'norun') break; if (s.startsWith('end')) await sleep(600); else await sleep(120); }
  await afterMoments(20000);
}
log(`formats not found: ${[...left].join(', ') || 'none'}`);
fs.writeFileSync(`${OUT}/missing.txt`, [...left].join('\n'));

// 6. Speed check: hadith 3 lesson 1 at 6x and 12x CPU (no clip): long tasks and frame gaps
for (const rate of [6, 12]) {
  await setRate(rate);
  await run(`(() => { window.__lt = []; window.__fr = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: false });
    let last = performance.now(); const f = (t) => { window.__fr.push(t - last); last = t; if (window.__fr.length < 20000) requestAnimationFrame(f); }; requestAnimationFrame(f); })()`);
  await lesson('#/learn/c/arbain/h3/1', { name: `perf${rate}`, fast: true });
  const r = await run(`(() => { const f = window.__fr.slice(5).sort((a, b) => a - b); const lt = window.__lt; return JSON.stringify({ frames: f.length, p50: Math.round(f[f.length >> 1]), p95: Math.round(f[Math.floor(f.length * 0.95)]), worst: Math.round(f[f.length - 1]), longTasks: lt.length, longest: Math.max(0, ...lt) }); })()`);
  log(`speed ${rate}x: ${r}`);
  fs.appendFileSync(`${OUT}/speed.txt`, `${rate}x ${r}\n`);
  await afterMoments(25000);
}
await setRate(1);
log('done');
process.exit(0);
