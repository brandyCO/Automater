import json, numpy as np
import sys, os
OUT = os.environ.get('OUT', '/tmp/v')
tag, qf, pf = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.load(open(qf))['audio_files'][0]['verse_timings']
pcm = np.fromfile(pf, dtype='<i2')
V = {v['verse_key']: v for v in d}
SEGS = [(int(v['verse_key'].split(':')[1]), s[0], s[1], s[2]) for v in d for s in v['segments'] if len(s) == 3]
seg = lambda a, w: [s for s in SEGS if s[0] == a and s[1] == w][0]
def build(pieces):
    out, words, t = [], [], 0
    for (p0, p1) in pieces:
        if p0 == 'gap':
            out.append(np.zeros(int(p1 * 16), dtype='<i2')); t += p1; continue
        out.append(pcm[int(p0 * 16):int(p1 * 16)])
        for (a, w, s0, s1) in SEGS:
            if s0 >= p0 - 1 and s1 <= p1 + 1: words.append([a, w, t + s0 - p0, t + s1 - p0])
        t += p1 - p0
    return np.concatenate(out), words
E = V['1:7']['timestamp_to']
V2 = {
  'clean': [('gap', 1000), (0, E)],
  'skip2': [('gap', 1000), (0, seg(2, 2)[2]), (seg(2, 3)[2], E)],      # الحمد [لله] رب
  'skip4': [('gap', 1000), (0, seg(4, 2)[2]), (seg(4, 3)[2], E)],      # مالك [يوم] الدين
  'skip5': [('gap', 1000), (0, seg(5, 3)[2]), (seg(5, 4)[2], E)],      # 1:5 third word gone
  'skip7': [('gap', 1000), (0, seg(7, 4)[2]), (seg(7, 6)[2], E)],      # two words in 1:7
  'skipfirst': [('gap', 1000), (0, seg(6, 1)[2]), (seg(6, 2)[2], E)],  # اهدنا
  'skiplast': [('gap', 1000), (0, seg(5, 4)[2]), (seg(6, 1)[2], E)],   # نستعين
}
for k, pieces in V2.items():
    p, w = build(pieces); p.tofile(os.path.join(OUT, f'{tag}-{k}.pcm')); json.dump(w, open(os.path.join(OUT, f'{tag}-{k}.json'), 'w'))

