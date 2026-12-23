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
_db = None
def _env():
    global _db
    if _db is None:
        f = pcm[:len(pcm)//160*160].astype(np.float64).reshape(-1, 160)
        _db = np.convolve(10*np.log10((f**2).mean(1)+1), np.ones(5)/5, mode='same')
    return _db
def pause(t0, t1):  # the pause between t0 and t1 (ms): its quietest moment and the quiet stretch round it
    db = _env(); a, b = int(t0 / 10), int(t1 / 10); m = a + int(np.argmin(db[a:b])); lo = db[m] + 12
    x, y = m, m
    while x > a and db[x - 1] < lo: x -= 1
    while y < b and db[y + 1] < lo: y += 1
    return x * 10, (y + 1) * 10
P56 = pause(seg(5, 4)[2] + 500, seg(6, 2)[2] - 300)
V2 = {
  'clean': [('gap', 1000), (0, E)],
  'skip2': [('gap', 1000), (0, seg(2, 2)[2]), (seg(2, 3)[2], E)],      # الحمد [لله] رب
  'skip4': [('gap', 1000), (0, seg(4, 2)[2]), (seg(4, 3)[2], E)],      # مالك [يوم] الدين
  'skip5': [('gap', 1000), (0, seg(5, 3)[2]), (seg(5, 4)[2], E)],      # 1:5 third word gone
  'skip7': [('gap', 1000), (0, seg(7, 4)[2]), (seg(7, 6)[2], E)],      # two words in 1:7
  'skipfirst': [('gap', 1000), (0, P56[1]), (seg(6, 2)[2], E)],  # اهدنا (the pause before it kept)
  'skiplast': [('gap', 1000), (0, seg(5, 4)[2]), (P56[0], E)],   # نستعين (the pause after it kept)
}
print(tag, 'pause 5-6', P56)
for k, pieces in V2.items():
    p, w = build(pieces); p.tofile(f'{OUT}/{tag}-{k}.pcm'); json.dump(w, open(f'{OUT}/{tag}-{k}.json', 'w'))

