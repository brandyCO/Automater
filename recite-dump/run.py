# Recite (23 Dec, Marwan: skipped words in Al-Fatiha never marked): runs the exact ayah checks the app now sends
# (dumped by the e2e harness: window, words, s/a/from/of/cut/final) through the server's ayah_check with Muaalem on,
# the way Cloud Run does.  python run.py SERVER_DIR checks.jsonl VARIANT_DIR out.json
import sys, json, os, time
import numpy as np
srv, dump, vdir, outf = [os.path.abspath(x) for x in sys.argv[1:5]]
sys.path.insert(0, srv)
os.chdir(srv)
import server as S
print('muaalem on:', S.MU_ON, flush=True)
_m, seen = S.mistakes, {}
def _wrap(ours, mu, *a, **k):  # Muaalem's own errors kept beside the verdict (to tune the joins)
    seen['mu'] = mu
    return _m(ours, mu, *a, **k)
S.mistakes = _wrap
pcms, out = {}, []
for line in open(dump):
    d = json.loads(line)
    if d['run'] not in pcms: pcms[d['run']] = np.fromfile(os.path.join(vdir, d['run'] + '.pcm'), dtype='<i2')
    p = pcms[d['run']]
    a = p[max(0, round(d['start'] * 16)):min(len(p), round(min(d['end'], d['start'] + 30000) * 16))]
    q = dict(d['req']); q.pop('audio', None)
    t = time.time()
    seen.clear()
    r = S.ayah_check(S.louder(a).tobytes(), q)
    out.append({'run': d['run'], 'key': d['key'], 'start': d['start'], 'end': d['end'], 'words': q['words'], 'from': q.get('from'), 'of': q.get('of'),
                'final': q.get('final'), 'cut': q.get('cut'), 'main': r.get('main'), 'mistakes': r.get('mistakes'), 'said': r.get('said'),
                'skipped': r.get('skipped'), 'unclear': r.get('unclear'), 'wrong': r.get('wrong'), 'ms': round((time.time() - t) * 1000), 'gaps': r.get('gaps'),
                'pe': q.get('pe'), 'ns': q.get('ns'), 'mu': seen.get('mu')})
    print(d['run'], d['key'], r.get('main'), json.dumps(r.get('mistakes'), ensure_ascii=False), flush=True)
json.dump(out, open(outf, 'w'), ensure_ascii=False)
