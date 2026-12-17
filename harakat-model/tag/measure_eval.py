# Scores measure.json against Marwan's marks, per mistake type: AUC, catch at 2% / 5% false alarms on words of
# clips he called right, and each measure alone + the best combination. python tag/measure_eval.py measure.json
import sys, json, re
import numpy as np
it = json.load(open(sys.argv[1], encoding='utf-8'))
ld = lambda a, b: np.log(a / b) if a and b and a > 0 and b > 0 else None
bare = lambda s: re.sub('[\u064b-\u0652\u0670\u0653\u0654\u0655\u06e1\u06df]', '', s or '').replace('ٱ', 'ا').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا')
def lev(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1]
def feats(w):
    f = {}
    def put(k, v):
        if v is not None and np.isfinite(v): f[k] = max(f.get(k, -1e9), v)
    pc = (w['pace'] or 0) and w['rpace']
    for u in w['u']:
        r = ld(u['len'] / w['pace'] if u['len'] and w['pace'] else None, u['rlen'] / w['rpace'] if u['rlen'] and w['rpace'] else None)
        if 'madd' in u['k'] and r is not None: put('madd_short', -r); put('madd_long', r)
        if 'shadda' in u['k'] and r is not None: put('shadda_short', -r)
        if 'ghunnah' in u['k']:
            if r is not None: put('ghunnah_short', -r)
            if u['nas'] is not None and u['rnas'] is not None: put('ghunnah_nasal', u['rnas'] - u['nas'])
        if 'qalqalah' in u['k'] and u['burst'] is not None and u['rburst'] is not None: put('qalqalah_weak', u['rburst'] - u['burst'])
        if u['vow'] and u['Fz'] and u['rFz']: put('vowel_formant', float(np.hypot(u['Fz'][0] - u['rFz'][0], u['Fz'][1] - u['rFz'][1])))
    if w['m'] is not None: put('model_harakat', w['m'])
    if w['lm'] is not None: put('model_letter', w['lm'])
    if w['gr'] is not None: put('transcript_word', lev(bare(w['gr']), bare(w['w'])) / max(1, len(bare(w['w']))))
    return f
TYPES = {'madd- (too short)': ['madd-'], 'madd+ (too long)': ['madd+'], 'shadda-': ['shadda-'], 'ghunnah-': ['ghunnah-', 'ikhfa-', 'idgham-', 'iqlab-'],
         'qalqalah-': ['qalqalah-'], 'harakat / sukun / tanween': ['haraka', 'haraka-', 'sukun-', 'sukun', 'tanween', 'tanween+', 'tanween-'],
         'letters': ['letter', 'letter-', 'letter+'], 'words (skip/extra/replaced)': ['skip', 'extra', 'word', 'replaced']}
MEAS = {'madd- (too short)': ['madd_short'], 'madd+ (too long)': ['madd_long'], 'shadda-': ['shadda_short'], 'ghunnah-': ['ghunnah_short', 'ghunnah_nasal'],
        'qalqalah-': ['qalqalah_weak'], 'harakat / sukun / tanween': ['vowel_formant'], 'letters': [], 'words (skip/extra/replaced)': []}
MODEL = ['model_harakat', 'model_letter', 'transcript_word']
F = [feats(w) for w in it]
def auc(p, n):
    if not p or not n: return None
    p, n = np.array(p), np.array(n); return float(((p[:, None] > n[None]).mean() + 0.5 * (p[:, None] == n[None]).mean()))
def catch(p, n, fa):
    if not p or not n: return None
    t = np.quantile(n, 1 - fa); return float((np.array(p) > t).mean())
def z(k, ref):
    v = np.array([f[k] for f in ref if k in f]); return (v.mean(), v.std() + 1e-9) if len(v) else (0, 1)
print('words', len(it), 'clean-clip words', sum(w['v'] == 'ok' for w in it))
for T, ks in TYPES.items():
    pos = [j for j, w in enumerate(it) if any(k in ks for k in w['kind'])]
    neg = [j for j, w in enumerate(it) if w['v'] == 'ok']
    print(f'\n== {T}: {len(pos)} marked words')
    if not pos: continue
    cand = MEAS[T] + MODEL; best = None
    for k in cand:
        p = [F[j][k] for j in pos if k in F[j]]; n = [F[j][k] for j in neg if k in F[j]]
        a = auc(p, n)
        if a is None: continue
        print(f'  {k:16s} measured on {len(p):3d}/{len(pos)} marked, {len(n):4d} clean  AUC {a:.2f}  catch@2%FA {catch(p, n, .02):.0%}  @5%FA {catch(p, n, .05):.0%}')
    # combination: mean z of the available measures (z from clean words)
    zs = {k: z(k, [F[j] for j in neg]) for k in cand}
    comb = lambda j: np.mean([(F[j][k] - zs[k][0]) / zs[k][1] for k in cand if k in F[j]]) if any(k in F[j] for k in cand) else None
    p = [c for c in (comb(j) for j in pos) if c is not None]; n = [c for c in (comb(j) for j in neg) if c is not None]
    if p and n: print(f'  {"ALL combined":16s} measured on {len(p):3d}/{len(pos)} marked, {len(n):4d} clean  AUC {auc(p, n):.2f}  catch@2%FA {catch(p, n, .02):.0%}  @5%FA {catch(p, n, .05):.0%}')
