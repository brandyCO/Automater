# Kaggle GPU job, run 3 (run 2 + what it taught us: it helped Tarteel learners and pro voices but cost everyday
# reciters a little). Changes: ~30 tlog shards; a tlog recording is used only when the base model AND the run 2 model
# both hear that ayah and the run 2 model's strict check finds every word right (agreed labels, no learner mistakes
# learned as right); everyday teacher-checked ayat weighted x6; a checkpoint is kept only if everyday reciters do not
# get worse (caught, wrongly flagged) than before training. Starts from the base model again.
# Run 2 was: fine-tune the WHOLE Quran CTC model (rabah2026/wav2vec2-large-xlsr-53-arabic-quran-v_final,
# Apache-2.0) for Monaya's cloud recitation checker. Balanced mix:
#   - Tarteel's tlog (CC BY 4.0, (c) Tarteel; everyday users' recitations), shards spread over the Quran, uploaded by
#     the workflow as a private Kaggle dataset; a recording is kept only when the base model hears that ayah in it
#     (labels come from file names and are not checked by Tarteel)
#   - 8 professional reciters (everyayah)
#   - everyday ayat a teacher marked correct (sobolev210/quran-recitation-errors, MIT), train speakers only, x3
#   - discriminative loss: one-mark changes planted in the expected text of each real recording must score MARGIN nats worse
#   - practice recordings made from those: one madd cut short (30%), one word cut out (15%), labels changed to match
# Never used: test speakers / ayat in split.json and the tlog test shards. Checkpoints are chosen on held-out voices
# by what matters: planted mistakes caught vs correct ayat wrongly flagged (with the confident-or-listen-again rule).
import os, sys, json, random, subprocess, time, glob, io
W = '/kaggle/working'; os.chdir(W)
SMOKE = False  # True = small CPU test of the whole pipeline (a few clips, a few steps)
def sh(c): subprocess.run(c, shell=True, check=True)
if subprocess.run('which ffmpeg', shell=True).returncode: sh('apt-get -qq update && apt-get -qq install -y ffmpeg > /dev/null')
print('internet:', subprocess.run('curl -s -o /dev/null -w %{http_code} -m 20 https://github.com', shell=True, capture_output=True, text=True).stdout, '| gpu:', subprocess.run('nvidia-smi -L', shell=True, capture_output=True, text=True).stdout.strip(), flush=True)
R = 'https://raw.githubusercontent.com/brandyCO/ayah-studio/main/server/harakat'
A = 'https://raw.githubusercontent.com/brandyCO/automater/claude/project-thread-6abf09/harakat-model'
sh(f'mkdir -p hk && for f in harakat.py follow.py vocab.json thresholds.json; do curl -sfL --retry 6 --retry-all-errors --retry-delay 10 -o hk/$f {R}/$f; done')
sh(f'curl -sfL --retry 6 --retry-all-errors --retry-delay 10 -o acc.py {A}/acc.py && curl -sfL --retry 6 --retry-all-errors --retry-delay 10 -o split.json {A}/split.json')
sh('curl -sfL --retry 6 --retry-all-errors --retry-delay 10 -o quran_text.txt https://github.com/brandyCO/automater/releases/download/harakat-model-v1/quran_text.txt')
D = 'https://huggingface.co/datasets/sobolev210/quran-recitation-errors/resolve/main'
sh(f'mkdir -p crowd && curl -sfL --retry 6 --retry-all-errors --retry-delay 10 -o crowd/metadata.jsonl {D}/metadata.jsonl')
sh("python3 -c \"import json;[print(m['file_name']) for m in map(json.loads,open('crowd/metadata.jsonl')) if m['riwayah']=='Hafs']\" > files.txt")
if SMOKE: sh('head -40 files.txt > f2 && mv f2 files.txt')
sh(f"cat files.txt | xargs -P 8 -I{{}} sh -c 'mkdir -p \"crowd/$(dirname {{}})\" && curl -sfL -o \"crowd/{{}}\" \"{D}/{{}}\" || true'")
sys.path.insert(0, 'hk'); sys.path.insert(0, W)
import numpy as np, torch, difflib, pyarrow.parquet as pq
from transformers import Wav2Vec2ForCTC
import harakat as H
from acc import text, MARKS, variants, word_margin, spans
from collections import Counter

dev_ = 'cuda' if torch.cuda.is_available() else 'cpu'
GPU = dev_ == 'cuda'
def amp(): return torch.autocast('cuda', dtype=torch.float16) if GPU else torch.autocast('cpu', enabled=False)
MID = 'rabah2026/wav2vec2-large-xlsr-53-arabic-quran-v_final'
V, BL, SEP = H.V, H.BLANK, H.SEP
split = json.load(open('split.json'))
TEST_WHO, TEST_KEYS = set(split['test_who']), set(split['test_keys'])
rnd = random.Random(5)
TLOG_MAX, TLOG_DEV = (20, 6) if SMOKE else (15000, 300)

def dec_file(path):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()
def dec_bytes(b):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', 'pipe:0', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], input=b, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()
def skel(w): return ''.join({'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه'}.get(c, c) for c in w if c.isalpha() and c not in MARKS)

model = Wav2Vec2ForCTC.from_pretrained(MID).to(dev_)
_c2 = sorted((p for p in glob.glob('/kaggle/input/**/config.json', recursive=True) if 'ft_last' not in p), key=len)
model2 = Wav2Vec2ForCTC.from_pretrained(os.path.dirname(_c2[0])).to(dev_).eval() if _c2 else None
print('run 2 model:', _c2[:1], flush=True)
@torch.no_grad()
def logp2(w):
    with amp():
        lg = model2(torch.from_numpy(((w - w.mean()) / (w.std() + 1e-7)).astype(np.float32))[None].to(dev_)).logits[0]
    return lg.float().log_softmax(-1).cpu().numpy()
def norm(w): return ((w - w.mean()) / (w.std() + 1e-7)).astype(np.float32)
@torch.no_grad()
def logp(w):
    model.eval()
    with amp():
        lg = model(torch.from_numpy(norm(w))[None].to(dev_)).logits[0]
    return lg.float().log_softmax(-1).cpu().numpy()
def ids(s): return [V[c] if c != ' ' else SEP for c in s if c == ' ' or c in V]

# ---------- sources ----------
clips = []  # dict(g, who, w, s, role: train/dev)
PRO = ['Alafasy_128kbps', 'Minshawy_Murattal_128kbps', 'Abdul_Basit_Murattal_192kbps', 'Ghamadi_40kbps', 'Saood_ash-Shuraym_128kbps',
       'Abdurrahmaan_As-Sudais_192kbps', 'Muhammad_Ayyoub_128kbps', 'Maher_AlMuaiqly_64kbps']
keys = [k for k, t in text.items() if 3 <= len(t.split()) <= 22 and k[1] > 1 and f'{k[0]}:{k[1]}' not in TEST_KEYS]
os.makedirs('cache', exist_ok=True)
pro = []
for r in PRO:
    for k in rnd.sample(keys, (3 if SMOKE else 120) if r != 'Maher_AlMuaiqly_64kbps' else (3 if SMOKE else 40)):
        pro.append((r, k, f'cache/{r}_{k[0]:03d}{k[1]:03d}.mp3', f'https://everyayah.com/data/{r}/{k[0]:03d}{k[1]:03d}.mp3'))
with open('urls.txt', 'w') as u:
    for r, k, f, url in pro: u.write(f'{url} {f}\n')
sh("cat urls.txt | xargs -P 16 -n 2 sh -c 'curl -sfL -o \"$1\" \"$0\" || true'")
for r, k, f, url in pro:
    if os.path.exists(f):
        clips.append({'g': 'pro', 'who': r, 'w': dec_file(f), 's': text[k], 'role': 'dev' if r == 'Maher_AlMuaiqly_64kbps' else 'train'})
ev_whos = sorted({m['recording_id'] for m in map(json.loads, open('crowd/metadata.jsonl')) if m['riwayah'] == 'Hafs' and m['recording_id'] not in TEST_WHO})
ev_dev = set(random.Random(9).sample(ev_whos, max(3, len(ev_whos) // 6)))
for m in map(json.loads, open('crowd/metadata.jsonl', encoding='utf-8')):
    k = (int(m['surah']), int(m['ayah'])); f = 'crowd/' + m['file_name']
    if m['riwayah'] != 'Hafs' or k not in text or m['errors'] or not os.path.exists(f) or m['recording_id'] in TEST_WHO: continue
    clips.append({'g': 'everyday', 'who': m['recording_id'], 'w': dec_file(f), 's': text[k], 'role': 'dev' if m['recording_id'] in ev_dev else 'train'})
def gate_check(lp, words):
    toks, owner = [], []
    for wi, w in enumerate(words):
        for ch in w: toks.append(V[ch]); owner.append(wi)
        if wi < len(words) - 1: toks.append(SEP); owner.append(-1)
    ext, path = H.align(lp, toks)
    if path is None: return None, ({}, {})
    sc = np.array([lp[t, ext[s]] if s >= 0 else np.nan for t, s in enumerate(path)])
    inside = sc[~np.isnan(sc)]
    cq = float(inside.mean()) if len(inside) else -99
    sp, wq = {}, {}
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1:
            wi = owner[(st - 1) // 2]
            if wi >= 0: sp[wi] = (sp.get(wi, (t, t))[0], t)
    for wi, (a, b) in sp.items(): wq[wi] = float(np.nanmean(sc[a:b + 1]))
    return cq, (sp, wq)
def decide(m, cq, wq, T=8, C=-1.0, Wq=-3.0):
    if cq is None or cq < C: return 'again'
    if m is not None and m > T: return 'again' if wq is not None and wq < Wq else 'flag'
    return 'ok'
# tlog: kept only when both models hear that ayah and the run 2 model finds every word right (agreed labels)
tl, seen, t0 = [], 0, time.time()
shards = sorted(glob.glob('/kaggle/input/**/clean-*.parquet', recursive=True))
print('tlog shards', len(shards), flush=True)
rows = []
for p in shards:
    t = pq.read_table(p, columns=['audio']).to_pylist()
    for r in t:
        a = r['audio']; name = os.path.basename(a['path'] or '')
        try: s_, a_ = map(int, name.split('_')[:2])
        except Exception: continue
        if (s_, a_) in text and f'{s_}:{a_}' not in TEST_KEYS: rows.append((name, (s_, a_), a['bytes']))
rnd.shuffle(rows)
print('tlog rows', len(rows), flush=True)
for name, k, b in rows:
    if len(tl) >= TLOG_MAX + TLOG_DEV: break
    seen += 1
    w = dec_bytes(b)
    if len(w) < 16000 or len(w) > 16000 * 20: continue
    want = skel(text[k].replace(' ', ''))
    heard = skel(H.greedy(logp(w)).replace(' ', ''))
    if difflib.SequenceMatcher(None, heard, want).ratio() < 0.85: continue
    if model2 is not None:
        lp2 = logp2(w)
        if difflib.SequenceMatcher(None, skel(H.greedy(lp2).replace(' ', '')), want).ratio() < 0.85: continue
        words = text[k].split(); cq, (sp, wq) = gate_check(lp2, words)
        if any(decide(word_margin(lp2, sp, words, wi)[0], cq, wq.get(wi)) != 'ok' for wi in range(len(words))): continue
    tl.append({'g': 'tlog', 'who': name, 'w': w, 's': text[k], 'role': 'dev' if len(tl) < TLOG_DEV else 'train'})
print(f'tlog kept {len(tl)} of {seen} looked at ({time.time()-t0:.0f}s)', flush=True)
clips += tl
del rows

# ---------- practice recordings ----------
MADD = {'َ': 'ا', 'ُ': 'و', 'ِ': 'ي'}
def madd_spots(s):
    return [i for i in range(1, len(s) - 2) if MADD.get(s[i - 1]) == s[i] and s[i + 1] != ' ' and (s[i + 1] == 'ْ' or s[i + 1] not in MARKS)]
def frames_of(path):
    fr = {}
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1:
            j = (st - 1) // 2; a, b = fr.get(j, (t, t)); fr[j] = (a, t)
    return fr
def cut(w, a, b):
    x = 80
    if a < x or b + x > len(w): return np.concatenate([w[:a], w[b:]])
    fade = np.linspace(1, 0, x, dtype=np.float32)
    return np.concatenate([w[:a - x], w[a - x:a] * fade + w[b:b + x] * (1 - fade), w[b + x:]])
train = []
for c in clips:
    if c['role'] != 'train': continue
    rep = 6 if c['g'] == 'everyday' else 1
    for _ in range(rep): train.append({'g': c['g'], 'kind': 'ok', 'w': c['w'], 's': c['s'], 'y': ids(c['s'])})
    u = rnd.random()
    if u > 0.45: continue
    s = c['s']; w = c['w']
    ext, path = H.align(logp(w), ids(s))
    if path is None: continue
    fr = frames_of(path)
    if u < 0.30:
        sp = madd_spots(s)
        if sp:
            i = rnd.choice(sp); j_h, j_n = i - 1, i + 1 + (1 if s[i + 1] == 'ْ' else 0)
            if j_h in fr and j_n in fr and fr[j_n][0] - fr[j_h][0] >= 8:
                a, b = fr[j_h][0], fr[j_n][0]
                train.append({'g': c['g'], 'kind': 'madd', 'w': cut(w, (a + 4) * 320, b * 320), 's': s[:i] + (s[i + 2:] if s[i + 1] == 'ْ' else s[i + 1:]), 'y': ids(s[:i] + (s[i + 2:] if s[i + 1] == 'ْ' else s[i + 1:]))})
    else:
        words = s.split()
        if len(words) >= 4:
            wi = rnd.randrange(1, len(words) - 1)
            st = sum(len(x) + 1 for x in words[:wi]); en = st + len(words[wi])
            if st in fr and en + 1 in fr:
                train.append({'g': c['g'], 'kind': 'skip', 'w': cut(w, fr[st][0] * 320, fr[en + 1][0] * 320), 's': ' '.join(words[:wi] + words[wi + 1:]), 'y': ids(' '.join(words[:wi] + words[wi + 1:]))})
dev = [c for c in clips if c['role'] == 'dev']
if SMOKE: train = train[:12]
print('train', len(train), Counter((t['g'], t['kind']) for t in train), '| dev', Counter(c['g'] for c in dev), flush=True)

# ---------- held-out check: caught vs wrongly flagged (confident-or-listen-again rule) ----------
def held_out():
    res = {}
    for g in ['pro', 'everyday', 'tlog']:
        cs = [c for c in dev if c['g'] == g][:(3 if SMOKE else (300 if g == 'everyday' else 120))]
        ff = ag = 0; caught = n_pl = 0
        for ci, c in enumerate(cs):
            words = c['s'].split(); lp = logp(c['w'])
            cq, (sp, wq) = gate_check(lp, words)
            dd = [decide(word_margin(lp, sp, words, wi)[0], cq, wq.get(wi)) for wi in range(len(words))]
            ff += 'flag' in dd; ag += 'flag' not in dd and 'again' in dd
            cand = [(wi, v) for wi in range(len(words) - 1) for v, lab in variants(words[wi], False).items() if lab in ('swap', 'shadda', 'madd')]
            for wi, v in random.Random(ci).sample(cand, min(2, len(cand))):
                mw = words[:wi] + [v] + words[wi + 1:]
                cq2, (sp2, wq2) = gate_check(lp, mw)
                n_pl += 1; caught += decide(word_margin(lp, sp2, mw, wi)[0], cq2, wq2.get(wi)) == 'flag'
        res[g] = {'caught': caught / max(1, n_pl), 'wrong': ff / max(1, len(cs)), 'again': ag / max(1, len(cs))}
    score = np.mean([r['caught'] - 3 * r['wrong'] - 0.5 * r['again'] for r in res.values()])
    return score, res
def show(tag, r): print(tag, ' | '.join(f"{g}: caught {v['caught']*100:.0f}% wrong {v['wrong']*100:.0f}% again {v['again']*100:.0f}%" for g, v in r[1].items()), f'score {r[0]:.3f}', flush=True)

# ---------- train ----------
best = held_out(); show('before training:', best); ev0 = best[1]['everyday']; best = best[0]
model.save_pretrained(f'{W}/ft')
model.freeze_feature_encoder()
model.config.mask_time_prob = 0.05; model.config.layerdrop = 0.05
head = list(model.lm_head.parameters()); hid = {id(p) for p in head}
body = [p for p in model.parameters() if p.requires_grad and id(p) not in hid]
opt = torch.optim.AdamW([{'params': body, 'lr': 1e-5}, {'params': head, 'lr': 5e-5}], weight_decay=0.01)
EPOCHS, ACC = (1, 2) if SMOKE else (3, 8)
steps = EPOCHS * len(train) // ACC; warm = max(1, steps // 10)
sched = torch.optim.lr_scheduler.LambdaLR(opt, lambda s: min(1, (s + 1) / warm) * max(0.05, 1 - s / steps))
scaler = torch.amp.GradScaler('cuda', enabled=GPU)
ctc = torch.nn.CTCLoss(blank=BL, zero_infinity=True)
ctcn = torch.nn.CTCLoss(blank=BL, zero_infinity=True, reduction='none')
LAMBDA, MARGIN, NALT = 0.3, 10.0, 3
def planted_alts(s):
    words = s.split(); out = []
    for _ in range(12):
        if len(out) >= NALT: break
        wi = rnd.randrange(len(words) - 1) if len(words) > 1 else 0
        vs = [v for v, lab in variants(words[wi], False).items() if lab]
        if not vs: continue
        a = ids(' '.join(words[:wi] + [rnd.choice(vs)] + words[wi + 1:]))
        if a and a not in out: out.append(a)
    return out
for ep in range(EPOCHS):
    model.train(); rnd.shuffle(train); t1 = time.time(); tot = 0
    for n, it in enumerate(train):
        with amp():
            lg = model(torch.from_numpy(norm(it['w']))[None].to(dev_)).logits[0]
        lp = lg.float().log_softmax(-1); y = torch.tensor(it['y'], device=dev_)
        l = ctc(lp[:, None], y[None], torch.tensor([lp.shape[0]]), torch.tensor([len(y)]))
        # planted one-mark changes to the EXPECTED text of this real recording: the true text must beat each by MARGIN nats
        alts = planted_alts(it['s'])
        if alts:
            T = torch.tensor([lp.shape[0]] * (len(alts) + 1)); ys = [y] + [torch.tensor(a, device=dev_) for a in alts]
            nll = ctcn(lp[:, None].expand(-1, len(ys), -1), torch.cat(ys), T, torch.tensor([len(v) for v in ys]))
            l = l + LAMBDA * torch.relu(MARGIN - (nll[1:] - nll[0])).mean()
        l = l / ACC
        scaler.scale(l).backward(); tot += l.item() * ACC
        if (n + 1) % ACC == 0:
            scaler.unscale_(opt); torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            scaler.step(opt); scaler.update(); opt.zero_grad(); sched.step()
            if ((n + 1) // ACC) % 500 == 0: model.save_pretrained(f'{W}/ft_last')  # safety copy every 500 steps
        if (n + 1) % 2000 == 0: print(f'  {n+1}/{len(train)} loss {tot/(n+1):.4f} ({time.time()-t1:.0f}s)', flush=True)
    r = held_out(); show(f'epoch {ep+1} (train loss {tot/len(train):.4f}, {time.time()-t1:.0f}s):', r)
    ev = r[1]['everyday']
    if ev['wrong'] > ev0['wrong'] + 0.01 or ev['caught'] < ev0['caught'] - 0.02: print('  not kept: everyday got worse', flush=True); continue
    if r[0] > best: best = r[0]; model.save_pretrained(f'{W}/ft'); print('  saved as best', flush=True)
sh('rm -rf cache crowd hk')
print('done, best score', round(best, 3))
