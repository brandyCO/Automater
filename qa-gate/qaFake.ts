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
    const store = localStorage.getItem('qaStore') === '1'; // store screenshots: plain first names, no famous names
    const me = { name: store ? 'Amina' : 'Amina Test', score: 340, me: true, pid: 'p1', xp: 2900, tier: 2, avatar: 1, frame: 0 };
    const rival = { name: store ? 'Yusuf' : 'Yusuf Abdullah-Rahman', score: 365, me: false, pid: 'p2', xp: 3100, tier: 2, avatar: 3, frame: 0 };
    const names = store ? ['Sara', 'Omar', 'Layla', 'Ibrahim', 'Maryam', 'Hamza', 'Zaynab', 'Adam', 'Noor', 'Salman', 'Huda', 'Anas'] : ['Fatima Az-Zahra', 'Omar', 'Khadija Bint Khuwaylid', 'Ibrahim', 'Maryam', 'Hamza', 'Zaynab', 'Bilal', 'Aisha', 'Salman', 'Ruqayya', 'Anas'];
    const rows = [rival, ...names.map((n, i) => ({ name: n, score: 600 - i * 45, me: false, pid: `p${i + 3}`, xp: 4000 - i * 200, tier: 2, avatar: (i % 8) + 1, frame: 0 })), me]
      .sort((a, b) => b.score - a.score);
    const status = { name: me.name, tier: 2, avatar: 1, frame: 0, figure: null, bestTier: 2, bestPlace: 3, wins: 1, prizes: 2, private: false, total: 2900, week: 340, weekPlace: rows.indexOf(me) + 1, weekPlayers: rows.length, allPlace: 420, allPlayers: 9000,
      quest: { kind: 'pages', target: 50, done: 18, bonus: 50, complete: null }, rival: { ...rival, gap: 25, act: { pages: 6, listen: 12, lessons: 2, at: new Date().toISOString() } }, last: { score: 410, tier: 1, size: 15, place: 2 }, weekStart: day };
    const end = new Date(Date.now() + 3 * 864e5).toISOString();
    const duel = { on: true, duel: { id: 'd1', week: day, end, day: 3, me: 340, them: 365, rival }, quests: [{ kind: 'pages', target: 10, done: true }, { kind: 'listen', target: 15, done: false }, { kind: 'lessons', target: 3, done: false }, { kind: 'adhkar', target: 1, done: false }, { kind: 'dhikr', target: 100, done: false }], last: null };
    const profile = { ...me, relation: 'me', show: 255, bestTier: 2, week: 340, streak: 12, trophies: 2, pages: 140, listen: 300, follow: { on: false, back: false, followers: 7, following: 9 }, badges: { top: [], n: 6 }, cups: [] };
    const friend = (r: any, i: number) => ({ ...r, score: undefined, streak: 3 + i, meToday: true, themToday: i % 2 === 0, since: '2026-11-20', week: r.score, live: i === 0 ? 'read' : null });
    const friends = { friends: rows.filter((r) => !r.me).slice(0, 6).map(friend), asks: [], sent: [] };
    const ago = (d: number) => new Date(Date.now() - d * 864e5).toISOString();
    const challenges = [
      { id: 'c1', code: null, start: null, end: null, waiting: true, expired: false, day: null, over: false, claimed: false, me: null, them: null, friend: rows[2], kind: 'pages', asked: true, incoming: false },
      { id: 'c2', code: null, start: ago(4), end: null, waiting: true, expired: true, day: null, over: false, claimed: false, me: null, them: null, friend: rows[4], kind: 'listen', asked: true, incoming: false },
    ];
    // Friends' wins for News (next-update 1868b2b0): unit n of a course (n = (course index + 1) * 1000 + unit) and a Hijri
    // month badge (n = year * 100 + month: 144807 = Rajab 1448), beside an older streak row.
    const feat = (r: any, f: any) => ({ ...r, score: undefined, ...f, cheers: 1, cheered: false });
    const feats = { friends: [feat(rows[1], { id: 901, kind: 'unit', n: 1003, at: ago(0.05) }), feat(rows[2], { id: 902, kind: 'month', n: 144807, at: ago(0.2) }),
      feat(rows[3], { id: 903, kind: 'unit', n: 3002, at: ago(0.6) }), feat(rows[4], { id: 904, kind: 'streak', n: 30, at: ago(1.2) })], mine: [] };
    const boards = [{ id: 'b1', name: store ? 'Weekend circle' : 'Fath Makkah learners circle of the masjid', code: 'FATH12', mine: true, members: rows.length }];
    const answers: Record<string, unknown> = { rank_league: { tier: 2, players: rows }, rank_status: status, rank_my_duel: duel, rank_profile: profile,
      rank_global: rows, rank_board: rows, rank_my_boards: boards, rank_my_friends: friends, rank_my_challenges: challenges, rank_feats_feed: feats };
    const real = window.fetch.bind(window);
    const json = (o: unknown) => new Response(JSON.stringify(o), { status: 200, headers: { 'content-type': 'application/json' } });
    window.fetch = (async (input: any, init?: any) => {
      const url = typeof input === 'string' ? input : input?.url ?? String(input);
      if (!url.startsWith(SB)) return real(input, init);
      const p = new URL(url).pathname;
      ((window as any).__qaSent ??= []).push(p);
      // Welcome-back check: slow the progress pull and the push separately (window.__qaDelay = { pull, push } ms).
      const dl = (window as any).__qaDelay;
      if (dl && p.includes('/rest/v1/user_docs')) {
        const push = (init?.method ?? (typeof input === 'object' ? input?.method : undefined) ?? 'GET').toUpperCase() !== 'GET';
        ((window as any).__qaDocs ??= []).push([push ? 'push' : 'pull', Math.round(performance.now())]);
        await new Promise((r) => setTimeout(r, push ? dl.push : dl.pull));
      }
      if (p.endsWith('/auth/v1/user')) return json(user);
      if (p.startsWith('/auth/')) return json({});
      const m = /\/rpc\/([a-z_]+)/.exec(p);
      if (m) return json(m[1] in answers ? answers[m[1]] : null);
      return json([]);
    }) as typeof fetch;
  }
} catch { /* the real app */ }
export {};
