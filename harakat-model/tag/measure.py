# Measuring layer (17 Dec, Marwan: "test the batch"): judges each word of a tagged clip with no human ear, by
# (a) the model's constrained check (harakat margin m, letter margin lm, free transcript gr = word mismatch) and
# (b) acoustic measures against Husary reciting the same ayah: letter-by-letter alignment (CTC) of both, then
#     madd / shadda / ghunnah length relative to each speaker's own pace, nasal energy, qalqalah burst and short-vowel
#     formants (F1/F2, Lobanov-normalised per speaker). Output: per word features + Marwan's marks -> measure.json.
# Run from harakat-model/: python tag/measure.py model.onnx tagdir refs.json out.json
import sys, json, subprocess, base64, tempfile, os
import numpy as np
sys.path.insert(0, '.')
from acc import word_margin, H, V, groups
sys.path.insert(0, 'tag')
from score import letter_margin, lined, wav

FR = 0.02  # model frame, s
FATHA, KASRA, DAMMA, SUKUN, SHADDA = '\u064e', '\u0650', '\u064f', '\u0652', '\u0651'
TANW = '\u064b\u064c\u064d'; MADDA, DAGGER = '\u0653', '\u0670'
IKHFA = set('تثجدذزسشصضطظفقك'); GHUNNA_IDGHAM = set('ينمو'); QALQ = set('قطبجد')

def units(lp, words):
    """per letter group: (wi, gi, letter, marks, onset frame) from a constrained alignment of every character"""
    toks, own = [], []
    for wi, w in enumerate(words):
        g = groups(w); ci = 0
        for gi, (l, m) in enumerate(g):
            for c in l + m:
                toks.append(V[c]); own.append((wi, gi, c == l)); ci += 1
        if wi < len(words) - 1: toks.append(H.SEP); own.append(None)
    ext, path = H.align(lp, toks)
    if path is None: return [], None
    first = {}
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1: first.setdefault((st - 1) // 2, t)
    out = []
    for j, o in enumerate(own):
        if o and o[2] and j in first:
            wi, gi, _ = o; l, m = groups(words[wi])[gi]
            vt = next((first.get(k) for k in range(j + 1, min(j + 4, len(own))) if own[k] and own[k][:2] == (wi, gi) and not own[k][2]), None)
            out.append({'wi': wi, 'gi': gi, 'l': l, 'm': m, 't': first[j], 'v': vt})
    for a, b in zip(out, out[1:]): a['d'] = b['t'] - a['t']
    return out, len(path)

def acoustics(x, us):
    """rms per frame, nasal band ratio and formants per unit"""
    n = len(x) // 320
    fr = x[:n * 320].reshape(n, 320)
    rms = np.sqrt((fr ** 2).mean(1) + 1e-10)
    spec = np.abs(np.fft.rfft(fr * np.hanning(320), axis=1)) + 1e-9
    f = np.fft.rfftfreq(320, 1 / 16000)
    nas = np.log(spec[:, (f > 150) & (f < 450)].mean(1) / spec[:, (f > 1000) & (f < 3000)].mean(1))
    return rms, nas

def formants(x, a, b):
    import librosa
    seg = x[a * 320: max(b, a + 2) * 320]
    if len(seg) < 400: return None
    out = []
    for s in range(0, len(seg) - 400, 160):
        w = seg[s:s + 400] * np.hamming(400); w = np.append(w[0], w[1:] - 0.97 * w[:-1])
        if np.abs(w).max() < 1e-4: continue
        try: A = librosa.lpc(w.astype(np.float64), order=12)
        except Exception: continue
        r = [z for z in np.roots(A) if np.imag(z) > 0]
        bw = [-np.log(abs(z)) * 16000 / np.pi for z in r]
        fq = [q for q, bb in sorted(zip(np.angle(r) * 16000 / (2 * np.pi), bw)) if q > 200 and bb < 500]
        if len(fq) >= 2: out.append(fq[:2])
    return np.median(out, 0) if out else None

def kinds(words, us):
    """which rule each unit carries"""
    for k, u in enumerate(us):
        l, m, w = u['l'], u['m'], words[u['wi']]; prev = us[k - 1] if k else None; nxt = us[k + 1] if k + 1 < len(us) else None
        r = []
        if (l in 'اى' and prev and FATHA in prev['m'] and prev['wi'] == u['wi']) or (l == 'و' and prev and DAMMA in prev['m'] and prev['wi'] == u['wi'] and not m) \
           or (l == 'ي' and prev and KASRA in prev['m'] and prev['wi'] == u['wi'] and not m) or MADDA in m or DAGGER in m:
            if not (u['gi'] == len(groups(w)) - 1 and u['wi'] == len(words) - 1): r.append('madd')
        if SHADDA in m: r.append('shadda')
        if (l in 'نم' and SHADDA in m) or (l == 'ن' and (SUKUN in m or not m) and nxt and nxt['l'] in IKHFA | GHUNNA_IDGHAM) \
           or (any(c in m for c in TANW) and nxt and nxt['l'] in IKHFA | GHUNNA_IDGHAM): r.append('ghunnah')
        if l in QALQ and (SUKUN in m or (u['gi'] == len(groups(w)) - 1 and u['wi'] == len(words) - 1)): r.append('qalqalah')
        v = [c for c in m if c in (FATHA, KASRA, DAMMA)]
        if len(v) == 1 and SHADDA not in m: u['vow'] = v[0]
        u['k'] = r

def measure(x, lp, words):
    us, n = units(lp, words)
    if not us: return None
    kinds(words, us)
    rms, nas = acoustics(x, us)
    plain = [u['d'] for u in us if 'd' in u and not u['k'] and u.get('vow')]
    pace = float(np.median(plain)) if plain else None
    for k, u in enumerate(us):
        a = u['t']; b = a + u.get('d', 0)
        if 'madd' in u['k'] and k: u['len'] = (us[k - 1].get('d', 0) + u.get('d', 0))
        elif u['k']: u['len'] = u.get('d')
        if b > a + 1:
            u['nas'] = float(nas[a:b].mean())
            seg = rms[a:b]; u['burst'] = float(np.log(seg.max() / (seg[: max(1, len(seg) // 2)].min() + 1e-6)))
        if u.get('vow') and u['v'] is not None and 'd' in u:
            fm = formants(x, u['v'], a + u['d']); u['F'] = None if fm is None else [float(fm[0]), float(fm[1])]
    F = np.array([u['F'] for u in us if u.get('F')])
    if len(F) >= 6:
        mu, sd = F.mean(0), F.std(0) + 1e-6
        for u in us:
            if u.get('F'): u['Fz'] = list(((np.array(u['F']) - mu) / sd).round(3))
    return {'pace': pace, 'u': us}

model, tagdir, refsf, out = sys.argv[1:5]
M = H.Model(model, threads=4)
rows = {r['i']: r for r in json.load(open(tagdir + '/list.json', encoding='utf-8'))}
labels = json.load(open('tag/labels.json', encoding='utf-8'))
refs = json.load(open(refsf, encoding='utf-8'))
refm = {}
def ref_of(r):
    k = f"{r['s']}:{r['a']}"
    if k not in refm:
        if k not in refs: refm[k] = None
        else:
            f = tempfile.mktemp(suffix='.mp3'); open(f, 'wb').write(base64.b64decode(refs[k])); x = wav(f); os.remove(f)
            refm[k] = measure(x, M.logp(x), r['words'])
    return refm[k]
items = []
LIM = int(os.environ.get('LIMIT', '0')) or None
for n, (i, L) in enumerate(list(labels.items())[:LIM]):
    r = rows[int(i)]; words = r['words']
    if L['v'] == 'bad' and not L['marks']: continue
    x = wav(f'{tagdir}/clips/{i}.mp3'); lp = M.logp(x)
    sp, wq, cq = lined(lp, words)
    me = measure(x, lp, words); rf = ref_of(r)
    marked = {}
    for w, t, *_ in L['marks']: marked.setdefault(w, []).extend(t)
    for wi in range(len(words)):
        if wi in L['gone']: continue
        m, _ = word_margin(lp, sp, words, wi)
        gr = H.greedy(lp[max(0, sp[wi][0] - 4): sp[wi][1] + 5]) if wi in sp else None
        it = {'i': int(i), 'wi': wi, 'v': L['v'], 'kind': sorted(set(marked.get(wi, []))), 'm': m, 'lm': letter_margin(lp, sp, words, wi)[0],
              'gr': gr, 'w': words[wi], 'wq': wq.get(wi), 'cq': cq, 'pace': me and me['pace'], 'rpace': rf and rf['pace'], 'u': []}
        ru = {(u['wi'], u['gi']): u for u in (rf['u'] if rf else [])}
        for u in (me['u'] if me else []):
            if u['wi'] != wi: continue
            q = ru.get((u['wi'], u['gi']), {})
            it['u'].append({'gi': u['gi'], 'l': u['l'], 'm': u['m'], 'k': u['k'], 'len': u.get('len'), 'rlen': q.get('len'), 'nas': u.get('nas'), 'rnas': q.get('nas'),
                            'burst': u.get('burst'), 'rburst': q.get('burst'), 'vow': u.get('vow'), 'Fz': u.get('Fz'), 'rFz': q.get('Fz')})
        items.append(it)
    if n % 20 == 0: print(n, len(items), flush=True)
json.dump(items, open(out, 'w'), ensure_ascii=False)
print('items', len(items))
