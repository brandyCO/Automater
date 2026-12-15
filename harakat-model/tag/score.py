# Scores Marwan's tagged clips (tagging page labels, 15 Dec) with one model: per word the margin, the word's and the
# clip's alignment quality, and his label. Run from harakat-model/: python tag/score.py model.onnx tagdir out.json
import sys, json, subprocess
import numpy as np
sys.path.insert(0, '.')
from acc import word_margin, H, V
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
    inside = sc[~np.isnan(sc)]
    return sp, wq, float(inside.mean()) if len(inside) else None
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
    for w, t in L['marks']: marked.setdefault(w, []).extend(t)
    for wi in range(len(words)):
        if wi in L['gone']: continue
        m, alt = word_margin(lp, sp, words, wi)
        items.append({'i': int(i), 'k': f"{r['s']}:{r['a']}", 'wi': wi, 'last': wi == len(words) - 1, 'hint': bool(r['sus']),
                      'kind': ','.join(sorted(set(marked[wi]))) if wi in marked else 'ok', 'm': m, 'wq': wq.get(wi), 'cq': cq})
json.dump(items, open(out, 'w'), ensure_ascii=False)
print('items', len(items))
