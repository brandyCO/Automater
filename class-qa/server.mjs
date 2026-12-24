// The class server for the emulator check: the app's own migrations on a throwaway Postgres (db.sh makes the template
// `base`), each call run as the signed-in person through the same security rules. Port 8787, reached over adb reverse.
import { execFileSync } from 'node:child_process';
import http from 'node:http';
export const T = 'a1a1a1a1-0000-0000-0000-000000000001', S = 'c3c3c3c3-0000-0000-0000-000000000003';
const H = process.env.PGHOST_DIR || '/tmp', P = process.env.PGPORT_QA || '5499', DB = 'classqa';
export const psql = (sql, db = DB) => execFileSync('psql', ['-h', H, '-p', P, '-U', 'postgres', '-d', db, '-qAt', '-v', 'ON_ERROR_STOP=1'], { input: sql, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
export function fresh() {
  psql(`drop database if exists ${DB} with (force);`, 'postgres'); psql(`create database ${DB} template base;`, 'postgres');
  psql(`insert into auth.users (id,email) values ('${T}','t@example.com'),('${S}','s@example.com'); insert into public.rank_players (user_id,name,streak) values ('${T}','Bilal',12),('${S}','Sara',3);`);
}
const types = {}, lit = (v) => '$q$' + v + '$q$';
export function rpc(uid, fn, args = {}) {
  types[fn] ??= Object.fromEntries(psql(`select unnest(proargnames[1:pronargs]) || '|' || format_type(unnest(proargtypes), null) from pg_proc where proname='${fn}' and pronamespace='public'::regnamespace;`).trim().split('\n').filter(Boolean).map((l) => l.split('|')));
  const as = Object.entries(args).map(([k, v]) => `${k} => ${v === null ? 'null' : types[fn][k] === 'text[]' ? lit(`{${v.map((x) => JSON.stringify(x)).join()}}`) : typeof v === 'object' ? lit(JSON.stringify(v)) : lit(String(v))}::${types[fn][k]}`).join(', ');
  // a phone with the app closed asks with its key alone: nobody signed in
  const who = fn === 'class_notice' ? { role: 'anon' } : { sub: uid, role: 'authenticated', is_anonymous: false };
  const out = psql(`begin; select set_config('request.jwt.claims', '${JSON.stringify(who)}', true) is null; set local role ${who.role}; select 'OUT' || coalesce(to_jsonb(public.${fn}(${as}))::text, 'null'); commit;`);
  const m = out.split('\n').find((l) => l.startsWith('OUT')); return m ? JSON.parse(m.slice(3)) : null;
}
const AY = [7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6];
/** A class two months in: ten students the teacher keeps, each somewhere else. Resolves to the class. */
export function seed(ar) {
  fresh(); const D = 864e5, now = Date.now(); let n = 0; const id = (x) => (x + (++n).toString(36)).padEnd(12, '0');
  const c = rpc(T, 'class_create', { p_name: ar ? 'حلقة السبت' : 'Saturday halaqah', p_by: ar ? 'الأستاذ بلال' : 'Ustadh Bilal', p_adult: true }).teach[0];
  const N = ar ? ['يوسف', 'مريم', 'عمر', 'ليلى', 'آدم', 'هدى', 'خالد', 'سلمى', 'زيد', 'نور'] : ['Yusuf', 'Maryam', 'Omar', 'Layla', 'Adam', 'Huda', 'Khalid', 'Salma', 'Zayd', 'Noor'];
  const w = N.map((_, i) => `kstudent${String(i).padStart(3, '0')}`), ops = [];
  // the characters the teacher picked for them (the last one has none: a letter)
  const LOOKS = '01210016230004 0134104236000f 0026000423000m 01340047370005 0721201402000q 0210004737000n 04060213251004 0234004332000o 0122100724000j'.split(' ');
  N.forEach((name, i) => ops.push({ t: 'kept', who: w[i], name, look: LOOKS[i] ?? null, at: now - 50 * D }));
  const heard = (i, days, s, a, b, good, o = {}) => ops.push({ t: 'heard', id: id('h'), who: w[i], kind: o.kind || 'new', s, a, b, good, line: o.line ?? null, rec: null, por: null, at: now - days * D });
  const por = (i, s, a, b, due, kind = 'new') => ops.push({ t: 'portion', id: id('p'), who: w[i], kind, s, a, b, due: due === null ? null : new Date(now + due * D).toISOString().slice(0, 10), at: now });
  for (const i of [0, 1, 2, 3, 4, 5, 6, 7]) for (let s = 114; s > 100 - i * 2; s--) heard(i, 40 - (114 - s), s, 1, AY[s - 1], true);
  heard(0, 12, 67, 1, 5, true); heard(0, 5, 67, 6, 10, false, { line: 1 }); por(0, 67, 6, 10, -2);
  heard(1, 5, 78, 1, 20, true); por(1, 78, 21, 40, 2);
  heard(2, 20, 90, 1, 20, true); por(2, 90, 1, 20, null, 'review');
  heard(3, 5, 68, 1, 12, true, { line: 0 }); por(3, 68, 13, 24, 0);
  heard(4, 5, 67, 1, 30, true, { line: 2 }); heard(5, 5, 69, 1, 20, false, { line: 3 }); por(5, 69, 1, 20, 2);
  heard(6, 5, 79, 1, 46, true); por(6, 80, 1, 16, 2);
  const r = rpc(T, 'class_apply', { p_class: c.id, p_ops: ops }); if (r.refused.length) throw new Error(`refused ${JSON.stringify(r.refused)}`);
  return { id: c.id, names: N, who: w };
}
/** The phone's side: POST /{function}?uid=… with the call's arguments. Calls are kept in `got`. */
export const got = [];
/** The recordings' files, by path. The bucket's own rules (upload own, read, delete own) are asked of the database. */
export const files = new Map();
const asUser = (uid, sql) => psql(`begin; select set_config('request.jwt.claims', '${JSON.stringify({ sub: uid, role: 'authenticated', is_anonymous: false })}', true) is null; set local role authenticated; ${sql}; commit;`).includes('YES');
const B = 'class-recordings', safe = (p) => { if (!/^[\w./-]+$/.test(p)) throw new Error('bad path'); return p; };
function storage(u, m, uid, body, s) {
  const say = (code, o) => { s.writeHead(code, { 'access-control-allow-origin': '*', 'content-type': 'application/json' }); s.end(JSON.stringify(o)); }, at = decodeURIComponent(u.pathname).replace('/storage/v1/object', '');
  try {
    if (at.startsWith('/list/')) { const { prefix } = JSON.parse(body); return say(200, [...new Set([...files.keys()].filter((k) => k.startsWith(`${prefix}/`)).map((k) => k.slice(prefix.length + 1).split('/')[0]))].map((name) => ({ name }))); }
    if (m === 'DELETE') return say(200, JSON.parse(body).prefixes.filter((p) => asUser(uid, `delete from storage.objects where bucket_id = '${B}' and name = '${safe(p)}' returning 'YES'`) && files.delete(p)).map((name) => ({ name })));
    const p = safe(at.replace('/sign', '').replace(`/${B}/`, ''));
    if (m === 'GET') { const f = files.get(p); if (!f) return say(404, { message: 'not found' }); s.writeHead(200, { 'access-control-allow-origin': '*', 'content-type': /ogg$/.test(p) ? 'audio/ogg' : 'audio/webm' }); return s.end(f); }
    if (at.startsWith('/sign/')) return asUser(uid, `select 'YES' from storage.objects where bucket_id = '${B}' and name = '${p}'`) ? say(200, { signedURL: `/object/sign/${B}/${p}?token=x` }) : say(400, { message: 'Object not found' });
    const from = body.indexOf('\r\n\r\n', body.lastIndexOf('filename=')) + 4, f = body.subarray(from, body.lastIndexOf('\r\n--'));
    asUser(uid, `insert into storage.objects (bucket_id, name, metadata) values ('${B}', '${p}', '{"size": ${f.length}}')`); files.set(p, f); say(200, { Key: p });
  } catch (e) { say(400, { message: (/ERROR:\s+(.*)/.exec(String(e.stderr || e)) || [])[1] || String(e).slice(0, 300) }); }
}
export const listen = () => http.createServer((q, s) => {
  const u = new URL(q.url, 'http://x'), fn = u.pathname.slice(1), parts = [];
  q.on('data', (d) => parts.push(d)); q.on('end', () => {
    const b = Buffer.concat(parts), uid = u.searchParams.get('uid') === T ? T : S;
    if (u.pathname.startsWith('/storage/')) return storage(u, u.searchParams.get('m') ?? q.method, uid, b, s);
    let code = 200, out;
    try { const a = JSON.parse(b || '{}'); got.push([fn, a, u.searchParams.get('uid')]); if (!/^class_[a-z_]+$/.test(fn)) throw new Error('no such call'); out = rpc(uid, fn, a); }
    catch (e) { const t = String(e.stderr || e); code = 400; out = { message: (/ERROR:\s+(.*)/.exec(t) || [])[1] || t.slice(0, 300), code: 'P0001' }; }
    s.writeHead(code, { 'access-control-allow-origin': '*', 'content-type': 'application/json' }); s.end(JSON.stringify(out ?? null));
  });
}).listen(8787, '127.0.0.1');
