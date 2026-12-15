# Tagging set for Marwan (15 Dec): real Tarteel learner clips (tlog, CC BY 4.0, (c) Tarteel; shards never used in
# training or testing), each checked by BOTH models (base + run 2). Words either model doubts are marked as hints,
# clips where a model doubts something come first (they teach most), with every 4th clip one both call clean.
# Run from harakat-model/: python tag/prep.py base.onnx new.onnx tag_in/list.jsonl out
import sys, os, json, subprocess, difflib
import numpy as np
sys.path.insert(0, '.')
from acc import text, word_margin, H, V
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
def dec(m, cq, wq, M):
    if cq is None or cq < -2: return 'again'
    if m is not None and m > M: return 'flag' if (wq if wq is not None else 0) >= -4 else 'again'
    return 'ok'

base, new, lst, out = sys.argv[1:5]
os.makedirs(out + '/clips', exist_ok=True)
models = [('a', H.Model(base, threads=4), 9.0), ('b', H.Model(new, threads=4), 8.0)]
rows = []
for n, l in enumerate(open(lst, encoding='utf-8')):
    t = json.loads(l); k = (t['s'], t['a'])
    if k not in text: continue
    words = text[k].split()
    if not 3 <= len(words) <= 20: continue
    x = wav(t['f'])
    if not 16000 <= len(x) <= 16000 * 14: continue
    sus, sims, cls = {}, [], {}
    for name, M, thr in models:
        lp = M.logp(x)
        sims.append(difflib.SequenceMatcher(None, skel(H.greedy(lp).replace(' ', '')), skel(''.join(words))).ratio())
        sp, wq, cq = lined(lp, words)
        for wi in range(len(words)):
            m, alt = word_margin(lp, sp, words, wi)
            d = dec(m, cq, wq.get(wi), thr)
            if d != 'ok' and not (wi == len(words) - 1 and d == 'again'):
                e = sus.setdefault(wi, {'w': wi, 'alt': alt, 'by': ''}); e['by'] += name if d == 'flag' else name.upper()
    if min(sims) < 0.55: continue  # not that ayah, or noise
    i = len(rows)
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', t['f'], '-ac', '1', '-ar', '22050', '-b:a', '40k', f'{out}/clips/{i}.mp3'])
    flags = sum(c in e['by'] for e in sus.values() for c in 'ab')
    rows.append({'i': i, 's': k[0], 'a': k[1], 'words': words, 'src': os.path.basename(t['f']), 'sus': sorted(sus.values(), key=lambda e: e['w']),
                 'p': flags * 2 + sum(c in e['by'] for e in sus.values() for c in 'AB'), 'sim': round(min(sims), 2)})
    if n % 100 == 0: print(n, len(rows), flush=True)
doubt = sorted([r for r in rows if r['p'] > 0], key=lambda r: -r['p']); clean = [r for r in rows if r['p'] == 0]
order = []
while doubt or clean:
    for _ in range(3):
        if doubt: order.append(doubt.pop(0))
    if clean: order.append(clean.pop(0))
json.dump(order, open(out + '/list.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('clips', len(order), 'with doubts', sum(r['p'] > 0 for r in order))
