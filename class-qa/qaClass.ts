// Emulator check only (added to a test copy of the app by class-qa/patch.sh, never to the real app): with localStorage
// qaWho = T (teacher) or S (student) the app is signed in as that test person, and its class calls go to the check's own
// server on the computer (class-qa/server.mjs: the app's real SQL on a real Postgres, over adb reverse). Every other
// server call answers empty. With the phone really offline (airplane mode) every call fails, as it would.
/* eslint-disable @typescript-eslint/no-explicit-any */
const SB = 'https://jposubjybzstfmnngews.supabase.co', AUTH = 'sb-jposubjybzstfmnngews-auth-token', QA = 'http://127.0.0.1:8787';
const PEOPLE: Record<string, [string, string]> = { T: ['a1a1a1a1-0000-0000-0000-000000000001', 'Bilal Haddad'], S: ['c3c3c3c3-0000-0000-0000-000000000003', 'Sara Khalid'] };
const who = localStorage.getItem('qaWho');
if (who && PEOPLE[who]) {
  const [uid, name] = PEOPLE[who];
  const b64 = (o: unknown) => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: uid, role: 'authenticated', exp: 4102444800, aud: 'authenticated' })}.x`;
  const user = { id: uid, aud: 'authenticated', role: 'authenticated', email: 'qa@example.com', app_metadata: { provider: 'google' }, user_metadata: { full_name: name }, created_at: '2026-10-01T00:00:00Z' };
  if (!(localStorage.getItem(AUTH) ?? '').includes(uid)) localStorage.setItem(AUTH, JSON.stringify({ access_token: jwt, refresh_token: 'r', expires_at: 4102444800, expires_in: 99999999, token_type: 'bearer', user }));
  const calls: unknown[] = []; (window as any).__cls = { calls, who };
  // the phone's own check with the app closed (ClassCheckPlugin) asks this server too
  const cap = (window as any).Capacitor, np = cap?.nativePromise?.bind(cap);
  if (np) cap.nativePromise = (p: string, m: string, o: any) => np(p, m, p === 'ClassCheck' && m === 'set' ? { ...o, url: `${QA}/class_notice` } : o);
  const real = window.fetch.bind(window);
  const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  window.fetch = (async (input: any, init?: any) => {
    const url = typeof input === 'string' ? input : input?.url ?? String(input);
    if (!url.startsWith(SB)) return real(input, init);
    if (navigator.onLine === false) throw new TypeError('Failed to fetch');
    const p = new URL(url).pathname;
    if (p.endsWith('/auth/v1/user')) return json(user);
    if (p.startsWith('/auth/')) return json({});
    if (p.startsWith('/storage/')) { // recordings: the check's own store (POST and GET only, no headers: no preflight)
      const m = init?.method ?? 'GET', r = await real(`${QA}${p}?uid=${uid}&m=${m}`, m === 'GET' ? {} : { method: 'POST', body: init?.body }), type = r.headers.get('content-type') ?? '';
      calls.push([`storage ${m}`, p]);
      return new Response(await r.blob(), { status: r.status, headers: { 'content-type': type } });
    }
    const fn = /\/rpc\/([a-z_]+)/.exec(p)?.[1];
    if (fn && !fn.startsWith('class_')) return json(null);
    if (fn) {
      const body = init?.body ?? (typeof input === 'object' ? await input.clone().text() : '') ?? '{}';
      calls.push([fn, JSON.parse(body || '{}')]);
      await new Promise((r) => setTimeout(r, 150)); // the way to a real server
      const r = await real(`${QA}/${fn}?uid=${uid}`, { method: 'POST', body: body || '{}' }); // no preflight: plain text
      return json(await r.json(), r.status);
    }
    return json([]);
  }) as typeof fetch;
}
export {};
