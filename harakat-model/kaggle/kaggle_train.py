# Kaggle GPU job: fine-tune the WHOLE Quran CTC model (rabah2026/wav2vec2-large-xlsr-53-arabic-quran-v_final,
# Apache-2.0) for Monaya's cloud recitation checker (Marwan 13 Dec: full model, deployed in the cloud).
# Same data rules as the CPU run (harakat-model/train.py): correct everyayah recitations (8 reciters), everyday
# people's ayat a teacher marked correct (sobolev210/quran-recitation-errors, MIT, train speakers only), and from
# them recordings with one madd cut short and with one word cut out (labels changed to match). The test speakers
# and ayat in split.json are never used. Saves the best model (by held-out loss) to /kaggle/working/ft.
import os, sys, json, random, subprocess, time, math
W = '/kaggle/working'; os.chdir(W)
def sh(c): subprocess.run(c, shell=True, check=True)
if subprocess.run('which ffmpeg', shell=True).returncode: sh('apt-get -qq update && apt-get -qq install -y ffmpeg > /dev/null')
try:
    import transformers  # noqa
except ImportError:
    sh('pip -q install "transformers<5"')
R = 'https://raw.githubusercontent.com/brandyCO/ayah-studio/main/server/harakat'
A = 'https://raw.githubusercontent.com/brandyCO/automater/claude/project-thread-6abf09/harakat-model'
sh(f'mkdir -p hk && for f in harakat.py follow.py vocab.json thresholds.json; do curl -sfL -o hk/$f {R}/$f; done')
sh(f'curl -sfL -o acc.py {A}/acc.py && curl -sfL -o split.json {A}/split.json')
sh('curl -sfL -o quran_text.txt https://github.com/brandyCO/automater/releases/download/harakat-model-v1/quran_text.txt')
D = 'https://huggingface.co/datasets/sobolev210/quran-recitation-errors/resolve/main'
sh(f'mkdir -p crowd && curl -sfL -o crowd/metadata.jsonl {D}/metadata.jsonl')
sh("python3 -c \"import json;[print(m['file_name']) for m in map(json.loads,open('crowd/metadata.jsonl')) if m['riwayah']=='Hafs']\" > files.txt")
sh(f"cat files.txt | xargs -P 8 -I{{}} sh -c 'mkdir -p \"crowd/$(dirname {{}})\" && curl -sfL -o \"crowd/{{}}\" \"{D}/{{}}\" || true'")
sys.path.insert(0, 'hk'); sys.path.insert(0, W)
import numpy as np, torch
from transformers import Wav2Vec2ForCTC
import harakat as H
from acc import text, MARKS

dev_ = 'cuda'
MID = 'rabah2026/wav2vec2-large-xlsr-53-arabic-quran-v_final'
V, BL, SEP = H.V, H.BLANK, H.SEP
split = json.load(open('split.json'))
TEST_WHO, TEST_KEYS = set(split['test_who']), set(split['test_keys'])
rnd = random.Random(3)
PER_RECITER = int(os.environ.get('PER_RECITER', '150'))

def dec(path):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

src = []
PRO = ['Alafasy_128kbps', 'Minshawy_Murattal_128kbps', 'Abdul_Basit_Murattal_192kbps', 'Ghamadi_40kbps', 'Saood_ash-Shuraym_128kbps',
       'Abdurrahmaan_As-Sudais_192kbps', 'Muhammad_Ayyoub_128kbps', 'Maher_AlMuaiqly_64kbps']
keys = [k for k, t in text.items() if 3 <= len(t.split()) <= 22 and k[1] > 1 and f'{k[0]}:{k[1]}' not in TEST_KEYS]
os.makedirs('cache', exist_ok=True)
for r in PRO:
    for k in rnd.sample(keys, PER_RECITER):
        src.append(('pro', r, f'cache/{r}_{k[0]:03d}{k[1]:03d}.mp3', f'https://everyayah.com/data/{r}/{k[0]:03d}{k[1]:03d}.mp3', text[k]))
for m in map(json.loads, open('crowd/metadata.jsonl', encoding='utf-8')):
    k = (int(m['surah']), int(m['ayah'])); f = 'crowd/' + m['file_name']
    if m['riwayah'] != 'Hafs' or k not in text or m['errors'] or not os.path.exists(f) or m['recording_id'] in TEST_WHO: continue
    src.append(('everyday', m['recording_id'], f, None, text[k]))
# fetch the pro files in parallel
with open('urls.txt', 'w') as u:
    for g, who, f, url, s in src:
        if url: u.write(f'{url} {f}\n')
sh("cat urls.txt | xargs -P 16 -n 2 sh -c 'curl -sfL -o \"$1\" \"$0\" || true'")
print('source clips', len(src), flush=True)

model = Wav2Vec2ForCTC.from_pretrained(MID).to(dev_)
def norm(w): return ((w - w.mean()) / (w.std() + 1e-7)).astype(np.float32)
@torch.no_grad()
def logp(w):
    model.eval()
    return model(torch.from_numpy(norm(w))[None].to(dev_)).logits[0].float().log_softmax(-1).cpu().numpy()
def ids(s): return [V[c] if c != ' ' else SEP for c in s if c == ' ' or c in V]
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

items, t0 = [], time.time()
for ci, (g, who, f, url, s) in enumerate(src):
    if not os.path.exists(f): continue
    w = dec(f)
    if len(w) < 8000 or len(w) > 16000 * 20: continue
    items.append({'g': g, 'who': who, 'kind': 'ok', 'w': w, 'y': ids(s)})
    ext, path = H.align(logp(w), ids(s))
    if path is None: continue
    fr = frames_of(path)
    sp = madd_spots(s)
    if sp:
        i = rnd.choice(sp); j_h, j_n = i - 1, i + 1 + (1 if s[i + 1] == 'ْ' else 0)
        if j_h in fr and j_n in fr and fr[j_n][0] - fr[j_h][0] >= 8:
            a, b = fr[j_h][0], fr[j_n][0]
            s2 = s[:i] + (s[i + 2:] if s[i + 1] == 'ْ' else s[i + 1:])
            items.append({'g': g, 'who': who, 'kind': 'madd', 'w': cut(w, (a + 4) * 320, b * 320), 'y': ids(s2)})
    words = s.split()
    if ci % 3 == 0 and len(words) >= 4:
        wi = rnd.randrange(1, len(words) - 1)
        st = sum(len(x) + 1 for x in words[:wi]); en = st + len(words[wi])
        if st in fr and en + 1 in fr:
            items.append({'g': g, 'who': who, 'kind': 'skip', 'w': cut(w, fr[st][0] * 320, fr[en + 1][0] * 320), 'y': ids(' '.join(words[:wi] + words[wi + 1:]))})
    if ci % 200 == 0: print(ci, len(src), len(items), f'{time.time()-t0:.0f}s', flush=True)
from collections import Counter
print('items', len(items), Counter((it['g'], it['kind']) for it in items), flush=True)

whos = sorted(set(it['who'] for it in items if it['g'] == 'everyday'))
dev_who = set(whos[:max(2, len(whos) // 8)]) | {'Maher_AlMuaiqly_64kbps'}
tr = [it for it in items if it['who'] not in dev_who]; dv = [it for it in items if it['who'] in dev_who]
model.freeze_feature_encoder()
model.config.mask_time_prob = 0.05; model.config.layerdrop = 0.05
opt = torch.optim.AdamW([p for p in model.parameters() if p.requires_grad], lr=float(os.environ.get('LR', '1e-5')), weight_decay=0.01)
EPOCHS, ACC = int(os.environ.get('EPOCHS', '6')), 8
steps = EPOCHS * len(tr) // ACC; warm = max(1, steps // 10)
sched = torch.optim.lr_scheduler.LambdaLR(opt, lambda s: min(1, (s + 1) / warm) * max(0.05, 1 - s / steps))
scaler = torch.cuda.amp.GradScaler()
ctc = torch.nn.CTCLoss(blank=BL, zero_infinity=True)
def loss_of(it, train):
    model.train(train)
    with torch.autocast('cuda', dtype=torch.float16):
        lg = model(torch.from_numpy(norm(it['w']))[None].to(dev_)).logits[0]
    lp = lg.float().log_softmax(-1); y = torch.tensor(it['y'], device=dev_)
    return ctc(lp[:, None], y[None], torch.tensor([lp.shape[0]]), torch.tensor([len(y)]))
def dev_loss():
    with torch.no_grad(): return float(np.mean([loss_of(it, False).item() for it in dv]))
best = dev_loss(); print('dev loss before', round(best, 4), 'train', len(tr), 'dev', len(dv), flush=True)
model.save_pretrained(f'{W}/ft')
for ep in range(EPOCHS):
    rnd.shuffle(tr); t1 = time.time(); tot = 0
    for n, it in enumerate(tr):
        l = loss_of(it, True) / ACC; scaler.scale(l).backward(); tot += l.item() * ACC
        if (n + 1) % ACC == 0:
            scaler.unscale_(opt); torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            scaler.step(opt); scaler.update(); opt.zero_grad(); sched.step()
    d = dev_loss()
    print(f'epoch {ep+1}: train {tot/len(tr):.4f} dev {d:.4f} ({time.time()-t1:.0f}s)', flush=True)
    if d < best: best = d; model.save_pretrained(f'{W}/ft'); print('  saved', flush=True)
sh('rm -rf cache crowd hk')
print('done, best dev', best)
