# Same check on everyday people (sobolev210/quran-recitation-errors, MIT): crowd recordings, each ayah reviewed by
# a teacher with per-word mistakes (Letters / Tajweed / Wording / Tashkeel). Hafs clips only.
# Correct clips -> false alarms; the same clips with one planted mistake -> caught; teacher-marked words -> flagged?
import sys, os, json, random, subprocess, time, collections
import numpy as np
from acc import *  # text, variants, spans, word_margin, greedy_flag, H, groups

def skel(w):
    return ''.join({'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه'}.get(c, c) for c in w if c.isalpha() and c not in MARKS and c != 'ـ')

def find(words, w):
    k = skel(w)
    for i, x in enumerate(words):
        if skel(x) == k: return i
    best = max(range(len(words)), key=lambda i: H.__dict__.get('x', 0) or -abs(len(skel(words[i])) - len(k)) + sum(a == b for a, b in zip(skel(words[i]), k)))
    return best

meta = [json.loads(l) for l in open('crowd/metadata.jsonl', encoding='utf-8')]
meta = [m for m in meta if m['riwayah'] == 'Hafs' and (int(m['surah']), int(m['ayah'])) in text]
TH = [4, 6, 8]
report = {}
for mpath in sys.argv[1:]:
    M = H.Model(mpath, threads=4)
    t0, secs = time.time(), 0
    ok_w, ok_c, pl, real, apk_ok, apk_ok_c, apk_pl, apk_real = [], [], [], [], [], [], [], []
    for ci, m in enumerate(meta):
        f = 'crowd/' + m['file_name']
        if not os.path.exists(f): continue
        raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
        x = np.frombuffer(raw, dtype=np.float32)
        if len(x) < 8000: continue
        secs += len(x) / 16000
        k = (int(m['surah']), int(m['ayah']))
        words = text[k].split()
        lp = M.logp(x)
        sp = spans(lp, words)
        if not m['errors']:
            ms = [word_margin(lp, sp, words, wi)[0] for wi in range(len(words))]
            gs = [greedy_flag(lp, sp, words, wi) for wi in range(len(words))]
            ok_w += [v for v in ms if v is not None]; ok_c.append(ms)
            apk_ok += gs; apk_ok_c.append(any(gs))
            # one planted mistake
            want = ['swap', 'shadda', 'madd'][ci % 3]
            cand = [(wi, v) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab == want]
            if not cand:
                want = 'swap'; cand = [(wi, v) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab == 'swap']
            if cand:
                wi, v = random.Random(ci).choice(cand)
                mw = words[:wi] + [v] + words[wi + 1:]
                sp2 = spans(lp, mw)
                pl.append((want, word_margin(lp, sp2, mw, wi)[0])); apk_pl.append(greedy_flag(lp, sp2, mw, wi))
        else:
            for w, kinds in m['errors'].items():
                wi = find(words, w)
                real.append((kinds[0], word_margin(lp, sp, words, wi)[0], f"{k[0]}:{k[1]} {words[wi]}"))
                apk_real.append((kinds[0], greedy_flag(lp, sp, words, wi)))
    name = os.path.basename(mpath)
    out = [f'### {name}: {len(ok_c)} correct ayat + {len(real)} teacher-marked mistakes, {secs/60:.1f} min of audio, {time.time()-t0:.0f} s']
    for t in TH:
        fw = np.mean([v > t for v in ok_w]); fc = np.mean([any(v is not None and v > t for v in c) for c in ok_c])
        cp = np.mean([v is not None and v > t for _, v in pl])
        by = ' '.join(f"{ty} {np.mean([v is not None and v > t for q, v in pl if q == ty])*100:.0f}%" for ty in ['swap', 'shadda', 'madd'])
        rk = ' '.join(f"{ty} {sum(v is not None and v > t for q, v, _ in real if q == ty)}/{sum(q == ty for q, _, _ in real)}" for ty in sorted(set(q for q, _, _ in real)))
        out.append(f'margin {t}: false alarms {fw*100:.1f}% of correct words, {fc*100:.0f}% of correct ayat | planted caught {cp*100:.0f}% ({by}) | teacher-marked flagged: {rk}')
    out.append(f'APK method: false alarms {np.mean(apk_ok)*100:.1f}% of words, {np.mean(apk_ok_c)*100:.0f}% of ayat | planted caught {np.mean(apk_pl)*100:.0f}% | teacher-marked flagged {sum(f for _, f in apk_real)}/{len(apk_real)}')
    worst = sorted([(v, f"{len(c)}w") for c in ok_c for v in c if v is not None], reverse=True)[:5]
    out.append('teacher-marked detail (margin): ' + '; '.join(f"{q} {s} {v if v is None else round(v,1)}" for q, v, s in real[:60]))
    print('\n'.join(out), flush=True)
    report[name] = out
with open(os.environ.get('GITHUB_STEP_SUMMARY', '/dev/null'), 'a') as s:
    for v in report.values(): s.write('\n'.join(v) + '\n\n')
