// QA gate only (added to a test copy of the app by qa-gate/patch.sh, never to the real app): with localStorage
// qaFake = 1 the app is signed in as a test player whose league, rival, duel and profile are answered on the phone
// itself, so the emulator sees what a signed-in player sees. Everything else goes to the network as usual.
/* eslint-disable @typescript-eslint/no-explicit-any */
const SB = 'https://jposubjybzstfmnngews.supabase.co';
const KEY = 'sb-jposubjybzstfmnngews-auth-token';
try {
  if (localStorage.getItem('qaFake') === '1') {
    const uid = '11111111-1111-4111-8111-111111111111';
    const b64 = (o: unknown) => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
    const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: uid, role: 'authenticated', exp: 4102444800, aud: 'authenticated' })}.x`;
    const user = { id: uid, aud: 'authenticated', role: 'authenticated', email: 'qa@example.com', app_metadata: { provider: 'google' }, user_metadata: { full_name: 'Amina Test' }, created_at: '2026-11-01T00:00:00Z' };
    if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify({ access_token: jwt, refresh_token: 'r', expires_at: 4102444800, expires_in: 99999999, token_type: 'bearer', user }));
    const day = new Date().toISOString().slice(0, 10);
    const me = { name: 'Amina Test', score: 340, me: true, pid: 'p1', xp: 2900, tier: 2, avatar: 1, frame: 0 };
    const rival = { name: 'Yusuf Abdullah-Rahman', score: 365, me: false, pid: 'p2', xp: 3100, tier: 2, avatar: 3, frame: 0 };
    const names = ['Fatima Az-Zahra', 'Omar', 'Khadija Bint Khuwaylid', 'Ibrahim', 'Maryam', 'Hamza', 'Zaynab', 'Bilal', 'Aisha', 'Salman', 'Ruqayya', 'Anas'];
    const rows = [rival, ...names.map((n, i) => ({ name: n, score: 600 - i * 45, me: false, pid: `p${i + 3}`, xp: 4000 - i * 200, tier: 2, avatar: (i % 8) + 1, frame: 0 })), me]
      .sort((a, b) => b.score - a.score);
    const status = { name: me.name, tier: 2, avatar: 1, frame: 0, figure: null, bestTier: 2, bestPlace: 3, wins: 1, prizes: 2, private: false, total: 2900, week: 340, weekPlace: rows.indexOf(me) + 1, weekPlayers: rows.length, allPlace: 420, allPlayers: 9000,
      quest: { kind: 'pages', target: 50, done: 18, bonus: 50, complete: null }, rival: { ...rival, gap: 25, act: { pages: 6, listen: 12, lessons: 2, at: new Date().toISOString() } }, last: { score: 410, tier: 1, size: 15, place: 2 }, weekStart: day };
    const end = new Date(Date.now() + 3 * 864e5).toISOString();
    const duel = { on: true, duel: { id: 'd1', week: day, end, day: 3, me: 340, them: 365, rival }, quests: [{ kind: 'pages', target: 10, done: true }, { kind: 'listen', target: 15, done: false }, { kind: 'lessons', target: 3, done: false }], last: null };
    const profile = { ...me, relation: 'me', show: 255, bestTier: 2, week: 340, streak: 12, trophies: 2, pages: 140, listen: 300, follow: { on: false, back: false, followers: 7, following: 9 }, badges: { top: [], n: 6 }, cups: [] };
    const answers: Record<string, unknown> = { rank_league: { tier: 2, players: rows }, rank_status: status, rank_my_duel: duel, rank_profile: profile };
    const real = window.fetch.bind(window);
    const json = (o: unknown) => new Response(JSON.stringify(o), { status: 200, headers: { 'content-type': 'application/json' } });
    window.fetch = (async (input: any, init?: any) => {
      const url = typeof input === 'string' ? input : input?.url ?? String(input);
      if (!url.startsWith(SB)) return real(input, init);
      const p = new URL(url).pathname;
      ((window as any).__qaSent ??= []).push(p);
      if (p.endsWith('/auth/v1/user')) return json(user);
      if (p.startsWith('/auth/')) return json({});
      const m = /\/rpc\/([a-z_]+)/.exec(p);
      if (m) return json(m[1] in answers ? answers[m[1]] : null);
      return json([]);
    }) as typeof fetch;
  }
} catch { /* the real app */ }
export {};
