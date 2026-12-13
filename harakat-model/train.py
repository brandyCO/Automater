# Fine-tune the Quran CTC model (rabah2026/wav2vec2-large-xlsr-53-arabic-quran-v_final, Apache-2.0) on CPU for
# fewer false alarms on everyday voices and better catching of cut madd / skipped words (Marwan 13 Dec).
# Only the top 4 transformer layers + the output head learn; layers below are run once and cached (fp16).
# Data (never the test speakers / test ayat in split.json):
#   - correct recitations of 8 everyayah reciters (keeps it good on clean voices)
#   - everyday people's ayat a teacher marked correct (sobolev210/quran-recitation-errors, MIT; train speakers only)
#   - made from those: the same audio with one madd cut short (label without the madd letter), and with one word cut out
# Writes ft/ (HF model) and ft.onnx (fp32).
import sys, os, json, random, subprocess, time, math
import numpy as np, torch
from transformers import Wav2Vec2ForCTC
sys.path.insert(0, 'hk')
import harakat as H
from acc import text, MARKS
torch.set_num_threads(4)
MID = 'rabah2026/wav2vec2-large-xlsr-53-arabic-quran-v_final'
K = 20  # layers 0..K-1 frozen and cached
V, BL, SEP = H.V, H.BLANK, H.SEP
split = json.load(open('split.json'))
TEST_WHO, TEST_KEYS = set(split['test_who']), set(split['test_keys'])
rnd = random.Random(3)

def dec(path):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

# ---------- clips ----------
src = []  # (group, who, audio loader, text)
PRO = ['Alafasy_128kbps', 'Minshawy_Murattal_128kbps', 'Abdul_Basit_Murattal_192kbps', 'Ghamadi_40kbps', 'Saood_ash-Shuraym_128kbps',
       'Abdurrahmaan_As-Sudais_192kbps', 'Muhammad_Ayyoub_128kbps', 'Maher_AlMuaiqly_64kbps']
keys = [k for k, t in text.items() if 3 <= len(t.split()) <= 22 and k[1] > 1 and f'{k[0]}:{k[1]}' not in TEST_KEYS]
os.makedirs('cache', exist_ok=True)
for r in PRO:
    for k in rnd.sample(keys, 60):
        f = f'cache/{r}_{k[0]:03d}{k[1]:03d}.mp3'
        src.append(('pro', r, f, f'https://everyayah.com/data/{r}/{k[0]:03d}{k[1]:03d}.mp3', text[k]))
dev = []
for m in map(json.loads, open('crowd/metadata.jsonl', encoding='utf-8')):
    k = (int(m['surah']), int(m['ayah']))
    f = 'crowd/' + m['file_name']
    if m['riwayah'] != 'Hafs' or k not in text or m['errors'] or not os.path.exists(f): continue
    if m['recording_id'] in TEST_WHO: continue
    src.append(('everyday', m['recording_id'], f, None, text[k]))
print('source clips', len(src), flush=True)

model = Wav2Vec2ForCTC.from_pretrained(MID)
model.eval()
enc = model.wav2vec2

@torch.no_grad()
def low(w):
    w = (w - w.mean()) / (w.std() + 1e-7)
    o = model.wav2vec2(torch.from_numpy(w)[None], output_hidden_states=True)
    return o.hidden_states[K][0], model.lm_head(o.last_hidden_state)[0].log_softmax(-1).numpy()

def ids(s): return [V[c] if c != ' ' else SEP for c in s if c == ' ' or c in V]

MADD = {'َ': 'ا', 'ُ': 'و', 'ِ': 'ي'}
def madd_spots(s):
    out = []
    for i in range(1, len(s) - 1):
        if MADD.get(s[i - 1]) == s[i] and (i + 1 >= len(s) or s[i + 1] in ' ْ' or s[i + 1] not in MARKS):
            if i + 2 < len(s) and s[i + 1] != ' ': out.append(i)  # not at the end of the ayah (waqf)
    return out

def frames_of(path, ext_len):
    """token index -> (first, last) frame"""
    fr = {}
    for t, st in enumerate(path):
        if st >= 0 and st % 2 == 1:
            j = (st - 1) // 2
            a, b = fr.get(j, (t, t)); fr[j] = (a, t)
    return fr

def cut(w, a, b):
    """remove samples a..b with a 5 ms crossfade"""
    x = 80
    if a < x or b + x > len(w): return np.concatenate([w[:a], w[b:]])
    fade = np.linspace(1, 0, x, dtype=np.float32)
    mid = w[a - x:a] * fade + w[b:b + x] * (1 - fade)
    return np.concatenate([w[:a - x], mid, w[b + x:]])

items, t0, nm, ns = [], time.time(), 0, 0
os.makedirs('feat', exist_ok=True)
def keep(g, who, kind, h, label):
    i = len(items)
    np.save(f'feat/{i}.npy', h.numpy().astype(np.float16))
    items.append({'g': g, 'who': who, 'kind': kind, 'y': ids(label), 'T': h.shape[0]})

for ci, (g, who, f, url, s) in enumerate(src):
    try:
        if url and not os.path.exists(f): subprocess.run(['curl', '-sfL', '-o', f, url], check=True)
        w = dec(f)
    except Exception as e:
        continue
    if len(w) < 8000 or len(w) > 16000 * 20: continue
    h, lp = low(w)
    keep(g, who, 'ok', h, s)
    toks = ids(s)
    ext, path = H.align(lp, toks)
    if path is None: continue
    fr = frames_of(path, len(ext))
    # madd cut short
    sp = madd_spots(s)
    if sp:
        i = rnd.choice(sp)
        j_h, j_n = i - 1, i + 1 + (1 if s[i + 1] == 'ْ' else 0)
        if j_h in fr and j_n in fr:
            a, b = fr[j_h][0], fr[j_n][0]
            if b - a >= 8:
                w2 = cut(w, (a + 4) * 320, b * 320)
                s2 = s[:i] + s[i + 1:].lstrip('ْ') if s[i + 1] == 'ْ' else s[:i] + s[i + 1:]
                keep(g, who, 'madd', low(w2)[0], s2); nm += 1
    # one word cut out (every 3rd clip)
    words = s.split()
    if ci % 3 == 0 and len(words) >= 4:
        wi = rnd.randrange(1, len(words) - 1)
        st = sum(len(x) + 1 for x in words[:wi]); en = st + len(words[wi])  # token range [st, en] incl. the following SEP
        if st in fr and en + 1 in fr:
            a, b = fr[st][0], fr[en + 1][0]
            w2 = cut(w, a * 320, b * 320)
            keep(g, who, 'skip', low(w2)[0], ' '.join(words[:wi] + words[wi + 1:])); ns += 1
    if ci % 100 == 0: print(ci, len(src), len(items), f'{time.time()-t0:.0f}s', flush=True)
print('items', len(items), 'madd', nm, 'skip', ns, f'{time.time()-t0:.0f}s', flush=True)

# ---------- train the top ----------
top = torch.nn.ModuleList(enc.encoder.layers[K:])
params = list(top.parameters()) + list(enc.encoder.layer_norm.parameters()) + list(model.lm_head.parameters())
for p in model.parameters(): p.requires_grad = False
for p in params: p.requires_grad = True
opt = torch.optim.AdamW(params, lr=3e-5, weight_decay=0.01)
ctc = torch.nn.CTCLoss(blank=BL, zero_infinity=True)
whos = sorted(set(it['who'] for it in items if it['g'] == 'everyday'))
dev_who = set(whos[:max(2, len(whos) // 8)])  # a few train speakers held out to watch the loss
tr = [i for i, it in enumerate(items) if it['who'] not in dev_who]
dv = [i for i, it in enumerate(items) if it['who'] in dev_who]
def fwd(i, train):
    h = torch.from_numpy(np.load(f'feat/{i}.npy').astype(np.float32))[None]
    if train:  # small time masks
        for _ in range(2):
            L = h.shape[1]; m = rnd.randrange(0, 10)
            if L > m + 1: a = rnd.randrange(0, L - m); h[:, a:a + m] = 0
    for l in top: h = l(h)[0]
    h = enc.encoder.layer_norm(h)
    return model.lm_head(h)[0].log_softmax(-1)
def loss_of(i, train):
    lp = fwd(i, train)
    y = torch.tensor(items[i]['y'])
    return ctc(lp[:, None, :], y[None], torch.tensor([lp.shape[0]]), torch.tensor([len(y)]))
def dev_loss():
    top.eval()
    with torch.no_grad(): return float(np.mean([loss_of(i, False).item() for i in dv]))
print('dev loss before', round(dev_loss(), 4), 'train', len(tr), 'dev', len(dv), flush=True)
EPOCHS, ACC = 4, 8
for ep in range(EPOCHS):
    top.train(); rnd.shuffle(tr); t1 = time.time(); tot = 0
    for n, i in enumerate(tr):
        l = loss_of(i, True) / ACC; l.backward(); tot += l.item() * ACC
        if (n + 1) % ACC == 0: torch.nn.utils.clip_grad_norm_(params, 1.0); opt.step(); opt.zero_grad()
    print(f'epoch {ep+1}: train {tot/len(tr):.4f} dev {dev_loss():.4f} ({time.time()-t1:.0f}s)', flush=True)
model.eval()
model.save_pretrained('ft')
torch.onnx.export(model, (torch.randn(1, 16000 * 4),), 'ft.onnx', input_names=['input_values'], output_names=['logits'],
                  dynamic_axes={'input_values': {1: 'n'}, 'logits': {1: 't'}}, opset_version=17, dynamo=False)
print('exported', os.path.getsize('ft.onnx') >> 20, 'MB')
