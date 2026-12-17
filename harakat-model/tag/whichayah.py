# Which ayah is really recited? (17 Dec: a tlog clip labelled 20:105 recites 79:42.) For clips whose transcript matched
# their label weakly (sim < 0.8), compares the free transcript with EVERY ayah and keeps the best match.
# python tag/whichayah.py model.onnx part nparts rows.json out.json   (rows: [{i,s,a,url}])
import sys, json, subprocess, difflib, tempfile, os, urllib.request
from collections import defaultdict
import numpy as np
sys.path.insert(0, '.')
from acc import text, H
from crowd_util import skel
model, part, nparts, rowsf, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5]
M = H.Model(model, threads=4)
sk = {k: skel(v.replace(' ', '')) for k, v in text.items()}
idx = defaultdict(set)
for k, v in sk.items():
    for j in range(len(v) - 2): idx[v[j:j + 3]].add(k)
def wav(f):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)
rows = json.load(open(rowsf))[part::nparts]
res = []
for n, r in enumerate(rows):
    f = tempfile.mktemp(suffix='.mp3')
    try: urllib.request.urlretrieve(r['url'], f)
    except Exception as e: print('miss', r['i'], e); continue
    g = skel(H.greedy(M.logp(wav(f))).replace(' ', '')); os.remove(f)
    votes = defaultdict(int)
    for j in range(len(g) - 2):
        for k in idx.get(g[j:j + 3], ()): votes[k] += 1
    cand = sorted(votes, key=votes.get, reverse=True)[:40]
    claim = (r['s'], r['a']); cand = [c for c in cand if c != claim]
    rat = lambda k: difflib.SequenceMatcher(None, g, sk[k]).ratio()
    best = max(cand, key=rat) if cand else None
    res.append({'i': r['i'], 'claim': rat(claim) if claim in sk else None, 'best': list(best) if best else None, 'bestr': rat(best) if best else None, 'g': g})
    if n % 100 == 0: print(part, n, len(rows), flush=True)
json.dump(res, open(out, 'w'), ensure_ascii=False)
