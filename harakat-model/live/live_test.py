# 17 Dec (Marwan: int8 Muaalem main + ours as voter, live marks): tests the new server check on free GitHub runners,
# never on Cloud Run.  python live/live_test.py SERVER_DIR QURAN_JSON part nparts rows.json out.json
#  A (part 0): clean Al-Fatiha by 3 reciters, whole ayah and rolling 4 s pieces -> no mistakes expected; timings
#  B (part 0): one word cut out of the audio (لله in 1:2 and others) -> a 'skip' on that word only
#  C (all parts): Marwan's tagged clips, whole clip as the final part -> catch per kind and clean-word false alarms
import sys, json, subprocess, time, urllib.request, traceback, os
from concurrent.futures import ThreadPoolExecutor
import numpy as np
srv, qj, part, nparts, rowsf, outf = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5], sys.argv[6]
sys.path.insert(0, srv)
from harakat import Model, check
import mu as MU
from verdict import mistakes
model = Model(os.path.join(srv, 'model.onnx'), threads=2)
MU.MU_PATH = os.environ.get('MU_PATH', '/tmp/mu'); MU.load()
Q = json.load(open(qj))['surahs']
pool = ThreadPoolExecutor(2)
def words_of(s, a): return [w for w in Q[s - 1][a - 1].split(' ') if w]
def wav_url(u):
    for t in range(5):
        try: b = urllib.request.urlopen(u, timeout=60).read(); break
        except Exception: time.sleep(3 + 5 * t)
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', '-', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], input=b, capture_output=True).stdout
    return raw
def one(pcm, s, a, frm, n, cut, final):
    words = words_of(s, a); of = len(words); w = words[frm:frm + n]
    muw = MU.ayah_words(s, a); mw = muw[frm:frm + n] if len(muw) == of else None
    t = time.time()
    f1 = pool.submit(check, model, pcm, w, 'standard')
    f2 = pool.submit(MU.run, np.frombuffer(pcm, dtype='<i2').astype(np.float32) / 32768.0, s, mw) if mw else None
    ours = f1.result(); errs = f2.result() if f2 else None
    r = mistakes(ours, errs, w, cut, final, frm + n >= of)
    r['ms'] = round((time.time() - t) * 1000); r['sec'] = round(len(pcm) / 32000, 2); r['at'] = {str(int(k) + frm): v for k, v in ours.get('at', {}).items()}; r['mu'] = errs; r['ours'] = ours
    return r
ONLY = os.environ.get('ONLY', '')
out = {'A': [], 'B': [], 'C': []}
if part == 0:
    for rec in ([] if ONLY == 'B' else ['Husary_128kbps', 'Alafasy_128kbps', 'Minshawy_Murattal_128kbps']):
        for a in range(1, 8):
            try:
                pcm = wav_url(f'https://everyayah.com/data/{rec}/001{a:03d}.mp3'); n = len(words_of(1, a))
                whole = one(pcm, 1, a, 0, n, False, True)
                roll, T = [], len(pcm) / 32000
                for end in list(np.arange(4, T, 4)) + [T]:
                    st = max(0.0, end - 6)
                    p = pcm[int(st * 16000) * 2:int(end * 16000) * 2]
                    at = whole.get('at', {})  # like the app: words from the one before the first word inside the window
                    frm = 0 if st <= 0 else max(0, min([int(k) for k, v in at.items() if v[0] >= st] or [n - 1]) - 1)
                    r = one(p, 1, a, frm, n - frm, st > 0, end >= T)
                    roll.append({'frm': frm if st > 0 else 0, 'st': round(st, 1), 'end': round(float(end), 1), 'm': r['mistakes'], 'chk': r['checked'], 'ms': r['ms']})
                out['A'].append({'rec': rec, 'a': a, 'm': whole['mistakes'], 'chk': whole['checked'], 'ms': whole['ms'], 'sec': whole['sec'], 'roll': roll})
                print('A', rec, a, whole['mistakes'], whole['ms'], flush=True)
            except Exception: traceback.print_exc()
    for rec, s, a, k in [('Husary_128kbps', 1, 2, 1), ('Alafasy_128kbps', 1, 2, 1), ('Husary_128kbps', 1, 7, 3), ('Alafasy_128kbps', 112, 2, 1),
                         ('Husary_128kbps', 2, 2, 2), ('Alafasy_128kbps', 67, 1, 2), ('Minshawy_Murattal_128kbps', 1, 5, 2), ('Husary_128kbps', 103, 3, 3)]:
        try:
            pcm = wav_url(f'https://everyayah.com/data/{rec}/{s:03d}{a:03d}.mp3'); n = len(words_of(s, a))
            at = one(pcm, s, a, 0, n, False, True)['at']
            st, en = at[str(k)]; nx = at.get(str(k + 1), [en, en])[0]
            cutpcm = pcm[:int(st * 16000) * 2] + pcm[int(nx * 16000) * 2:]
            r = one(cutpcm, s, a, 0, n, False, True)
            out['B'].append({'rec': rec, 's': s, 'a': a, 'k': k, 'word': words_of(s, a)[k], 'm': r['mistakes'], 'ms': r['ms'],
                             'ours': {x: r['ours'].get(x) for x in ('said', 'wrong', 'unclear', 'skipped', 'heard')}, 'mu': r['mu']})
            print('B', s, a, k, r['mistakes'], flush=True)
        except Exception: traceback.print_exc()
rows = [] if ONLY in ('B', 'AB') else json.load(open(rowsf)); seen = set(); rows = [r for r in rows if not (r['i'] in seen or seen.add(r['i']))][part::nparts]
for r in rows:
    try:
        pcm = wav_url(r['url']); n = len(words_of(r['s'], r['a']))
        x = one(pcm, r['s'], r['a'], 0, n, True, True)
        out['C'].append({'i': r['i'], 's': r['s'], 'a': r['a'], 'v': r['v'], 'marks': r['marks'], 'gone': r.get('gone', []), 'm': x['mistakes'], 'chk': x['checked'], 'ms': x['ms'], 'sec': x['sec']})
    except Exception: traceback.print_exc()
json.dump(out, open(outf, 'w'), ensure_ascii=False)
