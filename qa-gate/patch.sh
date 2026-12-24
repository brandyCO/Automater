#!/usr/bin/env bash
# Adds the QA gate's test hooks to a CI copy of the app (never pushed anywhere): the signed-in test player
# (qaFake.ts, imported first by main.ts) and a few more appCheck hooks (a note, a long note, start listening).
set -euo pipefail
APP=$1; HERE=$(cd "$(dirname "$0")" && pwd)
cp "$HERE/qaFake.ts" "$APP/src/qaFake.ts"
sed -i "1i import './qaFake';" "$APP/src/main.ts"
# 'devoted' kept on the phone only (native thread 14 Dec): the account's synced copy would replace a test member state.
[ -f "$APP/src/cloud/kv.ts" ] && sed -i "s/^const DEVICE = new Set(\[/const DEVICE = new Set(['devoted', 'rankWeekSeen', /" "$APP/src/cloud/kv.ts"  # twice in a Set is harmless

# The running lesson, so the gate can answer right on purpose (window.__qaRun: cards, at; a choice card's opts/right).
[ -f "$APP/src/ui/courseRun.ts" ] && sed -i 's/^\(  constructor(readonly p: Prep, private readonly changed.*{\)$/\1 (window as any).__qaRun = this;/' "$APP/src/ui/courseRun.ts"
# Recite mode (mushaf thread 14 Dec): the emulator has no Arabic recogniser, so with reciteTest = 1 the test copy counts
# the phone as able to listen (the words come from __reciteSay).
# Native screen failures go to Sentry only (base.ts report, screenNative.ts failed): say them on the console too, so the
# gate's errors.txt holds them and console-no-screen-failed fails the run (Sentry AYAH-STUDIO-20, course-path, 24 Dec).
[ -f "$APP/src/native/screens/base.ts" ] && sed -i "s/^function report(sid: string, kind: 'slow' | 'failed', e?: unknown) {$/&\n  if (kind === 'failed') console.error('[qa] native screen failed', sid, String((e as Error)?.stack ?? (e as Error)?.message ?? e).slice(0, 400));/" "$APP/src/native/screens/base.ts"
[ -f "$APP/src/native/screenNative.ts" ] && sed -i "s/^function failed(e: unknown) {$/&\n  console.error('[qa] native screen failed', 'screenNative', String((e as Error)?.message ?? e).slice(0, 300));/" "$APP/src/native/screenNative.ts"
[ -f "$APP/src/ui/follow.ts" ] && sed -i "s/^export function followSupported(): Promise<boolean> {$/&\n  try { if (localStorage.getItem('reciteTest') === '1') return Promise.resolve(true); } catch { \/* blocked *\/ }/" "$APP/src/ui/follow.ts"
cat >> "$APP/src/appCheck.ts" <<'TS'

// —— QA gate hooks (qa-gate/patch.sh) ——
Object.assign(CHECKS, {
  'qa:toast': () => import('./ui/dom').then((m) => m.toast('Not enough Light yet', { action: { label: 'Earn Light', on: () => {} } })),
  'qa:toast-long': () => import('./ui/dom').then((m) => m.toast('New badge earned: Steadfast reader of the dawn hours, thirty mornings in a row')),
  'qa:harvest': () => import('./ui/harvest').then((m) => m.harvest([{ label: 'Pages read', light: 20 }, { label: 'Listening', light: 15 }, { label: 'Lessons', light: 30 }])),
  // Welcome back with the first sync still pending: pull takes 3 s a request, the push 8 s. Marks: [ms from the round's
  // start, state, first]; Continue must unlock after the pull, not after the push.
  'qa:welcome-back': async () => {
    localStorage.removeItem('syncMeta');
    (window as any).__qaDelay = { pull: 3000, push: 8000 };
    const s = await import('./cloud/sync');
    const f = await import('./ui/firstScreen');
    const wb: any = ((window as any).__wb = { t0: performance.now(), ev: [] as unknown[] });
    s.onSyncStatus((st: any) => wb.ev.push([Math.round(performance.now() - wb.t0), st.state, st.first]));
    void f.welcomeBack();
    setTimeout(() => void s.syncNow(), 300);
  },
  // The hadith of the day's id (window.__hdDay), and its picture made straight from the share code (the Arabic run's fallback).
  'qa:hadith-id': () => import('./data/hadith').then(async (m) => { const d = await m.hadithOfDay(); (window as any).__hdDay = d ? d.h[0] : 0; }),
  'qa:hadith-share': () => Promise.all([import('./data/hadith'), import('./ui/hadith')]).then(async ([D, U]) => {
    const id = (window as any).__hdDay; const code = await D.hadithLang(); const r = await U.record(id, code);
    if (r) await U.shareCard(id, r.d, code, true, U.showMode(code, r.d));
  }),
  'qa:theme-gold': () => import('./ui/theme').then((m) => m.setTheme('gold')),
  'qa:theme-ocean': () => import('./ui/theme').then((m) => m.setTheme('ocean')),
  'qa:theme-default': () => import('./ui/theme').then((m) => { localStorage.removeItem('brandTheme'); m.setTheme(m.themeId()); }),
  'qa:pu-friend': () => import('./ui/powerUp').then((m) => void m.powerUp(12, { friend: { code: '02100050300310', name: 'Maryam', lampN: 2 } })),
  'qa:pu-friend-none': () => import('./ui/powerUp').then((m) => void m.powerUp(12, { friend: { code: null, name: 'Maryam' } })),
  'qa:pu-level': () => import('./ui/powerUp').then((m) => void m.powerUp(5, { custom: { kicker: 'Level up!', label: 'Level', sub: 'Level 5', aura: 2 } } as any)),
  'qa:rank-flag': () => import('./together/ranks').then((m) => { window.addEventListener('outbox-refused', (e: any) => { (window as any).__qaRefused = String(e.detail?.message ?? 'refused'); }); return m.setFlag('LB'); }),
  'qa:quiet-popups': () => import('./data/readLog').then((r) => { localStorage.setItem('weekGiftPopped', new Date().toDateString()); void r; localStorage.setItem('seasonTeaserYear', '9999'); }),
  'qa:rec-search': () => Promise.all([import('./data/reciters'), import('./ui/recordings')]).then(([R, S]) => {
    const list = document.createElement('div');
    for (const r of R.RECITERS) { const g = document.createElement('div'); g.className = 'rec-group'; g.textContent = r.name; list.append(g); }
    const out: Record<string, unknown> = {};
    for (const q of ['Alafasy', 'Mishary', 'Sudais', 'Husary', 'Minshawi', 'العفاسي']) {
      const inp = S.reciterSearchBox(list, ''); inp.value = q; inp.dispatchEvent(new Event('input'));
      out[q] = Array.from(list.children).filter((c) => !(c as HTMLElement).hidden).map((c) => c.textContent).slice(0, 3);
    }
    out.sample = R.RECITERS.slice(0, 6).map((r) => [r.name, r.short, R.recordingLabel(r)]);
    (window as any).__recSearch = JSON.stringify(out);
  }),
  // Gapless per-ayah playback (PR 434, src/ui/ayahChain.ts): every file laid on the Web Audio clock, and every event.
  'qa:chain-log': () => import('./ui/ayahChain').then((m) => {
    const P: any = (m as any).AyahChain.prototype; const w: any = window;
    if (P.__qa) return; P.__qa = 1;
    const add = P.add, fire = P.fire;
    P.add = function (a: number, d: any, at: number, off: number) {
      const why = this.segs.length ? 'pump' : 'play';
      const r = add.call(this, a, d, at, off); const sg = this.segs[this.segs.length - 1];
      (w.__chain = w.__chain || []).push({ a, why, at: +sg.at.toFixed(4), end: +sg.end.toFixed(4), off: +off.toFixed(4), lead: +d.lead.toFixed(4), tail: +d.tail.toFixed(4), dur: +d.buf.duration.toFixed(4), now: +this.ctx.currentTime.toFixed(4), st: this.ctx.state, url: String(d.url).slice(-44) });
      return r;
    };
    P.fire = function (t: string) { if (t !== 'timeupdate') (w.__chainEv = w.__chainEv || []).push([t, Math.round(performance.now()), this.ayah, this.ctx ? +this.ctx.currentTime.toFixed(3) : null]); return fire.call(this, t); };
  }),
  'qa:player': () => Promise.all([import('./data/quran'), import('./ui/playerHub')]).then(async ([q, h]) => { (window as any).__pl = await h.loadPlayer(await q.loadMeta()); }),
  // The app's own language switch (Me → ⚙ → Language calls this: uiLang + a page reload).
  'qa:lang-ar': () => import('./i18n').then((m) => m.setLang('ar' as any)),
  'qa:lang-en': () => import('./i18n').then((m) => m.setLang('en' as any)),
  'qa:lang': () => import('./i18n').then((m) => m.setLang((window as any).__lang)),
  // Boost hours (next-update 1868b2b0, data/prayerClock.ts): today's Maghrib (or Fajr, window.__boostKind) kept 5 min ago,
  // under the prayer settings' own signature so the app keeps it; takes effect on the next app start. qa:boost-off drops it.
  'qa:boost-now': () => Promise.all([import('./data/readLog'), import('./data/prayer')]).then(([r, p]) => {
    const s = p.prayerSettings() as any, sig = s.lat == null ? '' : `${s.lat},${s.lng},${s.method}`, k = r.dayKey(new Date());
    const kind = (window as any).__boostKind || 'maghrib', now = Date.now(), start = now - 5 * 60000;
    localStorage.setItem('maghribAt', JSON.stringify({ sig, at: { [k]: kind === 'maghrib' ? start : now + 6 * 3600e3 }, fj: { [k]: kind === 'fajr' ? start : now - 6 * 3600e3 } }));
    (window as any).__boostSet = { sig, k, kind, start };
  }),
  'qa:boost-off': () => { localStorage.removeItem('maghribAt'); },
  'qa:pace': () => import('./data/goals').then((m) => m.choosePace('steady')),
  'qa:stop': () => Promise.all([import('./data/quran'), import('./ui/playerHub')]).then(async ([q, h]) => (await h.loadPlayer(await q.loadMeta())).stop()),
  'qa:play': () => Promise.all([import('./data/quran'), import('./ui/playerHub')]).then(async ([q, h]) => (await h.loadPlayer(await q.loadMeta())).playFrom(2, 1)),
});
TS
grep -q "qaFake" "$APP/src/main.ts" && echo "patched"
