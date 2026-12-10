# Light harakat accuracy test (Marwan, 10 Dec 2026). Correct recitations (everyayah, 5 reciters x 20 ayat) are
# checked against (a) their own text -> any flag is a false alarm, (b) the text with ONE planted mistake in one
# word (haraka swapped, shadda dropped, madd cut) -> the audio has the right haraka, the text expects the wrong one,
# exactly like a learner saying the wrong haraka. Constrained check: the audio is aligned to the known ayah (CTC
# Viterbi), and each word's sound is scored for the expected harakat vs every one-mark alternative; flagged when
# an alternative wins by more than a margin. Also the APK's current method (free decoding, compare).
import sys, os, json, random, subprocess, time
import numpy as np
sys.path.insert(0, 'hk')
import harakat as H

V, BL = H.V, H.BLANK
HAR, TAN, SH, DAG = 'َُِْ', 'ًٌٍ', 'ّ', 'ٰ'
MARKS = HAR + TAN + SH + DAG
text = {}
for l in open('quran_text.txt', encoding='utf-8'):
    f = l.rstrip('\n').split('|', 2)
    if len(f) == 3: text[(int(f[0]), int(f[1]))] = ''.join(c for c in f[2].strip() if c in V or c == ' ')
allt = '\n'.join(text.values())
SHFIRST = sum(allt.count(SH + h) for h in HAR + TAN) >= sum(allt.count(h + SH) for h in HAR + TAN)

def groups(w):
    g = []
    for c in w:
        if c in MARKS and g: g[-1][1] += c
        else: g.append([c, ''])
    return g

def build(g):
    out = ''
    for l, m in g:
        if SH in m:
            r = m.replace(SH, '')
            out += l + (SH + r if SHFIRST else r + SH)
        else: out += l + m
    return out

def variants(w, last):
    g, vs = groups(w), {}
    def add(i, m, lab, delete=False):
        h = [list(x) for x in g]
        if delete: del h[i]
        else: h[i][1] = m
        v = build(h)
        if v != w and v and v not in vs: vs[v] = lab
    n = len(g)
    for i, (l, m) in enumerate(g):
        if last and i >= n - 2: continue  # waqf: the end of the ayah is not judged
        for h in HAR:
            if h in m:
                for h2 in HAR:
                    if h2 != h: add(i, m.replace(h, h2), 'swap')
                add(i, m.replace(h, ''), 'drop')
        for t in TAN:
            if t in m:
                for t2 in TAN:
                    if t2 != t: add(i, m.replace(t, t2), 'swap')
        if SH in m: add(i, m.replace(SH, ''), 'shadda')
        elif any(h in m for h in 'َُِ'): add(i, m + SH, 'shadda+')
        if DAG in m: add(i, m.replace(DAG, ''), 'madd')
        for h, ml in (('َ', 'ا'), ('ُ', 'و'), ('ِ', 'ي')):  # a madd the text lacks (said long)
            if h in m and SH not in m and not (i + 1 < n and g[i+1][0] == ml):
                hh = [list(x) for x in g]; hh.insert(i + 1, [ml, '']); v = build(hh)
                if v not in vs: vs[v] = 'madd+'
        if i > 0 and m in ('', 'ْ') and ((l == 'ا' and 'َ' in g[i-1][1]) or (l == 'و' and 'ُ' in g[i-1][1]) or (l == 'ي' and 'ِ' in g[i-1][1])):
            add(i, '', 'madd', delete=True)
    return vs

def ll(lp, toks):
    ext = [BL]
    for t in toks: ext += [t, BL]
    L, T = len(ext), len(lp)
    if T < len(toks): return -1e9
    E = lp[:, ext].astype(np.float64)
    skip = np.array([s >= 2 and ext[s] != BL and ext[s] != ext[s-2] for s in range(L)])
    a = np.full(L, -np.inf); a[0] = E[0, 0]; a[1] = E[0, 1]
    NI = np.array([-np.inf])
    for t in range(1, T):
        a1 = np.r_[NI, a[:-1]]; a2 = np.where(skip, np.r_[NI, NI, a[:-2]], -np.inf)
        a = np.logaddexp(np.logaddexp(a, a1), a2) + E[t]
    return float(np.logaddexp(a[-1], a[-2]))

def tok(w): return [V[c] for c in w]

def spans(lp, words):
    toks, owner = [], []
    for wi, w in enumerate(words):
        for c in w: toks.append(V[c]); owner.append(wi)
        if wi < len(words) - 1: toks.append(H.SEP); owner.append(-1)
    ext, path = H.align(lp, toks)
    sp = {}
    if path is None: return sp
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1:
            wi = owner[(st - 1) // 2]
            if wi >= 0: sp[wi] = (sp.get(wi, (t, t))[0], t)
    return sp

def word_margin(lp, sp, words, wi):
    """best alternative minus expected (log-likelihood over the word's sound); None if not found"""
    if wi not in sp: return None, None
    a, b = sp[wi]
    seg = lp[max(0, a - 3): b + 4]
    w = words[wi]
    vs = variants(w, wi == len(words) - 1)
    if not vs: return None, None
    e = ll(seg, tok(w))
    best, bv = max((ll(seg, tok(v)), v) for v in vs)
    return best - e, bv

def greedy_flag(lp, sp, words, wi):
    """the APK's way: what the model writes freely for this word's sound, compared mark by mark"""
    if wi not in sp: return False
    a, b = sp[wi]
    h = H.greedy(lp[a: b + 1]).replace(' ', '')
    gw, gh = groups(words[wi]), groups(h)
    if [x[0] for x in gw] != [x[0] for x in gh]: return True
    last = wi == len(words) - 1
    for i, (x, y) in enumerate(zip(gw, gh)):
        if last and i >= len(gw) - 2: continue
        if sorted(x[1]) != sorted(y[1]): return True
    return False

def audio(folder, s, a):
    f = f'cache/{folder}_{s:03d}{a:03d}.mp3'
    if not os.path.exists(f):
        subprocess.run(['curl', '-sfL', '-o', f, f'https://everyayah.com/data/{folder}/{s:03d}{a:03d}.mp3'], check=True)
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)

def main():
    os.makedirs('cache', exist_ok=True)
    REC = ['Alafasy_128kbps', 'Husary_128kbps', 'Minshawy_Murattal_128kbps', 'Abdul_Basit_Murattal_192kbps', 'Hudhaify_128kbps']
    rnd = random.Random(7)
    keys = [k for k, t in text.items() if 5 <= len(t.split()) <= 18 and k[1] > 1]
    clips = []
    for r in REC:
        for k in rnd.sample(keys, 20):
            clips.append((r, k))
    TYPES = ['swap', 'shadda', 'madd']
    models = [m for m in sys.argv[1:]]
    report = {}
    for mpath in models:
        M = H.Model(mpath, threads=4)
        rows, t0, secs = [], time.time(), 0
        for ci, (r, k) in enumerate(clips):
            try: x = audio(r, *k)
            except Exception as e: print('skip', r, k, e); continue
            secs += len(x) / 16000
            lp = M.logp(x)
            words = text[k].split()
            sp = spans(lp, words)
            # correct text: every word
            fa = []
            for wi in range(len(words)):
                mg, bv = word_margin(lp, sp, words, wi)
                fa.append({'m': mg, 'g': greedy_flag(lp, sp, words, wi)})
            # one planted mistake
            want = TYPES[ci % 3]
            cand = [(wi, v) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab == want]
            if not cand: cand = [(wi, v) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab == 'swap']; want = 'swap'
            wi, v = rnd.Random(ci).choice(cand) if False else random.Random(ci).choice(cand)
            mw = words[:wi] + [v] + words[wi + 1:]
            sp2 = spans(lp, mw)
            mg, _ = word_margin(lp, sp2, mw, wi)
            rows.append({'r': r, 'k': f'{k[0]}:{k[1]}', 'type': want, 'word': words[wi], 'planted': v,
                         'caught_m': mg, 'caught_g': greedy_flag(lp, sp2, mw, wi), 'correct': fa})
        name = os.path.basename(mpath)
        out = [f'### {name}: {len(rows)} clips, {secs/60:.1f} min of audio, {time.time()-t0:.0f} s']
        words_ok = [w for r in rows for w in r['correct'] if w['m'] is not None]
        for thr in [0, 1, 2, 3, 4, 6, 8]:
            c = np.mean([r['caught_m'] is not None and r['caught_m'] > thr for r in rows])
            f = np.mean([w['m'] > thr for w in words_ok])
            fc = np.mean([any(w['m'] is not None and w['m'] > thr for w in r['correct']) for r in rows])
            by = ' '.join(f"{t} {np.mean([r['caught_m'] is not None and r['caught_m'] > thr for r in rows if r['type']==t])*100:.0f}%" for t in TYPES)
            out.append(f'constrained, margin {thr}: caught {c*100:.0f}% ({by}) | false alarms: {f*100:.1f}% of correct words, {fc*100:.0f}% of correct ayat')
        c = np.mean([r['caught_g'] for r in rows]); f = np.mean([w['g'] for r in rows for w in r['correct']])
        fc = np.mean([any(w['g'] for w in r['correct']) for r in rows])
        out.append(f'APK method (free decoding): caught {c*100:.0f}% | false alarms: {f*100:.1f}% of correct words, {fc*100:.0f}% of correct ayat')
        print('\n'.join(out), flush=True)
        report[name] = {'lines': out, 'rows': rows}
    json.dump(report, open('acc.json', 'w'), ensure_ascii=False)
    with open(os.environ.get('GITHUB_STEP_SUMMARY', '/dev/null'), 'a') as s:
        for v in report.values(): s.write('\n'.join(v['lines']) + '\n\n')

if __name__ == '__main__':
    main()
