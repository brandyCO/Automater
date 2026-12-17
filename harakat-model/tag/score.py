# Scores Marwan's tagged clips (tagging page labels, 15 Dec) with one model: per word the margin, the word's and the
# clip's alignment quality, and his label. Run from harakat-model/: python tag/score.py model.onnx tagdir out.json
import sys, json, subprocess
import numpy as np
sys.path.insert(0, '.')
from acc import word_margin, H, V, groups, build, ll, tok
from crowd_util import skel
def wav(f):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)
def lined(lp, words):
    toks, owner = [], []
    for wi, w in enumerate(words):
        for c in w: toks.append(V[c]); owner.append(wi)
        if wi < len(words) - 1: toks.append(H.SEP); owner.append(-1)
    ext, path = H.align(lp, toks)
    if path is None: return {}, {}, None
    sc = np.array([lp[t, ext[s]] if s >= 0 else np.nan for t, s in enumerate(path)])
    sp, wq = {}, {}
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1:
            wi = owner[(st - 1) // 2]
            if wi >= 0: sp[wi] = (sp.get(wi, (t, t))[0], t)
    for wi, (a, b) in sp.items(): wq[wi] = float(np.nanmean(sc[a:b + 1]))
    FIRST.clear(); FIRST['owner'] = owner; FIRST['n'] = len(path)
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1: FIRST.setdefault((st - 1) // 2, t)
    inside = sc[~np.isnan(sc)]
    return sp, wq, float(inside.mean()) if len(inside) else None

CONF = {'ص': 'س', 'س': 'صث', 'ض': 'دظ', 'د': 'ض', 'ط': 'ت', 'ت': 'ط', 'ظ': 'زذض', 'ذ': 'زظ', 'ز': 'ذظ', 'ث': 'س', 'ح': 'هخ',
        'ه': 'ح', 'خ': 'ح', 'ع': 'اأء', 'أ': 'ع', 'ء': 'ع', 'ق': 'ك', 'ك': 'ق', 'غ': 'خ'}
def letter_margin(lp, sp, words, wi):
    """best one-letter change (a letter left out, or said as a nearby letter) minus the expected word"""
    if wi not in sp: return None, None
    a, b = sp[wi]; seg = lp[max(0, a - 3): b + 4]; w = words[wi]
    g = groups(w); n = len(g); last = wi == len(words) - 1; vs = set()
    for i, (l, m) in enumerate(g):
        if last and i >= n - 2: continue
        if n > 1: vs.add(build(g[:i] + g[i + 1:]))
        for c in CONF.get(l, ''):
            if c in V: vs.add(build(g[:i] + [[c, m]] + g[i + 1:]))
    vs.discard(w)
    if not vs: return None, None
    e = ll(seg, tok(w))
    best, bv = max((ll(seg, tok(v)), v) for v in vs)
    return best - e, bv
FIRST = {}
def starts(wi):
    # frame where each letter of word wi starts, plus where the next token starts (word end)
    own = FIRST.get('owner', []); idx = [j for j, o in enumerate(own) if o == wi]
    if not idx: return None
    return [FIRST.get(j) for j in idx] + [FIRST.get(idx[-1] + 1, FIRST['n'])]
if __name__ == '__main__':
    model, tagdir, out = sys.argv[1:4]
    M = H.Model(model, threads=4)
    rows = {r['i']: r for r in json.load(open(tagdir + '/list.json', encoding='utf-8'))}
    labels = json.load(open('tag/labels.json', encoding='utf-8'))
    items = []
    for i, L in labels.items():
        r = rows[int(i)]; words = r['words']
        if L['v'] == 'bad' and not L['marks']: continue
        lp = M.logp(wav(f'{tagdir}/clips/{i}.mp3'))
        sp, wq, cq = lined(lp, words)
        marked = {}
        for w, t, *_ in L['marks']: marked.setdefault(w, []).extend(t)
        for wi in range(len(words)):
            if wi in L['gone']: continue
            m, alt = word_margin(lp, sp, words, wi)
            items.append({'i': int(i), 'k': f"{r['s']}:{r['a']}", 'wi': wi, 'last': wi == len(words) - 1, 'hint': bool(r['sus']),
                          'ml': [mk[2] for mk in L['marks'] if mk[0] == wi and len(mk) > 2], 'kind': ','.join(sorted(set(marked[wi]))) if wi in marked else 'ok', 'm': m, 'lm': letter_margin(lp, sp, words, wi)[0], 'gr': H.greedy(lp[max(0, sp[wi][0] - 4): sp[wi][1] + 5]) if wi in sp else None, 'st': starts(wi), 'wq': wq.get(wi), 'cq': cq})
    json.dump(items, open(out, 'w'), ensure_ascii=False)
    print('items', len(items))
