# One combined run (Marwan 10 Dec): professional reciters (everyayah, 100 clips) + everyday people
# (sobolev210/quran-recitation-errors, Hafs, teacher-reviewed). Both models on every clip; per item the margin
# (best one-mark alternative minus the expected word). Small = 4-bit, full = fp32, combo = small first and the
# full model only for words whose small margin is within BAND of the threshold.
import sys, os, json, random, subprocess, time
import numpy as np
from acc import *
from acc import audio as pro_audio
from crowd_util import skel_find

def wav(f):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)

clips = []  # (group, loader, key, teacher errors or None)
os.makedirs('cache', exist_ok=True)
REC = ['Alafasy_128kbps', 'Husary_128kbps', 'Minshawy_Murattal_128kbps', 'Abdul_Basit_Murattal_192kbps', 'Hudhaify_128kbps']
rnd = random.Random(7)
keys = [k for k, t in text.items() if 5 <= len(t.split()) <= 18 and k[1] > 1]
for r in REC:
    for k in rnd.sample(keys, 20):
        clips.append(('pro', (lambda r=r, k=k: pro_audio(r, *k)), k, {}))
for m in map(json.loads, open('crowd/metadata.jsonl', encoding='utf-8')):
    k = (int(m['surah']), int(m['ayah']))
    f = 'crowd/' + m['file_name']
    if m['riwayah'] == 'Hafs' and k in text and os.path.exists(f):
        clips.append(('everyday', (lambda f=f: wav(f)), k, m['errors']))

Ms = {'small': H.Model(sys.argv[1], threads=4), 'full': H.Model(sys.argv[2], threads=4)}
items, t0, secs = [], time.time(), {'pro': 0, 'everyday': 0}
for ci, (g, load, k, errs) in enumerate(clips):
    try: x = load()
    except Exception as e: print('skip', k, e); continue
    if len(x) < 8000: continue
    secs[g] += len(x) / 16000
    words = text[k].split()
    want = ['swap', 'shadda', 'madd'][ci % 3]
    cand = [(wi, v) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab == want]
    if not cand:
        want = 'swap'; cand = [(wi, v) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab == 'swap']
    pw = random.Random(ci).choice(cand) if cand else None
    real = {skel_find(words, w): kinds[0] for w, kinds in errs.items()}
    res = {}
    for name, M in Ms.items():
        lp = M.logp(x)
        sp = spans(lp, words)
        r = {'ok': [word_margin(lp, sp, words, wi)[0] if not errs else None for wi in range(len(words))],
             'real': {wi: word_margin(lp, sp, words, wi)[0] for wi in real}}
        if pw and not errs:
            wi, v = pw
            mw = words[:wi] + [v] + words[wi + 1:]
            r['pl'] = word_margin(lp, spans(lp, mw), mw, wi)[0]
        res[name] = r
    items.append({'g': g, 'k': f'{k[0]}:{k[1]}', 'n': len(words), 'errs': {str(a): b for a, b in real.items()}, 'type': want if pw and not errs else None, 'res': res})
    if ci % 50 == 0: print(ci, len(clips), f'{time.time()-t0:.0f}s', flush=True)
json.dump(items, open('combo.json', 'w'), ensure_ascii=False)

THR, BAND = 6, 4
def pick(a, b, how):
    if how == 'small': return a
    if how == 'full': return b
    if a is None: return b
    return b if abs(a - THR) <= BAND else a
lines = [f'Audio: pro {secs["pro"]/60:.0f} min, everyday {secs["everyday"]/60:.0f} min. Threshold {THR}, combo re-checks small-model margins within {THR-BAND}..{THR+BAND}.']
for grp in ['pro', 'everyday', 'all']:
    its = [i for i in items if grp == 'all' or i['g'] == grp]
    ok = [i for i in its if i['type']]
    lines.append(f'**{grp}**: {len(ok)} correct ayat, {sum(len(i["errs"]) for i in its)} teacher-marked mistakes')
    for how in ['small', 'full', 'combo']:
        ws = [pick(a, b, how) for i in ok for a, b in zip(i['res']['small']['ok'], i['res']['full']['ok'])]
        fw = np.mean([v is not None and v > THR for v in ws])
        fc = np.mean([any(pick(a, b, how) is not None and pick(a, b, how) > THR for a, b in zip(i['res']['small']['ok'], i['res']['full']['ok'])) for i in ok])
        pl = [(i['type'], pick(i['res']['small'].get('pl'), i['res']['full'].get('pl'), how)) for i in ok]
        cp = np.mean([v is not None and v > THR for _, v in pl])
        by = ' '.join(f"{t} {np.mean([v is not None and v > THR for q, v in pl if q == t])*100:.0f}%" for t in ['swap', 'shadda', 'madd'])
        rl = [(i['errs'][w], pick(i['res']['small']['real'].get(w, i['res']['small']['real'].get(int(w))), i['res']['full']['real'].get(w, i['res']['full']['real'].get(int(w))), how)) for i in its for w in i['errs']]
        rk = ' '.join(f"{t} {sum(v is not None and v > THR for q, v in rl if q == t)}/{sum(q == t for q, _ in rl)}" for t in sorted(set(q for q, _ in rl)))
        share = ''
        if how == 'combo':
            sm = [a for i in ok for a in i['res']['small']['ok'] if a is not None]
            share = f' | words re-checked by the full model: {np.mean([abs(a-THR) <= BAND for a in sm])*100:.0f}%'
        lines.append(f'- {how}: planted caught {cp*100:.0f}% ({by}) | false alarms {fw*100:.1f}% of words, {fc*100:.0f}% of ayat | teacher-marked flagged {rk or "-"}{share}')
print('\n'.join(lines))
with open(os.environ.get('GITHUB_STEP_SUMMARY', '/dev/null'), 'a') as s: s.write('\n'.join(lines) + '\n')
