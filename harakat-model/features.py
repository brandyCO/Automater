# Signals behind every mark, for a "confident or listen again" rule (Marwan 13 Dec). Small (4-bit) model only.
# Per clip: how well the audio lines up with the ayah. Per word: the margin (best one-mark alternative minus the
# expected word) and how well that word lined up. Items: every word of correct ayat (pro + everyday), up to 3
# planted mistakes per correct ayah (each alone), and the teacher-marked words. Saved to features.json.
import sys, os, json, random, subprocess, time
import numpy as np
from acc import *
from acc import audio as pro_audio
from crowd_util import skel_find, skel

def wav(f):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)

clips = []
os.makedirs('cache', exist_ok=True)
REC = ['Alafasy_128kbps', 'Husary_128kbps', 'Minshawy_Murattal_128kbps', 'Abdul_Basit_Murattal_192kbps', 'Hudhaify_128kbps']
rnd = random.Random(7)
keys = [k for k, t in text.items() if 5 <= len(t.split()) <= 18 and k[1] > 1]
for r in REC:
    for k in rnd.sample(keys, 20):
        clips.append(('pro', r, (lambda r=r, k=k: pro_audio(r, *k)), k, {}))
for m in map(json.loads, open('crowd/metadata.jsonl', encoding='utf-8')):
    k = (int(m['surah']), int(m['ayah']))
    f = 'crowd/' + m['file_name']
    if m['riwayah'] == 'Hafs' and k in text and os.path.exists(f):
        clips.append(('everyday', m['recording_id'], (lambda f=f: wav(f)), k, m['errors']))

# tlog test clips (Tarteel, CC BY 4.0): shards never used in training; a clip is kept only when the BASE model hears
# its ayah in it (likeness >= 0.6, the file names are not checked by Tarteel); the same list is then used for every model
if os.path.exists('tlog_test/list.jsonl'):
    keep = json.load(open('tlog_keep.json')) if os.path.exists('tlog_keep.json') else None
    for l in open('tlog_test/list.jsonl', encoding='utf-8'):
        t = json.loads(l); k = (t['s'], t['a'])
        if k in text and (keep is None or t['f'] in keep):
            clips.append(('tlog', t['f'], (lambda f=t['f']: wav(f)), k, {}))
WRITE_KEEP = os.path.exists('tlog_test/list.jsonl') and not os.path.exists('tlog_keep.json')
kept_tlog = []

def lined(lp, words):
    """alignment of `words`: spans, per-word mean log-prob of the path, clip mean, share of free frames"""
    toks, owner = [], []
    for wi, w in enumerate(words):
        for c in w: toks.append(V[c]); owner.append(wi)
        if wi < len(words) - 1: toks.append(H.SEP); owner.append(-1)
    ext, path = H.align(lp, toks)
    if path is None: return {}, {}, None, None
    sc = np.array([lp[t, ext[s]] if s >= 0 else np.nan for t, s in enumerate(path)])
    sp, wq = {}, {}
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1:
            wi = owner[(st - 1) // 2]
            if wi >= 0: sp[wi] = (sp.get(wi, (t, t))[0], t)
    for wi, (a, b) in sp.items():
        wq[wi] = float(np.nanmean(sc[a:b + 1]))
    inside = sc[~np.isnan(sc)]
    return sp, wq, float(inside.mean()) if len(inside) else None, float(np.isnan(sc).mean())

M = H.Model(sys.argv[1], threads=4)
items, t0 = [], time.time()
for ci, (g, who, load, k, errs) in enumerate(clips):
    try: x = load()
    except Exception as e: print('skip', k, e); continue
    if len(x) < 8000: continue
    words = text[k].split()
    lp = M.logp(x)
    sp, wq, cq, free = lined(lp, words)
    gsim = float(H.__dict__.get('x', 0) or 0)
    heard = skel(H.greedy(lp).replace(' ', '')); want = skel(''.join(words))
    import difflib
    gsim = difflib.SequenceMatcher(None, heard, want).ratio()
    if g == 'tlog' and WRITE_KEEP:
        if gsim < 0.6: continue
        kept_tlog.append(who)
    base = {'g': g, 'who': who, 'k': f'{k[0]}:{k[1]}', 'n': len(words), 'sec': round(len(x) / 16000, 2), 'cq': cq, 'free': free, 'gsim': round(gsim, 3)}
    real = {skel_find(words, w): kinds[0] for w, kinds in errs.items()}
    for wi in range(len(words)):
        mg, bv = word_margin(lp, sp, words, wi)
        lab = 'real:' + real[wi] if wi in real else ('ok' if not errs else 'other')
        if lab == 'other': continue  # unmarked words in an ayah with a marked mistake: unsure
        items.append({**base, 'kind': lab, 'wi': wi, 'last': wi == len(words) - 1, 'm': mg, 'alt': variants(words[wi], wi == len(words) - 1).get(bv) if bv else None, 'wq': wq.get(wi), 'len': (sp[wi][1] - sp[wi][0] + 1) if wi in sp else None})
    if not errs:
        cand = [(wi, v, lab) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab in ('swap', 'shadda', 'madd')]
        for wi, v, lab in random.Random(ci).sample(cand, min(3, len(cand))):
            mw = words[:wi] + [v] + words[wi + 1:]
            sp2, wq2, cq2, free2 = lined(lp, mw)
            mg, bv = word_margin(lp, sp2, mw, wi)
            items.append({**base, 'cq': cq2, 'free': free2, 'kind': 'planted:' + lab, 'wi': wi, 'last': False, 'm': mg, 'wq': wq2.get(wi), 'len': (sp2[wi][1] - sp2[wi][0] + 1) if wi in sp2 else None})
    if ci % 100 == 0: print(ci, len(clips), f'{time.time()-t0:.0f}s', flush=True)
json.dump(items, open('features.json', 'w'), ensure_ascii=False)
if WRITE_KEEP: json.dump(kept_tlog, open('tlog_keep.json', 'w'))
print('items', len(items))
