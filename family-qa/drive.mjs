// Drives Family (13 and up) in a test copy of the app on an Android emulator, by real taps: each button is found by the
// name a screen reader hears (uiautomator), so what is tapped is what the phone really drew. The WebView's CPU is slowed
// (QA_RATE). Every step leaves a picture (shots/), the moments a recording (clips/), and log.txt says what passed.
import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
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

// The app's own words, by key (src/i18n/family.ts: English first, Arabic second).
const src = fs.readFileSync(process.env.FAMILY_TS, 'utf8'), words = {};
for (const m of src.matchAll(/'(fy\.[\w.]+)':\s*(?:'((?:[^'\\]|\\.)*)'|"([^"]*)")/g)) (words[m[1]] ??= []).push((m[2] ?? m[3]).replace(/\\'/g, "'"));
const T = (k, v = {}) => { const w = words[k]; if (!w) throw new Error(`no words for ${k}`); return (AR ? w[1] ?? w[0] : w[0]).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? ''); };
const N = AR ? { a: 'مريم', b: 'يوسف', back: 'رجوع' } : { a: 'Maryam', b: 'Yusuf', back: 'Back' };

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
    if (d.method === 'Runtime.exceptionThrown') { const e = d.params.exceptionDetails; line = `[exception] ${e.exception?.description ?? e.text}`; } else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') line = `[error] ${d.params.args.map((x) => x.value ?? (x.preview?.properties?.length ? `{${x.preview.properties.map((q) => `${q.name}: ${q.value}`).join(', ')}}` : x.description ?? x.type)).join(' ')}`;
    if (line && !/safe area CSS|Failed to load resource|net::ERR|status of 40|favicon/.test(line)) fs.appendFileSync(`${OUT}/errors.txt`, `${cur}: ${line.slice(0, 700)}\n`);
  };
  await send('Runtime.enable'); await send('Emulation.setCPUThrottlingRate', { rate });
  return true;
}
const HOOK = `(() => { const C = window.Capacitor; if (!C || C.__qa) return; C.__qa = 1; window.__calls = []; const np = C.nativePromise.bind(C);
  C.nativePromise = (p, m, o) => { const c = [p, m, performance.now(), 0, o && o.sid]; window.__calls.push(c); const r = np(p, m, o); Promise.resolve(r).then((v) => { c[3] = performance.now(); c[5] = m === 'hero' ? JSON.stringify(v ?? null).slice(0, 120) : ''; }, (e) => { c[5] = 'refused ' + String(e && e.message || e); }); return r; }; })()`;
async function start(rate = RATE, wait = 6000) {
  shq(`adb shell am force-stop ${PKG}`); await sleep(1200);
  shq(`adb shell monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
  await attach(rate);
  for (let i = 0; i < 80; i++) { if (await run(`location.protocol.startsWith('http') && document.readyState === 'complete'`)) break; await sleep(250); }
  await run(HOOK); await sleep(wait);
}

// —— the phone ——
const shot = (name) => { try { fs.writeFileSync(`${OUT}/shots/${name}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 64 << 20, timeout: 30000 })); } catch { log(`(no picture for ${name})`); } };
const unesc = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** Android's own "… isn't responding" about something else on the slow emulator covers the app: Wait, and look again. */
function dump(name = 'last') {
  const ns = dumpOnce(name);
  if (!ns.some((n) => /isn.t responding|keeps stopping|has stopped|لا يستجيب|لا تستجيب|توقف/.test(n.t) && !n.d)) return ns;
  log(`  (a system message over the app: ${ns.map((n) => n.t).filter(Boolean).slice(0, 3).join(' | ')})`);
  const w = ns.find((n) => /^(wait|انتظار|انتظر)$/i.test(n.t.trim())) ?? ns.find((n) => /^(close app|ok|إغلاق|حسنًا)/i.test(n.t.trim()));
  if (w) press(w); else shq('adb shell input keyevent KEYCODE_BACK');
  execSync('sleep 2'); return dumpOnce(name);
}
function dumpOnce(name) {
  shq('adb shell rm -f /sdcard/u.xml; adb shell uiautomator dump /sdcard/u.xml', 40000);
  const xml = shq('adb shell cat /sdcard/u.xml'); fs.writeFileSync(`${OUT}/xml/${name}.xml`, xml);
  return [...xml.matchAll(/<node [^>]*>/g)].map((m) => { const g = (k) => unesc(new RegExp(` ${k}="([^"]*)"`).exec(m[0])?.[1] ?? ''), b = /bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"/.exec(m[0]);
    return { t: g('text'), d: g('content-desc'), c: g('class'), tap: g('clickable') === 'true', b: b ? b.slice(1).map(Number) : [0, 0, 0, 0] }; });
}
const clean = (s) => s.replace(/[\u200e\u200f\u2066-\u2069]/g, '').trim().toLowerCase();
const hit = (ns, label, o = {}) => { const w = clean(label); const ok = ns.filter((n) => n.b[3] - n.b[1] > 8 && n.b[2] - n.b[0] > 8 && [n.d, n.t].some((x) => { const v = clean(x); return v === w || v.startsWith(`${w}.`) || (o.part && v.includes(w)); })); return ok[o.first ? 0 : ok.length - 1] ?? null; };
/** Waits for a name on the screen (≤ `ms`), scrolling down for it when asked. */
async function see(label, o = {}) {
  const until = Date.now() + (o.ms ?? (o.scroll ? 80000 : 14000));
  let was = null;
  for (let k = 0; ; k++) {
    const n = hit(dump(cur || 'last'), label, o), y = n ? (n.b[1] + n.b[3]) / 2 : 0;
    // On a page that scrolls, what lies under the dock would hand the tap to the dock: scroll it up first. One that does
    // not move with the page is a dock button itself.
    // Stuck there on a page that says it goes on is a fault of the page: its end is not clear of the buttons (`dock`: a dock button).
    if (n && n.b[1] < 2300 && (!o.scroll || y < 1960)) return n;
    if (n && o.scroll && was !== null && Math.abs(y - was) < 5) { if (!o.dock) check(`${cur} "${label}" clear of the buttons`, false, `stays at ${Math.round(y)}`); return n; }
    if (k > 0 || n) was = n ? y : null;
    if (Date.now() > until) return null;
    if (o.scroll && (k > 0 || n)) { shq('adb shell input swipe 540 1700 540 900 500'); await sleep(900); } else await sleep(500);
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
/** The big button at the bottom, by its place: while it records the wave never rests, so the names can't be read then. */
const stopRec = () => shq('adb shell input tap 540 2200');
const back = async (w = 1800) => { shq('adb shell input keyevent KEYCODE_BACK'); await sleep(w); };
const rec = (name) => { const f = `/sdcard/${name}.mp4`; return { f, name, p: spawn('adb', ['shell', 'screenrecord', '--size', '720x1600', '--bit-rate', '8000000', '--time-limit', '60', f]) }; };
const recEnd = async (r) => { await sleep(300); shq('adb shell pkill -INT screenrecord'); await new Promise((ok) => { const t = setTimeout(ok, 6000); r.p.on('exit', () => { clearTimeout(t); ok(); }); }); await sleep(800); shq(`adb pull ${r.f} ${OUT}/clips/${r.name}.mp4`); shq(`adb shell rm ${r.f}`); };
/** Frames the phone drew while `f` played. */
async function fps(name, f) {
  shq(`adb shell dumpsys gfxinfo ${PKG} reset`); const t = Date.now(); await f();
  const g = shq(`adb shell dumpsys gfxinfo ${PKG}`), num = (re) => Number((re.exec(g) || [])[1] ?? NaN);
  log(`  ${name}: ${Math.round(num(/Total frames rendered: (\d+)/) / ((Date.now() - t) / 1000))} frames/s, middle ${num(/50th percentile: (\d+)ms/)} ms, slowest tenth ${num(/90th percentile: (\d+)ms/)} ms (software graphics: slower than a phone)`);
}
const calls = async () => JSON.parse((await run('JSON.stringify(window.__fam ? window.__fam.calls.filter((c) => /cheer|back|goal|recording_add|storage|join|create|share|week/.test(c[0])) : [])')) || '[]');
const go = async (h, wait = 3500) => { await run(`location.hash = ${JSON.stringify(h)}`); await sleep(wait); };
/** Family's own page with nothing over it: every part starts here, so one that failed never takes the next with it. The
 *  phone also names what lies under an open page, so the way there is through Me, which closes whatever is open. */
async function home() {
  await go('#/me', 1800); await go('#/me/family', 3000);
  if (await see(T('fy.recite'), { ms: 15000 })) return true;
  log(`  (${cur}: Family's page is not on the screen)`); return false;
}
const heroes = async () => JSON.stringify(await run(`(window.__calls || []).filter((c) => c[1] === 'hero').map((c) => c[5])`));
const step = async (name, f) => { cur = name; try { await f(); } catch (e) { check(name, false, String(e?.stack ?? e).slice(0, 300)); shot(`${name}-error`); } if (!shq(`adb shell pidof ${PKG}`)) { check(`${name} alive`, false, 'the app closed'); fs.appendFileSync(`${OUT}/crashes.txt`, `${name}\n${shq('adb logcat -d -s AndroidRuntime:E DEBUG:F | tail -60')}\n${shq(`adb shell dumpsys activity exit-info ${PKG} | head -60`)}\n${shq(`adb logcat -b events -d | grep -E 'am_kill|am_proc_died|am_crash|am_anr|am_low_memory|lmk' | tail -30`)}\n`); await start(); } };
const net = async (on) => { shq(`adb shell cmd connectivity airplane-mode ${on ? 'disable' : 'enable'}`); await sleep(on ? 6000 : 3000); };
/** Starts over as someone without a family (and, with `look` off, without a character yet) or in a full one. */
const family = async (kind, look = true) => { await run(`localStorage.setItem('qaFam', '${kind}'); ${look ? "localStorage.setItem('rankFigure', '02010110000000')" : "localStorage.removeItem('rankFigure')"}; localStorage.removeItem('qaFamState'); for (const k of Object.keys(localStorage)) if (/^fam[A-Z]/.test(k)) localStorage.removeItem(k); 1`); await sleep(9000); };

// —— set up: signed in, past the first screens, the language, dark or light ——
for (const s of ['system show_touches 1', 'global hide_error_dialogs 1', 'global anr_show_background 0']) shq(`adb shell settings put ${s}`);
shq('adb shell svc power stayon true'); if (process.env.QA_FONT) shq(`adb shell settings put system font_scale ${process.env.QA_FONT}`); shq(`adb shell cmd uimode night ${DARK ? 'yes' : 'no'}`); shq(`adb shell appops set ${PKG} SCHEDULE_EXACT_ALARM allow`);
const flags = { onboarded: '1', guideSeen: '1', tourSeen: '1', seasonTeaser: '1', seasonTeaserYear: '9999', mushafAsked: '1', mushafHint: '1', welcomed: '1', welcomeSeen: '1', obDone: '1', whyHere: '[]', comebackSeen: '9999-12-31', liteMode: LITE ? 'on' : 'off', uiLang: LANG, appearance: DARK ? 'dark' : 'light', qaFam: 'none', 'flag:family': 'on', qaMic: 'real', weekGiftPopped: new Date().toDateString() };
await start(1, 4000);
for (let k = 0; k < 3; k++) {
  await run(`(() => { for (const [k, v] of Object.entries(${JSON.stringify(flags)})) localStorage.setItem(k, v); localStorage.removeItem('obProgress'); return 1; })()`);
  await sleep(9000); await start(1, 5000);
  const st = await run(`[localStorage.getItem('onboarded'), localStorage.getItem('qaFam'), localStorage.getItem('uiLang'), !!window.__fam].join('|')`);
  log(`flags: ${st}`); if (st === `1|none|${LANG}|true`) break;
}
await run(`Capacitor.nativePromise('NativeUi', 'appearance', { mode: '${DARK ? 'dark' : 'light'}', hash: location.hash }).then(() => 1, (e) => String(e))`);
await sleep(20000); await start(); shot('00-start'); log(`dark: ${await run("matchMedia('(prefers-color-scheme: dark)').matches")}`);
const ONLY = (process.env.QA_ONLY || '').split(',').filter(Boolean), want = (p) => !ONLY.length || ONLY.includes(p);

if (want('make')) {
  await step('01-settings-row', async () => { await go('#/me/settings'); const n = await see(T('fy.title'), { scroll: true, ms: 80000 }); check('settings has Family', !!n); shot(cur); if (n) { press(n); await sleep(3000); } });
  await step('02-intro', async () => { if ((await run('location.hash')) !== '#/me/family') await go('#/me/family'); check('intro shows', !!(await see(T('fy.make')))); shot(cur); });
  await step('03-make', async () => {
    await tap(T('fy.make')); shot(`${cur}-form`);
    const f = dump(cur).find((n) => /EditText/.test(n.c)); if (f) { press(f); await sleep(1500); } shot(`${cur}-keyboard`);
    shq('adb shell input text "Hassan"'); await sleep(1500); shot(`${cur}-typed`);
    if (/mInputShown=true/.test(shq('adb shell dumpsys input_method | grep mInputShown'))) await back(1200);
    check('a look can be picked', await tap(`${T('fy.lookQ')} 2`, { scroll: true })); shot(`${cur}-look`);
    await tap(T('fy.a18'), { scroll: true }); shot(`${cur}-ready`); await tap(T('fy.makeBtn'), { wait: 4500 }); shot(`${cur}-share`);
    log(`  the look kept: ${await run("localStorage.getItem('rankFigure')")}`);
    check('family made', (await calls()).some((c) => c[0] === 'fam_create'), JSON.stringify((await calls()).filter((c) => c[0] === 'fam_create')).slice(0, 160));
  });
  await step('04-share', async () => { const n = await see(T('fy.shareBtn')); if (n) { press(n); await sleep(3000); } check('sharing turned on by hand only', (await calls()).some((c) => c[0] === 'fam_set_share' && c[1].p_on)); shot(cur); });
  await step('05-invite', async () => { if (!(await see(T('fy.share'), { ms: 3000 }))) await tap(T('fy.inviteBtn')); check('the code shows', !!(await see('4 8 2 6 1 5', { part: true, ms: 6000 })), 'by its name'); shot(cur); await back(); shot(`${cur}-after`); });
}
if (want('join')) {
  await step('06-join', async () => {
    await family('none', false); await start(); await go('#/me/family'); await tap(T('fy.join')); shot(`${cur}-empty`);
    shq('adb shell input text 000000'); await sleep(3000); shot(`${cur}-wrong`); check('a wrong code says so', !!(await see(T('fy.e.code'), { ms: 5000 })));
    for (let i = 0; i < 6; i++) shq('adb shell input keyevent KEYCODE_DEL'); await sleep(800); shq('adb shell input text 482615'); await sleep(3500); shot(`${cur}-found`);
    await tap(`${T('fy.lookQ')} 3`, { scroll: true }); await tap(T('fy.a18'), { scroll: true }); shot(`${cur}-ready`); await tap(T('fy.joinBtn'), { wait: 4500 }); shot(`${cur}-in`); check('joined', (await calls()).some((c) => c[0] === 'fam_join'));
  });
  await step('07-link', async () => {
    await family('none'); await start();
    shq(`adb shell am start -a android.intent.action.VIEW -d "https://ayah-studio.brandlift-888.workers.dev/i/#/fj/AbCdEfGh12345678" ${PKG}`); await sleep(7000); shot(cur);
    check('the link opens the invite', !!(await see(T('fy.joinBtn'), { ms: 8000 })), String(await run('location.hash')));
  });
}
await family('full'); await start();
if (want('board')) {
  await step('10-board', async () => { await run('window.__calls = []'); const t = await run('performance.now()'); await go('#/me/family', 4500); const c = await run(`(() => { const h = (window.__calls || []).find((c) => c[1] === 'show' && /family/.test(c[4])); return h ? Math.round(h[3] - ${t}) : 0; })()`); log(`  board drawn ${c} ms after it was asked for`); shot(cur); shq('adb shell input swipe 540 1800 540 700 500'); await sleep(1500); shot(`${cur}-2`); shq('adb shell input swipe 540 1800 540 700 500'); await sleep(1500); shot(`${cur}-3`); shq('adb shell input swipe 540 1800 540 700 500'); shq('adb shell input swipe 540 1800 540 700 500'); await sleep(1500); shot(`${cur}-end`); for (let k = 0; k < 2; k++) shq('adb shell input swipe 540 700 540 2100 300'); shq('adb shell input swipe 540 700 540 2100 300'); shq('adb shell input swipe 540 700 540 2100 300'); await sleep(1200); });
  await step('11-goal-yes', async () => { await home(); await tap(T('fy.goalFrom', { name: N.a }), { scroll: true, part: true, wait: 4500 }); shot(cur); await tap(T('fy.accept'), { wait: 2500 }); shot(`${cur}-set`); check('goal accepted', (await calls()).some((c) => c[0] === 'fam_goal_set')); await tap(T('fy.continue')); shot(`${cur}-after`); });
  await step('12-member', async () => { await tap(N.a); shot(cur); shq('adb shell input swipe 540 1800 540 900 500'); await sleep(1200); shot(`${cur}-2`); await back(); });
}
if (want('cheer')) {
  await home();
  await step('13-cheer', async () => {
    await tap(T('fy.cheerFor', { name: N.a }), { scroll: true }); await sleep(1500); shot(`${cur}-pick`);
    const r = rec('cheer'); await sleep(1500);
    await tap(T('fy.c1'), { wait: 1800 }); shot(`${cur}-says`);
    await fps('sending a cheer', async () => { await tap(T('fy.send'), { wait: 700 }); shot(`${cur}-flying`); await sleep(3200); });
    log(`  the heart's flight: ${await heroes()}`); shot(`${cur}-sent`); await recEnd(r);
    check('cheer sent', (await calls()).some((c) => c[0] === 'fam_cheer' && c[1].p_kind === 'cheer'), JSON.stringify((await calls()).filter((c) => c[0] === 'fam_cheer')).slice(0, 160)); await tap(T('fy.continue')); shot(`${cur}-after`);
  });
  await step('14-dua', async () => {
    await home(); await tap(N.a, { scroll: true }); await tap(T('fy.dua')); await sleep(1500); shot(`${cur}-pick`); const r = rec('dua'); await sleep(1500);
    await tap(T('fy.send'), { wait: 900 }); shot(`${cur}-flying`); await sleep(3200); log(`  the light's flight: ${await heroes()}`); shot(`${cur}-sent`); await recEnd(r); await tap(T('fy.continue')); await back();
  });
  await step('15-received', async () => {
    await home(); await run(`window.__fam.cheer('dua', 2)`); await sleep(5000); shot(`${cur}-waiting`); const r = rec('received'); await sleep(1500);
    await tap(T('fy.waiting'), { wait: 3500 }); shot(`${cur}-open`); await fps('answering', async () => { await tap(T('fy.ameen'), { wait: 900 }); shot(`${cur}-ameen`); await sleep(2500); }); await recEnd(r); shot(`${cur}-after`);
    check('Ameen sent', (await calls()).some((c) => c[0] === 'fam_back'));
  });
  await step('16-got-cheer', async () => { await home(); await run(`window.__fam.cheer('cheer', 7)`); await sleep(5000); const r = rec('got-cheer'); await sleep(1200); await tap(T('fy.waiting'), { wait: 3500 }); shot(`${cur}-open`); await tap(T('fy.heart'), { wait: 900 }); shot(`${cur}-heart`); await sleep(2500); await recEnd(r); });
}
if (want('goal')) await step('17-goal', async () => { await home(); await tap(N.b, { scroll: true }); await tap(T('fy.goal')); shot(cur); shq('adb shell input swipe 540 1700 540 900 500'); await sleep(1200); shot(`${cur}-2`); await tap(T('fy.sendGoal'), { wait: 3000 }); shot(`${cur}-sent`); check('goal offered', (await calls()).some((c) => c[0] === 'fam_goal_offer')); await tap(T('fy.continue')); });
if (want('recite')) {
  await step('20-recite-real-mic', async () => {
    await home(); await tap(T('fy.recite')); await sleep(1500); shot(`${cur}-pick`);
    if (words['fy.recSettings']) { // refused: said why, with the way to the phone's settings
      await tap(T('fy.recStart'), { wait: 3000 }); const no = dump('mic-no').find((n) => /^(don.t allow|عدم السماح|رفض)/i.test(n.t)); check('refusing the microphone', !!no); if (no) { press(no); await sleep(2500); } shot(`${cur}-refused`);
      if (await tap(T('fy.recSettings'), { wait: 3000 })) { check('the phone settings open', /settings/i.test(shq('adb shell dumpsys activity activities | grep -m1 -i ResumedActivity'))); shot(`${cur}-settings`); await back(2500); }
    }
    await tap(T('fy.recStart'), { wait: 3000 }); shot(`${cur}-asks`); const ns = dump('mic'); const al = ns.find((n) => /While using the app|أثناء استخدام/i.test(n.t)); check('the phone asks for the microphone', !!al); if (al) { press(al); await sleep(5000); }
    shot(`${cur}-recording`); stopRec(); await sleep(3500); shot(`${cur}-heard`); await back(1500); shot(`${cur}-left`); await back(1500);
  });
  await step('21-recite', async () => {
    await run(`localStorage.setItem('qaMic', 'tone')`); await sleep(9000); await start(); await go('#/me/family'); await tap(T('fy.recite')); await sleep(1200);
    await tap(T('fy.recStart'), { wait: 7000 }); shot(`${cur}-recording`); stopRec(); await sleep(4500); shot(`${cur}-hear`);
    const r = rec('recite-sent'); await sleep(1500); await fps('sent to the family', async () => { await tap(T('fy.recSend'), { wait: 1500 }); shot(`${cur}-sending`); await sleep(4000); }); shot(`${cur}-sent`); await recEnd(r);
    const c = await calls(); check('recitation uploaded and added', c.some((x) => x[0] === 'storage') && c.some((x) => x[0] === 'fam_recording_add'), JSON.stringify(c.filter((x) => /storage|recording_add/.test(x[0]))).slice(0, 260)); await tap(T('fy.continue'));
  });
  await step('22-album', async () => { await home(); await tap(T('fy.seeAll'), { scroll: true }); shot(cur); const ns = dump(cur); const p = ns.filter((n) => n.tap && n.b[2] - n.b[0] > 100 && n.b[2] - n.b[0] < 200 && n.b[1] > 500)[0]; if (p) { press(p); await sleep(2500); shot(`${cur}-playing`); } await back(); });
}
if (want('report')) await step('23-report', async () => { await home(); await tap(T('fy.repReady'), { scroll: true, wait: 3500 }); shot(cur); for (const k of [2, 3]) { shq('adb shell input swipe 540 1800 540 700 500'); await sleep(1300); shot(`${cur}-${k}`); } await back(); });
if (want('settings')) await step('24-settings', async () => { await home(); await tap(T('fy.settings')); shot(cur); shq('adb shell input swipe 540 1800 540 700 500'); await sleep(1300); shot(`${cur}-2`); await back(); });
if (want('offline')) {
  await step('30-offline', async () => {
    await net(false); await start(); await go('#/me/family', 4500); check('the board opens offline', !!(await see(N.a, { ms: 8000, scroll: true }))); shot(cur);
    await tap(T('fy.cheerFor', { name: N.b }), { scroll: true }); await sleep(1200); await tap(T('fy.send'), { wait: 4000 }); shot(`${cur}-cheer`); check('says it waits', !!(await see(T('fy.sending'), { ms: 5000 }))); await tap(T('fy.continue'));
  });
  await step('31-online', async () => { await net(true); for (let i = 0; i < 12 && !(await calls()).some((c) => c[0] === 'fam_cheer'); i++) await sleep(2500); check('the waiting cheer goes when back online', (await calls()).some((c) => c[0] === 'fam_cheer')); shot(cur); });
}
if (want('me')) await step('32-me', async () => { await start(); await go('#/me', 2500); for (let i = 0; i < 8; i++) { shot(`${cur}-cold-${i}`); await sleep(4000); } const n = await see(AR ? 'عائلة الحسن' : 'The Hassan family', { scroll: true, ms: 80000 }); check('Me shows the family card', !!n); shot(cur); });
if (want('bell')) await step('33-bell', async () => { await run(`window.__fam.cheer('cheer', 0)`); await sleep(4000); await go('#/notifications', 4500); shot(cur); });
shq('adb shell cmd connectivity airplane-mode disable');
const errs = fs.existsSync(`${OUT}/errors.txt`) ? fs.readFileSync(`${OUT}/errors.txt`, 'utf8').trim().split('\n').filter(Boolean) : [];
// (a text box placed on a page that closed the same moment: the app expects it, Capacitor's test builds print it anyway)
const real = errs.filter((e) => !/\{message: no surface\}/.test(e));
check('no page or screen errors', !real.length, real.slice(0, 4).join(' | ').slice(0, 600));
fs.writeFileSync(`${OUT}/logcat.txt`, shq('adb logcat -d -v time | grep -E "AndroidRuntime|NativeUi|Stage|Capacitor/Console.*(rror|\\[qa\\])" | tail -400'));
log(`done: ${bad} failed`);
process.exit(0);
