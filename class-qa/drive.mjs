// Drives Monaya Class in a test copy of the app on an Android emulator, by real taps, as the teacher and as a student: each
// button is found by the name a screen reader hears (uiautomator), so what is tapped is what the phone really drew. The
// class calls reach the app's own SQL (server.mjs), where the other person's side is played. The WebView's CPU is slowed
// (QA_RATE). Every step leaves a picture (shots/), some a recording (clips/), and log.txt says what passed.
import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import { T as TEACHER, S as STUDENT, files, fresh, got, listen, rpc, seed } from './server.mjs';
const OUT = process.argv[2] ?? 'out', LANG = process.env.QA_LANG || 'en', DARK = process.env.QA_DARK !== '0', RATE = Number(process.env.QA_RATE || 6), LITE = process.env.QA_LITE === '1', AR = LANG === 'ar';
const PKG = 'com.brandyco.ayahstudio', T0 = Date.now(), BUDGET = Number(process.env.QA_MINUTES || 40) * 60000;
for (const d of ['clips', 'shots', 'xml']) fs.mkdirSync(`${OUT}/${d}`, { recursive: true });
const sh = (c, t = 60000) => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20, timeout: t }).trim();
const shq = (c, t) => { try { return sh(c, t); } catch { return ''; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clock = () => { const s = Math.floor((Date.now() - T0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const log = (s) => { fs.appendFileSync(`${OUT}/log.txt`, `[${clock()}] ${s}\n`); console.log(s); };
let bad = 0, cur = '';
const check = (name, ok, note = '') => { if (!ok) bad++; log(`${ok ? 'PASS' : 'FAIL'} ${name}${note ? `: ${note}` : ''}`); return ok; };
setTimeout(() => { log('!! out of time'); process.exit(5); }, BUDGET).unref();
listen();

// The app's own words, by key (src/i18n/classroom.ts and learn.ts: English first, Arabic second).
const words = {};
for (const f of ['classroom', 'learn']) for (const m of fs.readFileSync(`${process.env.WORDS || 'words'}/${f}.ts`, 'utf8').matchAll(/'((?:cl|learn)\.[\w.]+)':\s*(?:'((?:[^'\\]|\\.)*)'|"([^"]*)")/g)) (words[m[1]] ??= []).push((m[2] ?? m[3]).replace(/\\'/g, "'"));
const T = (k, v = {}) => { const w = words[k]; if (!w) throw new Error(`no words for ${k}`); return (AR ? w[1] ?? w[0] : w[0]).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? ''); };

// —— the page, over DevTools ——
let ws = null, id = 0;
const waiting = new Map();
const send = (method, params = {}) => new Promise((r) => { if (!ws || ws.readyState !== 1) return r({}); const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => { if (waiting.delete(i)) r({}); }, 20000); });
const run = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
async function attach(rate) {
  ws = null;
  for (let i = 0; i < 160 && !ws; i++) {
    const pid = shq(`adb shell pidof ${PKG}`).split(' ')[0];
    if (pid) {
      shq('adb forward --remove tcp:9222'); shq(`adb forward tcp:9222 localabstract:webview_devtools_remote_${pid}`);
      try {
        const page = (await (await fetch('http://127.0.0.1:9222/json')).json()).find((p) => p.type === 'page' && p.webSocketDebuggerUrl);
        if (page) { const w = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok, no) => { w.onopen = ok; w.onerror = no; setTimeout(() => no(new Error('timeout')), 15000); }); ws = w; }
      } catch { /* not up yet */ }
    }
    if (!ws) await sleep(250);
  }
  if (!ws) { log('!! no DevTools socket'); return false; }
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); return; }
    let line = '';
    if (d.method === 'Runtime.exceptionThrown') { const e = d.params.exceptionDetails; line = `[exception] ${e.exception?.description ?? e.text}`; } else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') line = `[error] ${d.params.args.map((x) => x.value ?? x.description ?? x.type).join(' ')}`;
    if (line && !/Failed to load resource|net::ERR|status of 40|favicon/.test(line)) fs.appendFileSync(`${OUT}/errors.txt`, `${cur}: ${line.replace(/\s*\n\s*/g, ' ').slice(0, 700)}\n`);
  };
  await send('Runtime.enable'); await send('Emulation.setCPUThrottlingRate', { rate });
  return true;
}
const HOOK = `(() => { const C = window.Capacitor; if (!C || C.__qa) return; C.__qa = 1; window.__calls = []; const np = C.nativePromise.bind(C);
  C.nativePromise = (p, m, o) => { const w = window.__word; if (w && p === 'NativeUi' && (m === 'show' || m === 'update') && JSON.stringify(o).includes(w)) { window.__wordAt = performance.now(); window.__word = ''; } const c = [p, m, performance.now(), 0, o && o.sid]; window.__calls.push(c); const r = np(p, m, o); Promise.resolve(r).then((v) => { c[3] = performance.now(); c[5] = m === 'hero' ? JSON.stringify(v ?? null).slice(0, 120) : ''; }, (e) => { c[5] = 'refused ' + String(e && e.message || e); }); return r; }; })()`;
async function start(rate = RATE, wait = 6000) {
  shq(`adb shell am force-stop ${PKG}`); await sleep(1200);
  // (a launch the phone drops is asked again, and what ended the last one is written down, so a real crash is never taken for that)
  for (let i = 0; i < 4; i++) {
    shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`); await sleep(2500);
    if (shq(`adb shell pidof ${PKG}`)) break;
    log(`  launch ${i + 1} did not come up: ${shq(`adb shell dumpsys activity exit-info ${PKG} | grep -m3 -E "reason=|description="`).replace(/\s+/g, ' ').slice(0, 300)}`);
  }
  await attach(rate);
  for (let i = 0; i < 80; i++) { if (await run(`location.protocol.startsWith('http') && document.readyState === 'complete'`)) break; await sleep(250); }
  await run(HOOK); if (!DARK) await run(`window.Capacitor.nativePromise('NativeUi', 'appearance', { mode: 'light' }).then(() => 1)`); await sleep(wait);
}

// —— the phone ——
const shot = (name) => { try { fs.writeFileSync(`${OUT}/shots/${name}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 64 << 20, timeout: 30000 })); } catch { log(`(no picture for ${name})`); } };
const unesc = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function dump(name = 'last') {
  let xml = '';
  // a reader left over from a screen that never rested (a recording's clock) keeps the next one out: put away, asked once more
  for (let k = 0; k < 2 && !xml.includes('<node'); k++) {
    if (k) { shq('adb shell pkill -f uiautomator'); shq('sleep 1'); }
    const said = shq('adb shell rm -f /sdcard/u.xml; adb shell uiautomator dump /sdcard/u.xml 2>&1', 40000); xml = shq('adb shell cat /sdcard/u.xml 2>/dev/null');
    if (!xml.includes('<node')) log(`(the screen could not be read: ${said.trim().split('\n').pop()?.slice(0, 120) || 'no answer'})`);
  }
  // the phone's own launcher giving up under the load is not the app: put away, then looked at again
  if (/isn.t responding|keeps stopping/.test(xml)) { const b = /text="(?:Close app|Wait)"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(xml); log('(a system message put away)'); if (b) shq(`adb shell input tap ${(+b[1] + +b[3]) >> 1} ${(+b[2] + +b[4]) >> 1}`); shq('sleep 1; adb shell uiautomator dump /sdcard/u.xml', 40000); xml = shq('adb shell cat /sdcard/u.xml'); }
  fs.writeFileSync(`${OUT}/xml/${name}.xml`, xml);
  return [...xml.matchAll(/<node [^>]*>/g)].map((m) => { const g = (k) => unesc(new RegExp(` ${k}="([^"]*)"`).exec(m[0])?.[1] ?? ''), b = /bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"/.exec(m[0]);
    return { t: g('text'), d: g('content-desc'), c: g('class'), tap: g('clickable') === 'true', b: b ? b.slice(1).map(Number) : [0, 0, 0, 0] }; });
}
const clean = (s) => s.replace(/[\u200e\u200f\u2066-\u2069]/g, '').trim().toLowerCase();
const hit = (ns, label, o = {}) => { const w = clean(label); const ok = ns.filter((n) => n.b[3] - n.b[1] > 8 && n.b[2] - n.b[0] > 8 && (!o.dock || dock(n)) && [n.d, n.t].some((x) => { const v = clean(x); return v === w || (v.startsWith(w) && /^[.,،]/.test(v.slice(w.length))) || (o.part && v.includes(w)); })); return ok[o.first ? 0 : ok.length - 1] ?? null; };
/** The full-width button at the very bottom is the page's own (a row of a list there moves up when scrolled). */
const dock = (n) => n.b[1] > 2080 && n.b[2] - n.b[0] > 900 && n.b[3] - n.b[1] > 90; // (not the top edge of a button further down)
/** Waits for a name on the screen (≤ `ms`), scrolling down for it when asked. */
async function see(label, o = {}) {
  // reading the screen takes seconds while someone on it moves: scrolling gets the time for a whole page
  const until = Date.now() + (o.ms ?? (o.scroll ? 60000 : 20000));
  for (let k = 0; ; k++) {
    const n = hit(dump(cur || 'last'), label, o);
    // looked for by scrolling: not where the page's bottom button lies over it
    if (n && (o.scroll && k < 5 ? n.b[3] < 2060 || (dock(n) && (o.dock || k > 1)) : n.b[1] < 2230)) return n;
    if (Date.now() > until) return null;
    if (o.scroll && k > 0) { shq('adb shell input swipe 540 1700 540 900 500'); await sleep(900); } else await sleep(500);
  }
}
const press = (n) => shq(`adb shell input tap ${(n.b[0] + n.b[2]) >> 1} ${(n.b[1] + n.b[3]) >> 1}`);
/** Taps what is named; the time from the tap to the phone's next picture is logged. */
async function tap(label, o = {}) {
  const n = await see(label, o);
  if (!n) { check(`${cur} tap "${label}"`, false, 'not on the screen'); shot(`${cur}-missing`); return false; }
  await run('window.__calls = []'); press(n); const p1 = await run('performance.now()');
  await sleep(o.wait ?? 2500);
  const c = await run(`(() => { const h = (window.__calls || []).find((c) => c[0] === 'NativeUi' && (c[1] === 'show' || c[1] === 'update')); return h ? [h[1], Math.round(h[2] - ${p1 ?? 0} + 80), Math.round(h[3] - ${p1 ?? 0} + 80), h[4]] : null; })()`);
  log(`  ${cur}: tapped "${label}" → ${c ? `${c[0]} ${c[3] ?? ''} sent ${c[1]} ms, drawn ${c[2]} ms` : 'nothing drawn'}`);
  return true;
}
const back = async (w = 1800) => { shq('adb shell input keyevent KEYCODE_BACK'); await sleep(w); };
const rec = (name) => { const f = `/sdcard/${name}.mp4`; return { f, name, p: spawn('adb', ['shell', 'screenrecord', '--size', '720x1600', '--bit-rate', '8000000', '--time-limit', '60', f]) }; };
const recEnd = async (r) => { await sleep(300); shq('adb shell pkill -INT screenrecord'); await new Promise((ok) => { const t = setTimeout(ok, 6000); r.p.on('exit', () => { clearTimeout(t); ok(); }); }); await sleep(800); shq(`adb pull ${r.f} ${OUT}/clips/${r.name}.mp4`); shq(`adb shell rm ${r.f}`); };
/** Frames the phone drew while `f` played. */
async function fps(name, f) {
  shq(`adb shell dumpsys gfxinfo ${PKG} reset`); const t = Date.now(); await f();
  const g = shq(`adb shell dumpsys gfxinfo ${PKG}`), num = (re) => Number((re.exec(g) || [])[1] ?? NaN);
  log(`  ${name}: ${Math.round(num(/Total frames rendered: (\d+)/) / ((Date.now() - t) / 1000))} frames/s, middle ${num(/50th percentile: (\d+)ms/)} ms, slowest tenth ${num(/90th percentile: (\d+)ms/)} ms (software graphics: slower than a phone)`);
}
const go = async (h, wait = 3500) => { await run(`location.hash = ${JSON.stringify(h)}`); await sleep(wait); };
const step = async (name, f) => { cur = name; try { await f(); } catch (e) { check(name, false, String(e?.stack ?? e).slice(0, 300)); shot(`${name}-error`); } if (!shq(`adb shell pidof ${PKG}`)) { check(`${name} alive`, false, 'the app closed'); fs.appendFileSync(`${OUT}/crashes.txt`, `${name}\n${shq('adb logcat -d -s AndroidRuntime:E DEBUG:F | tail -60')}\n${shq(`adb shell dumpsys activity exit-info ${PKG} | grep -m12 -E "timestamp=|reason=|description="`)}\n`); await start(); } };
const net = async (on) => { shq(`adb shell cmd connectivity airplane-mode ${on ? 'disable' : 'enable'}`); await sleep(on ? 6000 : 3000); };

/** Types into the nth text field on the screen, −1 the last one (a page over another comes after it), Latin letters as adb
 *  types nothing else, then the keyboard's Done. */
async function type(n, text, done = false) {
  const f = dump(cur).filter((x) => /EditText/.test(x.c)); if (!f.at(n)) { check(`${cur} field ${n}`, false, `${f.length} fields on the screen`); shot(`${cur}-nofield`); return; }
  press(f.at(n)); await sleep(1200); shq(`adb shell input text "${text}"`); await sleep(900);
  if (done) { shq('adb shell input keyevent KEYCODE_ENTER'); await sleep(1500); }
}
const hideKeys = async () => { if (/mInputShown=true/.test(shq('adb shell dumpsys input_method | grep mInputShown'))) await back(1200); };
const down = async (n = 1) => { for (let i = 0; i < n; i++) { shq('adb shell input swipe 540 1800 540 700 500'); await sleep(1300); } };
const sent = (fn, f = () => true) => got.filter((c) => c[0] === fn && f(c[1]));
const ops = (t) => got.filter((c) => c[0] === 'class_apply').flatMap((c) => c[1].p_ops).filter((o) => o.t === t);
/** The app as this person (T teacher, S student), nothing kept on the phone from before. */
async function as(who) {
  await run(`(() => { localStorage.setItem('qaWho', '${who}'); for (const k of Object.keys(localStorage)) if (/^cls|auth-token$|^notifLog/.test(k)) localStorage.removeItem(k); return 1; })()`); await sleep(9000); await start();
  const p = await run(`[localStorage.getItem('qaWho'), !!window.__cls].join('|')`); log(`— as ${p} —`);
}
/** Opens an address and says how long after it was asked for the phone had drawn it. */
async function timed(h, name, wait = 4500, word = '') {
  await run(`(window.__calls = [], window.__wordAt = 0, window.__word = ${JSON.stringify(word)})`); const t = await run('performance.now()'); await go(h, wait);
  const c = await run(`(() => { const h = (window.__calls || []).find((c) => c[0] === 'NativeUi' && c[1] === 'show'); return h ? Math.round(h[3] - ${t}) : 0; })()`); log(`  ${name} drawn ${c} ms after it was asked for`);
  // what it is opened for (not its grey shapes): the first student's name on its way to the phone
  if (word) { let at = 0; for (let i = 0; i < 60 && !(at = await run('window.__wordAt')); i++) await sleep(500); log(`  ${name}, with its students, ${at ? Math.round(at - t) : 'more than 30000'} ms after it was asked for`); }
  return c;
}

// —— set up: signed in, past the first screens, the language, dark or light ——
for (const s of ['system show_touches 1', 'global hide_error_dialogs 1', 'global anr_show_background 0']) shq(`adb shell settings put ${s}`);
shq('adb shell svc power stayon true'); shq(`adb shell cmd uimode night ${DARK ? 'yes' : 'no'}`); shq(`adb shell appops set ${PKG} SCHEDULE_EXACT_ALARM allow`);
const flags = { onboarded: '1', guideSeen: '1', tourSeen: '1', seasonTeaser: '1', seasonTeaserYear: '9999', mushafAsked: '1', mushafHint: '1', welcomed: '1', welcomeSeen: '1', obDone: '1', whyHere: '[]', comebackSeen: '9999-12-31', liteMode: LITE ? 'on' : 'off', uiLang: LANG, appearance: DARK ? 'dark' : 'light', rankFigure: '01101000060002', qaWho: 'T', 'flag:class': 'on', weekGiftPopped: new Date().toDateString() };
fresh(); await start(1, 4000);
for (let k = 0; k < 3; k++) {
  await run(`(() => { for (const [k, v] of Object.entries(${JSON.stringify(flags)})) localStorage.setItem(k, v); localStorage.removeItem('obProgress'); return 1; })()`);
  await sleep(9000); await start(1, 5000);
  const st = await run(`[localStorage.getItem('onboarded'), localStorage.getItem('qaWho'), localStorage.getItem('uiLang'), !!window.__cls].join('|')`);
  log(`flags: ${st}`); if (st === `1|T|${LANG}|true`) break;
}
await sleep(15000); await start(); shot('00-start');
const ONLY = (process.env.QA_ONLY || '').split(',').filter(Boolean), want = (p) => !ONLY.length || ONLY.includes(p);

if (want('make')) {
  await step('01-settings', async () => { await go('#/me/settings'); const n = await see(T('cl.set.teach'), { scroll: true, ms: 40000 }); check('Settings offers a class', !!n); shot(cur); if (n) { press(n); await sleep(3500); } });
  await step('02-form', async () => {
    if (!/class/.test(String(await run('location.hash')))) await go('#/class'); shot(cur); await down(); shot(`${cur}-2`);
    if (!dump(cur).some((x) => /EditText/.test(x.c))) await tap(T('cl.make'), { wait: 3000 });
    await type(0, 'Saturday%shalaqah'); await hideKeys(); await type(1, 'Ustadh%sBilal'); shot(`${cur}-typed`); await hideKeys();
    await tap(T('cl.adult'), { scroll: true }); await tap(T('cl.make'), { scroll: true, wait: 4500 }); shot(`${cur}-made`); check('class made', sent('class_create').length === 1, JSON.stringify(sent('class_create')[0]?.[1]));
  });
  await step('03-add', async () => {
    await tap(T('cl.addKept'), { wait: 3000 }); shot(cur); await type(0, 'Yusuf', true); await type(0, 'Maryam', true); await type(0, 'Omar', true); shot(`${cur}-three`); await hideKeys(); shot(`${cur}-closed`);
    await tap(T('cl.done')); await sleep(2500); shot(`${cur}-home`); check('three students kept', ops('kept').length === 3, ops('kept').map((o) => o.name).join(', '));
  });
  await step('04-invite', async () => { await tap(T('cl.addTitle')); shot(`${cur}-sheet`); await tap(T('cl.invite'), { wait: 4000 }); shot(cur); check('a code shows', dump(cur).some((x) => /^\d{3} \d{3}$/.test(clean(x.t || x.d)))); await back(); });
  await step('05-first', async () => {
    await go('#/class'); await tap('Yusuf', { wait: 3000 }); shot(cur); await tap(T('cl.set'), { wait: 3000, ms: 8000 }); shot(`${cur}-set`); await tap(T('cl.set'), { dock: true, wait: 3500 }); shot(`${cur}-after`); check('a portion set', ops('portion').length > 0, JSON.stringify(ops('portion')[0]));
  });
}
let c = null; const N = AR ? { y: 'يوسف', m: 'مريم', l: 'ليلى' } : { y: 'Yusuf', m: 'Maryam', l: 'Layla' };
if (want('teach') || want('offline') || want('goals')) { c = seed(AR); got.length = 0; await as('T'); }
if (want('teach')) {
  await step('10-home', async () => { await timed('#/class', 'the class of ten', 4500, N.y); await sleep(2500); shot(cur); await fps('scrolling the class', async () => { await down(2); }); shot(`${cur}-2`); shq('adb shell input swipe 540 700 540 2100 300'); await sleep(1500);
    await go('#/goals', 6000); await down(1); await fps('scrolling Goals, to compare', async () => { await down(2); });
    await start(); await timed('#/class', 'the class, the app just started', 4500, N.y); });
  await step('11-student', async () => { await go('#/class'); await tap(N.y, { wait: 3500 }); if (!(await see(T('cl.good'), { ms: 8000 }))) { check('the tap opened the student', false); await go('#/class/kstudent000', 5000); } shot(cur); await down(); shot(`${cur}-2`); await down(); shot(`${cur}-3`); for (let i = 0; i < 3; i++) shq('adb shell input swipe 540 700 540 2100 300'); await sleep(1500); });
  await step('12-good', async () => {
    const r = rec('good'); await sleep(1200); await tap(T('cl.good'), { wait: 1200 }); shot(cur); await sleep(1500); await tap(T('cl.g0'), { wait: 2000 }); shot(`${cur}-word`); await recEnd(r); check('marked Good', ops('heard').some((o) => o.good), JSON.stringify(ops('heard').at(-1)));
  });
  await step('13-next', async () => { await tap(T('cl.nextChange'), { scroll: true, wait: 3000 }); shot(cur); await tap(T('cl.set'), { dock: true, wait: 3500 }); shot(`${cur}-after`); for (let i = 0; i < 24 && !ops('portion').length; i++) await sleep(500); /* at 12x the page answers after ~3 s */ check('next portion set', ops('portion').length > 0, JSON.stringify(ops('portion').at(-1))); });
  await step('14-surah', async () => {
    await tap(T('cl.hearOther'), { scroll: true, wait: 3000 }); shot(cur); const h = await see(T('cl.surah'), { ms: 6000 }), s = h && { b: [400, h.b[3] + 50, 680, h.b[3] + 120] }; // the row under its heading
    if (s) { press(s); await sleep(3000); shot(`${cur}-pick`); await type(-1, 'kahf'); await sleep(1500); shot(`${cur}-found`); await tap(AR ? 'الكهف' : 'Al-Kahf', { part: true, wait: 3000 }); await hideKeys(); shot(`${cur}-set`); } else check('the surah row', false);
    await tap(T('cl.again'), { wait: 3000 }); shot(`${cur}-again`); check('marked Again', ops('heard').some((o) => !o.good && o.s === 18), JSON.stringify(ops('heard').at(-1)));
  });
  await step('15-again-row', async () => { await go('#/class'); await tap(N.l, { scroll: true, wait: 3000 }); await tap(T('cl.part'), { wait: 3000, ms: 6000 }); shot(cur); await back(); });
  await step('17-give', async () => {
    await go('#/class'); await tap(T('cl.give'), { first: true, scroll: true, wait: 3500 }); shot(cur); const n0 = ops('portion').length; await tap(AR ? 'إعطاء لـ' : 'Give to ', { part: true, wait: 4000 }); shot(`${cur}-after`); { const raw = dump(cur).filter((x) => /plural|[{}]/.test(x.t + x.d)); check('no raw words on the screen', !raw.length, raw.map((x) => x.t || x.d).join(' | ').slice(0, 160)); }
    check('one portion for several students at once', ops('portion').length > n0 + 1, `${ops('portion').length - n0} portions`);
  });
  // The look sheet, closed with Android's back while its faces are still being drawn: how long until it leaves (a person goes on only then).
  await step('18-look', async () => {
    await go('#/class'); await tap(N.m, { scroll: true, wait: 3000 });
    for (let i = 1; i <= 3; i++) {
      await tap(T('cl.rename'), { wait: 2500 }); if (i === 1) shot(cur); await tap(T('cl.look'), { wait: i === 1 ? 4000 : 1200 }); shot(`${cur}-pick-${i}`);
      const t = await run('(window.__calls = [], performance.now())'); await back(0); let ms = 0;
      const left = `(() => { const c = (window.__calls || []).find((c) => c[0] === 'NativeUi' && c[1] === 'gone' && /^kit-/.test(c[4])); return c ? Math.round(c[2] - ${t}) : 0; })()`;
      for (let k = 0; k < 40 && !(ms = await run(left)); k++) await sleep(300);
      log(`  the look sheet left ${ms || 'more than 12000'} ms after back`); check(`back closes the look sheet (${i})`, ms > 0 && ms < 3000, `${ms} ms`); await sleep(1500);
    }
    // Back twice, quickly, from the names sheet: the sheet, then the student's page behind it; the class is left on the screen.
    await tap(T('cl.rename'), { wait: 2500 }); await back(0); await back(0);
    let at = null; for (let k = 0; k < 24 && at?.[0] !== '#/class'; k++) { await sleep(500); at = await run('[location.hash, JSON.stringify(history.state)]'); } shot(`${cur}-back-twice`); check('two quick backs: the sheet, then the page', at?.[0] === '#/class', JSON.stringify(at));
  });
  await step('16-settings', async () => { await go('#/class'); await tap(AR ? 'الإعدادات' : 'Settings', { wait: 3000 }); shot(cur); await down(); shot(`${cur}-2`); await tap(T('cl.close'), { scroll: true, wait: 2500 }); shot(`${cur}-close`); await back(); await back(); });
}
if (want('offline')) {
  await step('20-offline', async () => { await go('#/class'); await net(false); await start(); await timed('#/class', 'the class, offline, cold'); shot(cur); await tap(N.m, { scroll: true, wait: 3000 }); { const e = hit(dump(cur), T('cl.hearNow')); if (e) { press(e); await sleep(2500); } } /* its lesson is another day */ await tap(T('cl.good'), { scroll: true, wait: 2500 }); shot(`${cur}-marked`); await back(); await sleep(1500); shot(`${cur}-waits`); check('nothing went out offline', !ops('heard').some((o) => o.who === c.who[1])); });
  await step('21-killed', async () => { await start(); await go('#/class'); shot(cur); await net(true); for (let i = 0; i < 16 && !ops('heard').some((o) => o.who === c.who[1]); i++) await sleep(2500); check('the mark made offline goes out after the app was closed', ops('heard').some((o) => o.who === c.who[1])); await sleep(2500); shot(`${cur}-online`); });
}
if (want('goals')) await step('22-goals', async () => { await go('#/goals', 9000); shot(cur); await down(); shot(`${cur}-2`); });

// —— a page opened again while it slides away (Sentry AYAH-STUDIO-2E: the join page went blank): the teacher's link tapped on the
// join page, from the app and from outside, and the study page sending a student with no class back to it ——
if (want('relink')) {
  fresh(); got.length = 0; const by = AR ? 'الأستاذ بلال' : 'Ustadh Bilal', nm = AR ? 'حلقة السبت' : 'Saturday halaqah', k = rpc(TEACHER, 'class_create', { p_name: nm, p_by: by, p_adult: true }).teach[0];
  const link = `#/cj/${rpc(TEACHER, 'class_invite', { p_class: k.id }).teach[0].token}`; await as('S');
  const shows = async (what, label) => { await sleep(1500); shot(`${cur}`); check(what, !!(await see(label, { ms: 5000 })), await run('location.hash')); };
  await go('#/class/join', 6000);
  for (let i = 1; i <= 3; i++) {
    await step(`38-link-${i}`, async () => { await go(link, 4000); await shows("the teacher's link on the join page shows the class", nm); });
    await step(`38-code-${i}`, async () => { await go('#/class/join', 4000); await shows('and back to the code', T('cl.enterCode')); });
    await step(`38-sent-back-${i}`, async () => { await go('#/class/study', 4000); await shows('with no class, sent back to the code', T('cl.enterCode')); });
  }
  // One page opened on another before its slide's first frame (the app closed: ShellPlugin's animation started on pictures already put
  // away, run 51776426344): 24 quick changes at uneven gaps, then the app must still be there.
  await step('39-quick', async () => {
    const pid = shq(`adb shell pidof ${PKG}`);
    for (let i = 0; i < 24; i++) await go(['#/class/study', '#/class/join', link][i % 3], [0, 30, 60, 120, 250, 500, 900, 1500][i % 8]);
    await sleep(6000); await go('#/class/join', 5000); await shows('24 quick page changes, the page still shows', T('cl.enterCode'));
    const now = shq(`adb shell pidof ${PKG}`); check('the app never closed', !!pid && pid === now, `${pid} → ${now}`);
  });
  await step('38-outside', async () => { shq(`adb shell "am start -a android.intent.action.VIEW -d 'https://ayah-studio.brandlift-888.workers.dev/i/${link}' ${PKG}"`); await sleep(6000); await shows('the link tapped outside the app shows the class', nm); });
}
if (want('student') || want('recite') || want('record')) {
  fresh(); got.length = 0; const k = rpc(TEACHER, 'class_create', { p_name: AR ? 'حلقة السبت' : 'Saturday halaqah', p_by: AR ? 'الأستاذ بلال' : 'Ustadh Bilal', p_adult: true }).teach[0];
  const inv = rpc(TEACHER, 'class_invite', { p_class: k.id }).teach[0], code = String(inv.code).replace(/\D/g, ''); await as('S');
  if (want('student')) await step('30-join', async () => {
    await go('#/me/settings'); check('Settings offers to join', !!(await see(T('cl.set.study'), { scroll: true, ms: 40000 }))); shot(`${cur}-settings`); await go('#/class/join'); shot(cur);
    await type(0, '000001'); await sleep(3000); shot(`${cur}-wrong`); for (let i = 0; i < 7; i++) shq('adb shell input keyevent KEYCODE_DEL'); await sleep(600); shq(`adb shell input text ${code}`); await sleep(3500); shot(`${cur}-found`); await hideKeys();
    await tap(T('cl.a18'), { scroll: true }); shot(`${cur}-asks`); await tap(T('cl.joinBtn'), { wait: 2500 }); shot(`${cur}-needs`); check('sharing is asked, not assumed', !sent('class_join').length); await tap(T('cl.shareYes'), { scroll: true }); await tap(T('cl.joinBtn'), { wait: 4500 }); shot(`${cur}-in`); check('joined', sent('class_join').length === 1, JSON.stringify(sent('class_join')[0]?.[1]));
  });
  else rpc(STUDENT, 'class_join', { p: code, p_name: 'Sara', p_age: '18+', p_eu: false, p_share: true });
  const me = rpc(TEACHER, 'class_roster', { p_class: k.id }).people[0], now = Date.now();
  if (me) rpc(TEACHER, 'class_apply', { p_class: k.id, p_ops: [{ t: 'heard', id: 'hhhhhhhhhhh1', who: me.who, kind: 'new', s: 112, a: 1, b: 4, good: true, line: 0, rec: null, por: null, at: now - 1000 },
    { t: 'portion', id: 'ppppppppppp1', who: me.who, kind: 'new', s: 108, a: 1, b: 3, due: new Date(now + 2 * 864e5).toISOString().slice(0, 10), at: now }, { t: 'portion', id: 'ppppppppppp2', who: me.who, kind: 'review', s: 112, a: 1, b: 4, due: null, at: now }] });
  await step('31-goals', async () => { await start(); await go('#/goals', 9000); shot(cur); check('Goals shows the teacher\'s portion', !!(await see(T('cl.fromTeacher'), { scroll: true, part: true, ms: 40000 }))); shot(`${cur}-card`); });
  await step('32-study', async () => { await timed('#/class/study', 'my class'); shot(cur); await down(); shot(`${cur}-2`); shq('adb shell input swipe 540 700 540 2100 300'); await sleep(1500); });
  await step('33-lesson', async () => { await tap(T('cl.start'), { scroll: true, wait: 7000 }); shot(cur); check('the lesson opens on the portion', /learn\/108/.test(String(await run('location.hash'))), String(await run('location.hash'))); await back(3000); shot(`${cur}-left`); });
  await step('34-recite', async () => {
    await go('#/class/study'); await tap(T('cl.recite'), { scroll: true, wait: 7000 }); shot(cur); await tap(T('learn.reveal'), { wait: 3500 }); shot(`${cur}-shown`); await tap(T('learn.hadIt'), { wait: 9000 }); shot(`${cur}-moment`);
    for (let i = 0; i < 4 && !(await see(T('cl.backClass'), { ms: 5000 })); i++) { shq('adb shell input tap 540 2180'); await sleep(3000); shot(`${cur}-end${i}`); } await tap(T('cl.backClass'), { wait: 4500 }); shot(`${cur}-back`); check('back in the class', /class\/study/.test(String(await run('location.hash'))), String(await run('location.hash')));
  });
  await step('35-ready-offline', async () => { await net(false); await start(); await go('#/class/study'); await tap(T('cl.imReady'), { scroll: true, wait: 3000 }); shot(cur); await net(true); const ready = () => rpc(TEACHER, 'class_roster', { p_class: k.id }).people[0]?.portions.some((p) => p.ready); for (let i = 0; i < 16 && !ready(); i++) await sleep(2500); check('"I am ready", said offline, reaches the teacher', ready()); });
  await step('36-settings', async () => { await tap(AR ? 'الإعدادات' : 'Settings', { wait: 3000 }); shot(cur); await tap(T('cl.leave'), { wait: 2500 }); shot(`${cur}-leave`); await back(); await back(); });
  if (want('record')) {
    const sendTo = T('cl.rc.send', { teacher: AR ? 'الأستاذ بلال' : 'Ustadh Bilal' }), roster = () => rpc(TEACHER, 'class_roster', { p_class: k.id }).people[0];
    await step('40-record', async () => {
      await go('#/class/study'); await tap(T('cl.record'), { scroll: true, wait: 3000 }); shot(cur); await tap(T('cl.rc.start'), { wait: 3000 }); await fps('recording', () => sleep(5000)); shot(`${cur}-live`); await back(3500); shot(`${cur}-hear`);
      check('Android\'s back while recording keeps the recitation', !!(await see(sendTo, { ms: 6000 }))); await back(2500); shot(`${cur}-asks`); await back(2000); check('and is asked before it is thrown away', !!(await see(sendTo, { ms: 6000 })));
      await tap(sendTo, { wait: 5000 }); shot(`${cur}-sent`); const a = sent('class_recording_add').at(-1)?.[1]; check('a recording sent', files.size === 1 && !!a, JSON.stringify({ ...a, bytes: [...files.values()].map((f) => f.length) })); await tap(T('cl.done'), { wait: 2500 }); shot(`${cur}-after`);
    });
    await step('41-record-offline', async () => {
      await net(false); await tap(T('cl.recNew'), { scroll: true, wait: 3000 }); await tap(T('cl.rc.start'), { wait: 5000 }); shq('adb shell input tap 540 2200'); await sleep(3000); /* Stop: the clock never rests, so its place, not its name */ await tap(sendTo, { wait: 3500 }); shot(cur); check('said to be kept', !!(await see(T('cl.rc.kept'), { ms: 6000 }))); await start(); await go('#/class/study'); check('started again without internet, the page still says so', !!(await see(T('cl.rc.kept'), { ms: 12000 }))); shot(`${cur}-waits`);
      await net(true); for (let i = 0; i < 16 && roster().recs.length < 2; i++) await sleep(2500); check('a recording made offline goes out after the app was closed', files.size === 2 && roster().recs.length === 2, `${files.size} files, ${roster().recs.length} on the class`); check('only the newer one waits for the teacher', roster().recs.filter((x) => x.new).length === 1);
    });
    await as('T');
    await step('42-listen', async () => {
      await go('#/class', 5000); shot(cur); await tap(roster().name, { wait: 3500 }); shot(`${cur}-student`); /* this phone recorded it a minute ago: what it kept goes first, so the sound comes from the server as on a teacher's own phone */ await run("caches.keys().then((l) => Promise.all(l.filter((k) => /class/.test(k)).map((k) => caches.delete(k))))"); await tap(T('cl.rc.play'), { part: true, first: true, scroll: true, wait: 1200 }); shot(`${cur}-plays`); { let n = 0; for (let i = 0; i < 24 && !n; i++) { n = Number(await run("(window.__cls.calls || []).filter((c) => c[0] === 'storage GET').length")); if (!n) await sleep(500); } check('its sound came to the teacher\'s phone', n > 0); }
      await tap(T('cl.good'), { scroll: true, wait: 3500 }); shot(`${cur}-good`); check('marked with the recording', ops('heard').some((o) => o.rec), JSON.stringify(ops('heard').at(-1))); check('nothing new to hear', !roster().recs.some((x) => x.new));
    });
    await as('S');
  }
  await step('37-bell', async () => { await go('#/notifications', 5000); shot(cur); });
}
// —— the notices with the app closed: offered, allowed, one that comes hours later, where it leads, off and on ——
if (want('notice')) {
  shq('adb shell input keyevent KEYCODE_HOME'); shq(`adb shell pm revoke ${PKG} android.permission.POST_NOTIFICATIONS`); shq(`adb shell pm clear-permission-flags ${PKG} android.permission.POST_NOTIFICATIONS user-set user-fixed`);
  fresh(); got.length = 0; await start();
  const by = AR ? 'الأستاذ بلال' : 'Ustadh Bilal', k = rpc(TEACHER, 'class_create', { p_name: AR ? 'حلقة السبت' : 'Saturday halaqah', p_by: by, p_adult: true }).teach[0];
  const code = String(rpc(TEACHER, 'class_invite', { p_class: k.id }).teach[0].code).replace(/\D/g, ''); rpc(STUDENT, 'class_join', { p: code, p_name: 'Sara', p_age: '18+', p_eu: false, p_share: true });
  const me = rpc(TEACHER, 'class_roster', { p_class: k.id }).people[0], give = (n, a, b) => rpc(TEACHER, 'class_apply', { p_class: k.id, p_ops: [{ t: 'portion', id: `nnnnnnnnnnn${n}`, who: me.who, kind: 'new', s: 108, a, b, due: null, at: Date.now() }] });
  const phoneKey = async () => JSON.parse((await run(`window.Capacitor.nativePromise('ClassCheck', 'get', {}).then((x) => JSON.stringify(x))`)) || '{}').key ?? null;
  await as('S');
  await step('50-offer', async () => {
    await go('#/class/study', 5000); shot(cur); await tap(T('cl.nt.tellPor'), { scroll: true, wait: 4000 }); shot(`${cur}-asks`); await tap('Allow', { wait: 5000 }); shot(`${cur}-after`);
    check('the phone asked the server for its key', sent('class_notice_key').length === 1 && !!(await phoneKey())); check('not offered again', !hit(dump(cur), T('cl.nt.tellPor')));
  });
  await step('51-closed', async () => {
    // tomorrow, noon on the phone: more than two hours later, and not at night
    await run(`(() => { const t = new Date(Date.now() + 864e5); localStorage.setItem('weekGiftPopped', t.toDateString()); return 1; })()`);
    shq('adb shell input keyevent KEYCODE_HOME'); await sleep(3000); shq(`adb shell am kill ${PKG}`); await sleep(3000); check('the app is closed', !shq(`adb shell pidof ${PKG}`)); ws = null;
    give(1, 1, 3); const day = new Date(Date.now() + 864e5).toISOString().slice(0, 10); shq('adb shell settings put global auto_time 0'); shq(`adb shell date ${day.slice(5, 7)}${day.slice(8)}1200${day.slice(0, 4)}.00`); log(`  the phone's clock: ${shq('adb shell date')}`); await sleep(2000);
    const job = [...shq(`adb shell dumpsys jobscheduler | grep "${PKG}/androidx.work"`).matchAll(/#u0a\d+\/(\d+)/g)].map((m) => m[1]); log(`  its jobs: ${[...new Set(job)].join(', ') || 'none'}`);
    for (const j of new Set(job)) log(`  ${shq(`adb shell cmd jobscheduler run -f ${PKG} ${j}`)}`);
    const title = T('cl.nt.portion', { teacher: by }), there = () => shq('adb shell dumpsys notification --noredact').includes(title); for (let i = 0; i < 20 && !there(); i++) await sleep(1500);
    check('the phone asked with its key alone', sent('class_notice').length > 0, JSON.stringify(sent('class_notice').map((c) => Object.keys(c[1])))); check('a new portion is said with the app closed', there());
    shq('adb shell cmd statusbar expand-notifications'); await sleep(2500); shot(cur); await tap(title, { wait: 12000 }); shq('adb shell cmd statusbar collapse'); await attach(RATE); await run(HOOK); await sleep(9000); shot(`${cur}-opened`);
    check('the notice opens the class', /class\/study/.test(String(await run('location.hash'))), String(await run('location.hash'))); check('with the portion on it', !!(await see(T('cl.start'), { scroll: true, ms: 30000 }))); check('and the notice is gone', !there());
  });
  await step('52-switch', async () => {
    await go('#/class/study'); await tap(AR ? 'الإعدادات' : 'Settings', { wait: 3000 }); shot(cur); await tap(T('cl.nt.on'), { part: true, wait: 4000 }); shot(`${cur}-off`); check('off: the key is thrown away', !(await phoneKey()) && sent('class_notice_off').length === 1);
    await tap(T('cl.nt.on'), { part: true, wait: 5000 }); shot(`${cur}-on`); check('on again: a new key', !!(await phoneKey()) && sent('class_notice_key').length === 2); await back();
  });
}
shq('adb shell cmd connectivity airplane-mode disable');
// (Ranks' own calls are not answered here, and Capacitor's safe-area note comes before its page exists: neither is the class's)
const errs = fs.existsSync(`${OUT}/errors.txt`) ? fs.readFileSync(`${OUT}/errors.txt`, 'utf8').trim().split('\n').filter((x) => x && !/reading 'friends'|safe area CSS/.test(x)) : [];
check('no page or screen errors', !errs.length, errs.slice(0, 4).join(' | ').slice(0, 600));
const refused = got.length; log(`class calls: ${refused}`);
fs.writeFileSync(`${OUT}/logcat.txt`, shq('adb logcat -d -v time | grep -E "AndroidRuntime|NativeUi|Stage|Capacitor/Console.*(rror|\\[qa\\])" | tail -400'));
log(`done: ${bad} failed`);
process.exit(bad ? 1 : 0);
