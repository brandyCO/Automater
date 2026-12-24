# 24 Dec (Marwan: "The goal is word and letter missing/wrong catching"): how the LIVE verdict (ayah-studio server,
# Muaalem int8 + ours, as on Cloud Run) marks a word left out or swapped, and whether it also marks the words beside it.
# Clips: ordinary people's correct recitations (Tarteel tlog, CC BY 4.0, (c) Tarteel) whose text our checks agree on.
# Edits are made in memory only (nothing written, nothing uploaded; only counts are printed and committed):
#   word left out (cut at the midpoints between it and its neighbours), word swapped for another word of the same clip.
# python run_lw.py SERVER_DIR OUT.json [N]
import sys, os, json, re, time, random, io, subprocess, urllib.request
import numpy as np
srv, outf = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]); N = int(sys.argv[3]) if len(sys.argv) > 3 else 200
sys.path.insert(0, srv); os.chdir(srv)
import server as S
RAW = 'https://raw.githubusercontent.com/brandyCO/Automater/'
def get(u):
    for _ in range(3):
        try: return urllib.request.urlopen(u, timeout=60).read()
        except Exception: time.sleep(2)
    return None
Q = json.loads(get('https://raw.githubusercontent.com/brandyCO/ayah-studio/main/public/data/quran-uthmani.json'))['surahs']
def words_of(s, a):
    w = Q[s - 1][a - 1].split(' ')
    return w[:-1] if re.fullmatch(r'[\u0660-\u0669]+', w[-1]) else w
def dec(b):
    p = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', 'pipe:0', '-ac', '1', '-ar', '16000', '-f', 's16le', 'pipe:1'], input=b, capture_output=True)
    return np.frombuffer(p.stdout, dtype='<i2').astype(np.float32) / 32768.0
def zc(w, i, lim=80):
    lo, hi = max(1, i - lim), min(len(w) - 1, i + lim); seg = w[lo:hi]; z = np.where((seg[:-1] <= 0) & (seg[1:] > 0))[0]
    return lo + int(z[np.abs(z + lo - i).argmin()]) if len(z) else i
def splice(w, a, b, piece=None, xf=160):
    a, b = zc(w, a), zc(w, b)
    if a < xf or b + xf > len(w) or b - a < xf: return None
    t = np.linspace(0, 1, xf, dtype=np.float32)
    if piece is None: return np.concatenate([w[:a], w[a:a + xf] * (1 - t) + w[b:b + xf] * t, w[b + xf:]])
    if len(piece) < 2 * xf: return None
    m = piece.copy(); m[:xf] = w[a:a + xf] * (1 - t) + piece[:xf] * t; m[-xf:] = piece[-xf:] * (1 - t) + w[b - xf:b] * t
    return np.concatenate([w[:a], m, w[b:]])
def check(w, words, s, a):
    pcm = S.louder((np.clip(w, -1, 1) * 32767).astype('<i2')).tobytes()
    return S.ayah_check(pcm, {'words': words, 's': s, 'a': a, 'from': 0, 'of': len(words), 'cut': False, 'final': True, 'level': 'standard'})
WORD = ('skip', 'wrong', 'extra')
marks = lambda r: {(m['i'], m['type']) for m in r.get('mistakes') or []}
filt = json.loads(get(RAW + 'harakat-results/filt25.json'))
rows = [r for r in filt if r.get('ok') and 2.0 <= r.get('sec', 0) <= 20]; random.Random(5).shuffle(rows)
rng = np.random.default_rng(5); res = {k: {'n': 0, 'right': 0, 'any_word': 0, 'nb': 0, 'far': 0, 'nb_word': 0} for k in ('drop', 'swap')}
clean = {'clips': 0, 'words': 0, 'marked': 0, 'word_marked': 0}; items = []; t0 = time.time()
for r in rows:
    if clean['clips'] >= N: break
    try:
        words = words_of(r['s'], r['a']); nw = len(words)
        if nw < 4: continue
        b = get(RAW + f"tagger-audio/clips/{r['i']}.mp3")
        if not b: continue
        w = dec(b); c0 = check(w, words, r['s'], r['a']); at = c0.get('at') or {}; m0 = marks(c0)
        clean['clips'] += 1; clean['words'] += nw; clean['marked'] += len({i for i, _ in m0}); clean['word_marked'] += len({i for i, t in m0 if t in WORD})
        mid = [i for i in range(1, nw - 1) if all(str(j) in at for j in (i - 1, i, i + 1))]
        if not mid: continue
        i = mid[int(rng.integers(len(mid)))]; A = lambda j: at[str(j)]
        s0 = int((A(i - 1)[1] + A(i)[0]) / 2 * 16000); s1 = int((A(i)[1] + A(i + 1)[0]) / 2 * 16000)
        others = [j for j in mid if abs(j - i) > 1 and words[j] != words[i]]
        for kind in ('drop', 'swap'):
            if kind == 'drop': y = splice(w, s0, s1)
            else:
                if not others: continue
                j = others[int(rng.integers(len(others)))]
                p0 = int((A(j - 1)[1] + A(j)[0]) / 2 * 16000); p1 = int((A(j)[1] + A(j + 1)[0]) / 2 * 16000); y = splice(w, s0, s1, w[p0:p1].copy())
            if y is None: continue
            c1 = check(y, words, r['s'], r['a']); m1 = marks(c1) - m0; at_i = {t for k, t in m1 if k == i}
            new = {k for k, _ in m1 if k != i}; nb = {k for k in new if abs(k - i) == 1}; R = res[kind]
            R['n'] += 1; R['right'] += bool(at_i & {'skip', 'wrong'}); R['any_word'] += bool(at_i); R['nb'] += bool(nb); R['far'] += bool(new - nb)
            R['nb_word'] += bool({k for k, t in m1 if abs(k - i) == 1 and t in WORD})
            items.append({'i': r['i'], 'kind': kind, 'w': i, 'at_w': sorted(at_i), 'other': sorted([[k, t] for k, t in m1 if k != i]), 'gaps': c1.get('gaps')})
    except Exception as e: print('skip', r.get('i'), repr(e)[:150], flush=True)
    if clean['clips'] % 20 == 0: print(clean['clips'], json.dumps(res), round(time.time() - t0), flush=True)
pct = lambda a, b: round(100 * a / b, 1) if b else None
summary = {'clean': dict(clean, marked_pct=pct(clean['marked'], clean['words']), word_marked_pct=pct(clean['word_marked'], clean['words'])),
           **{k: dict(v, right_pct=pct(v['right'], v['n']), neighbour_pct=pct(v['nb'], v['n']), far_pct=pct(v['far'], v['n'])) for k, v in res.items()}}
json.dump({'summary': summary, 'items': items}, open(outf, 'w'), ensure_ascii=False)
print('SUMMARY', json.dumps(summary), flush=True)
