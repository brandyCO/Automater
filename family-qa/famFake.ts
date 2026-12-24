// Emulator check only (added to a test copy of the app by family-qa/patch.sh, never to the real app): with localStorage
// qaFam set, the app is signed in as a test person whose family is answered on the phone itself, by the same rules as the
// server branch (docs/family-server.md). The state is kept in localStorage, so a cold start finds what was done before.
// With the phone really offline (airplane mode) every call fails, as it would.
/* eslint-disable @typescript-eslint/no-explicit-any */
const SB = 'https://jposubjybzstfmnngews.supabase.co', AUTH = 'sb-jposubjybzstfmnngews-auth-token', K = 'qaFamState';
const day = 864e5, iso = (d: number) => new Date(Date.now() + d * day).toISOString(), date = (d: number) => iso(d).slice(0, 10);
const kept = localStorage.getItem('qaFam');
if (kept) {
  const ar = localStorage.getItem('uiLang') === 'ar';
  const N = ar ? { fam: 'عائلة الحسن', me: 'بلال', a: 'مريم', b: 'يوسف', c: 'عمر', d: 'هدى', p: 'نزهة في الحديقة' } : { fam: 'The Hassan family', me: 'Bilal', a: 'Maryam', b: 'Yusuf', c: 'Omar', d: 'Huda', p: 'Ice cream by the sea' };
  const fig = { me: '02010110000000', a: '01100043340100', b: '06010124000000', d: '05100042310000', c: '04010213030000' };
  const uid = '11111111-1111-4111-8111-111111111111';
  const b64 = (o: unknown) => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: uid, role: 'authenticated', exp: 4102444800, aud: 'authenticated' })}.x`;
  const user = { id: uid, aud: 'authenticated', role: 'authenticated', email: 'qa@example.com', app_metadata: { provider: 'google' }, user_metadata: { full_name: N.me }, created_at: '2026-11-01T00:00:00Z' };
  if (!localStorage.getItem(AUTH)) localStorage.setItem(AUTH, JSON.stringify({ access_token: jwt, refresh_token: 'r', expires_at: 4102444800, expires_in: 99999999, token_type: 'bearer', user }));
  /** `qaFam` names where to start: 'none' (no family yet) or 'full' (four people, goals, recitations, two reports). */
  const fresh = (kind: string): any => ({ kind, in: kind === 'full', share: kind === 'full', org: true, alone: false, push: 1, age: '18+', name: N.fam, cheers: [], sent: [],
    goals: kind === 'full' ? [{ id: 1, member: 'm1', set_by: 'm2', kind: 'surah', target: 67, ref: null, promise: N.p, due: date(5), state: 'offered', done_at: null }] : [],
    recs: kind === 'full' ? [
      { id: 11, mid: 'm3', surah: 93, from: 1, to: 11, path: 'x/1.wav', secs: 8, first: true, expires_at: null, at: iso(-0.4), fav: true, favs: 2 },
      { id: 10, mid: 'm2', surah: 1, from: 1, to: 7, path: 'x/2.wav', secs: 8, first: false, expires_at: iso(9), at: iso(-3), fav: false, favs: 0 },
      { id: 9, mid: 'm1', surah: 2, from: 255, to: 257, path: 'x/3.wav', secs: 8, first: true, expires_at: null, at: iso(-6), fav: false, favs: 1 },
      { id: 8, mid: 'm3', surah: 112, from: 1, to: 4, path: 'x/4.wav', secs: 8, first: true, expires_at: null, at: iso(-12), fav: false, favs: 0 }] : [] });
  const read = (): any => { try { const s = JSON.parse(localStorage.getItem(K) ?? 'null'); if (s?.kind === kept) return s; } catch { /* new */ } return fresh(kept); };
  let S = read();
  const save = () => localStorage.setItem(K, JSON.stringify(S));
  /** The check changes the server's side (a cheer arrives) here. */
  (window as any).__fam = { get: () => S, set: (o: any) => { Object.assign(S, o); save(); dispatchEvent(new Event('online')); }, calls: [] as unknown[],
    cheer: (kind: string, line: number) => { S.cheers = [{ id: 500 + Math.floor(Math.random() * 1e6), from: 'm2', kind, line, at: iso(0) }]; save(); dispatchEvent(new Event('online')); } };
  const members = () => [
    { mid: 'm1', role: S.org ? 'organiser' : 'member', share: S.share, joined_at: iso(-20), name: N.me, figure: localStorage.getItem('rankFigure')?.replace(/"/g, '') || fig.me, streak: S.share ? 24 : null, me: true, days: S.share ? 0b110111 : null, today: S.share ? true : null },
    ...(S.alone ? [] : [
      { mid: 'm2', role: S.org ? 'member' : 'organiser', share: true, joined_at: iso(-19), name: N.a, figure: fig.a, streak: 41, me: false, days: 0b011111, today: false },
      { mid: 'm3', role: 'member', share: true, joined_at: iso(-18), name: N.b, figure: fig.b, streak: 6, me: false, days: 0b111000, today: true },
      { mid: 'm4', role: 'member', share: false, joined_at: iso(-2), name: N.c, figure: fig.c, streak: null, me: false, days: null, today: null }])];
  const state = () => (!S.in ? null : { family: { id: `fam-${kept}`, name: S.name, created_at: iso(-20), code: S.org ? '482615' : null, code_until: S.org ? iso(1.4) : null, token: S.org ? 'AbCdEfGh12345678' : null, token_until: S.org ? iso(12) : null },
    me: { mid: 'm1', role: S.org ? 'organiser' : 'member', share: S.share, report_push: S.push, may_record: S.share, age_band: S.age }, members: members(), goals: S.goals, cheers: S.cheers, sent: S.sent });
  const rep = (w: number, days: number) => ({ week: date(w), at: iso(w + 7), read: w !== -12 || !!S.read, body: { week: date(w), last: date(w + 6), hidden: 1, members: [
    { mid: 'm1', name: N.me, figure: fig.me, streak: 24, days, lessons: 9, pages: 14, minutes: 52, surahs_read: 1, note: { kept: 12, new: [], juzAmma: 11 }, recording: null, goal: null, state: 'good' },
    { mid: 'm2', name: N.a, figure: fig.a, streak: 41, days: 127, lessons: 6, pages: 21, minutes: 0, surahs_read: 0, note: { new: [94] }, recording: null, goal: { kind: 'pages', target: 20, state: 'done', due: date(w + 6) }, state: 'good' },
    { mid: 'm3', name: N.b, figure: fig.b, streak: 6, days: 0b0101100, lessons: 3, pages: 0, minutes: 18, surahs_read: 0, note: { new: [93, 94] }, recording: { id: 11, surah: 93, from: 1, to: 11, at: iso(-1), new: true }, goal: null, state: 'good' },
    { mid: 'm5', name: N.d, figure: fig.d, streak: 0, days: 0, lessons: 0, pages: 0, minutes: 0, surahs_read: 0, note: null, recording: null, goal: null, state: 'quiet' }] } });
  const answer = (fn: string, a: any): unknown => {
    switch (fn) {
      case 'fam_state': return state();
      case 'fam_create': Object.assign(S, { in: true, alone: true, share: false, org: true, name: a.p_name, goals: [], recs: [] }); return state();
      case 'fam_preview': return a.p === '000000' ? null : { name: N.fam, organiser: N.a, members: 3, full: a.p === '111111' };
      case 'fam_join': Object.assign(S, { in: true, org: false, share: false, alone: false, name: N.fam }); return state();
      case 'fam_set_share': S.share = a.p_on; return state();
      case 'fam_set_push': S.push = a.p; return null;
      case 'fam_renew_invite': case 'fam_remove': return state();
      case 'fam_rename': S.name = a.p_name; return state();
      case 'fam_leave': case 'fam_close': S.in = false; return null;
      case 'fam_cheers_seen': S.cheers = []; return null;
      case 'fam_fav': S.recs = S.recs.map((r: any) => (r.id === a.p_id ? { ...r, fav: a.p_on ?? !r.fav, favs: r.favs + (r.fav ? -1 : 1) } : r)); return null;
      case 'fam_recording_delete': S.recs = S.recs.filter((r: any) => r.id !== a.p_id); return null;
      case 'fam_report_read': S.read = true; return null;
      case 'fam_cheer': S.sent.unshift({ id: 90 + S.sent.length, kind: a.p_kind, line: a.p_line, at: iso(0), to: a.p_to, back: false }); return 90;
      case 'fam_goal_offer': S.goals.push({ id: 50, member: a.p_to, set_by: 'm1', kind: a.p_kind, target: a.p_target, ref: null, promise: a.p_promise, due: a.p_due, state: 'offered', done_at: null }); return 50;
      case 'fam_goal_set': S.goals = S.goals.filter((g: any) => g.id !== a.p_id || a.p_state !== 'declined').map((g: any) => (g.id === a.p_id ? { ...g, state: a.p_state } : g)); return true;
      case 'fam_recordings': return S.recs;
      case 'fam_recording_add': { const first = !S.recs.some((r: any) => r.mid === 'm1' && r.surah === a.p_surah); const id = 60 + S.recs.length; S.recs.unshift({ id, mid: 'm1', surah: a.p_surah, from: a.p_from, to: a.p_to, path: a.p_path, secs: a.p_secs, first, expires_at: first ? null : iso(14), at: iso(0), fav: false, favs: 0 }); return { id, first }; }
      case 'fam_recordings_gone': return [];
      case 'fam_reports': return kept === 'full' && S.in ? [rep(-12, 0b1110111), rep(-19, 0b0010111)] : [];
      default: return null;
    }
  };
  /** Eight seconds that rise and fall like a voice, for the album's recitations. */
  const wav = () => {
    const r = 8000, n = r * 8, b = new DataView(new ArrayBuffer(44 + n * 2)); const s = (o: number, t: string) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    s(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, r, true); b.setUint32(28, r * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.sin(i / r * 6.283 * 180) * 9000 * Math.max(0, Math.sin(i / r * 2.1)) * (0.6 + 0.4 * Math.sin(i / r * 9)), true);
    return new Blob([b.buffer], { type: 'audio/wav' });
  };
  // The emulator's microphone hears nothing: with qaMic = tone a voice-like sound stands in, so the wave can be seen.
  if (localStorage.getItem('qaMic') === 'tone') {
    navigator.mediaDevices.getUserMedia = async () => {
      const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(), d = c.createMediaStreamDestination();
      await c.resume().catch(() => {});
      o.frequency.value = 170; o.connect(g).connect(d); g.gain.value = 0;
      for (let i = 0; i < 400; i++) g.gain.linearRampToValueAtTime(i % 7 === 0 ? 0.01 : 0.1 + 0.35 * Math.abs(Math.sin(i * 1.7)), c.currentTime + i * 0.12);
      o.start(); return d.stream;
    };
  }
  const real = window.fetch.bind(window);
  const json = (o: unknown) => new Response(JSON.stringify(o), { status: 200, headers: { 'content-type': 'application/json' } });
  window.fetch = (async (input: any, init?: any) => {
    const url = typeof input === 'string' ? input : input?.url ?? String(input);
    if (!url.startsWith(SB)) return real(input, init);
    if (navigator.onLine === false) throw new TypeError('Failed to fetch');
    const p = new URL(url).pathname, log = (window as any).__fam.calls;
    await new Promise((r) => setTimeout(r, 180)); // a quick server
    if (p.endsWith('/auth/v1/user')) return json(user);
    if (p.startsWith('/auth/')) return json({});
    const fn = /\/rpc\/([a-z_]+)/.exec(p)?.[1];
    if (fn) {
      if (!fn.startsWith('fam_')) return json(/friends|feats|news|social/.test(fn) ? { friends: [], mine: [], near: [], asks: [], sent: [], followers: [], following: [] } : null);
      let a: any = {}; try { a = JSON.parse(init?.body ?? (typeof input === 'object' ? await input.clone().text() : '') ?? '{}'); } catch { /* none */ }
      log.push([fn, a]);
      const out = answer(fn, a); save(); return json(out);
    }
    if (p.includes('/storage/v1/object/sign/') && url.includes('token=')) return new Response(wav(), { status: 200, headers: { 'content-type': 'audio/wav' } });
    if (p.includes('/storage/')) { log.push(['storage', `${init?.method ?? 'GET'} ${p}`]); return json({ Key: 'x', path: 'x', signedURL: `/object/sign/family-recordings/x.wav?token=q` }); }
    return json([]);
  }) as typeof fetch;
}
export {};
