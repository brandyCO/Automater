# 17 Dec (Marwan "start step 1"): fine-tune Muaalem (obadx/muaalem-model-v3_2, QML-1.0) on everyday Tarteel tlog clips
# (CC BY 4.0, (c) Tarteel) that our two models AND Muaalem all hear as recited right (filt25.json), so it adapts to phone
# voices. Exams, original vs tuned, never trained on: Marwan's tags (multi_rows.json), Surah Al-Ikhlas error set
# (MuazAhmad7, CC BY 4.0), qdat_bench (obadx, Apache 2.0): 80 % of their speakers also train, 20 % stay exams. Writes exam_*.json + the tuned model (fp16) to /kaggle/working.
# Marwan 17 Dec ("add the components from our model to Muaalem"): our model teaches a second head on Muaalem's encoder
# (frame-level distillation from its letter+haraka probabilities, 20 ms frames on both), so one Muaalem pass also gives
# our model's reading and the server can drop our model. exam_tags_kd.json: our check() run on our model and on the head.
import os; os.environ.setdefault('PYTORCH_CUDA_ALLOC_CONF', 'expandable_segments:True')
import sys, subprocess, json, time, random, io, math, traceback, urllib.request, concurrent.futures as cf
def sh(c): print('$', c, flush=True); subprocess.run(c, shell=True, check=False)
sh('pip install -q "transformers>=4.55,<5" quran-transcript diff-match-patch rich soundfile pandas pyarrow && pip install -q --no-deps quran-muaalem')
if subprocess.run('which ffmpeg', shell=True).returncode: sh('apt-get -qq install -y ffmpeg > /dev/null 2>&1 || pip install -q imageio-ffmpeg')
import numpy as np, torch, dataclasses
from quran_transcript import Aya, MoshafAttributes, quran_phonetizer, explain_error, SifaOutput
from quran_muaalem import Muaalem
W = '/kaggle/working'; T0 = time.time(); LOG = open(W + '/train.log', 'a')
def log(*a):
    s = ' '.join(str(x) for x in a); print(s, flush=True); LOG.write(s + '\n'); LOG.flush()
FF = 'ffmpeg'
try:
    if subprocess.run('which ffmpeg', shell=True, capture_output=True).returncode:
        import imageio_ffmpeg; FF = imageio_ffmpeg.get_ffmpeg_exe()
except Exception: pass
MOSHAF = MoshafAttributes(rewaya='hafs', madd_monfasel_len=4, madd_mottasel_len=4, madd_mottasel_waqf=4, madd_aared_len=4)
RAW = 'https://raw.githubusercontent.com/brandyCO/Automater/'
def fetch(u, tries=5):
    for t in range(tries):
        try: return urllib.request.urlopen(u, timeout=60).read()
        except Exception:
            time.sleep(2 + 3 * t)
    return None
def dec(b):
    raw = subprocess.run([FF, '-v', 'quiet', '-i', '-', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], input=b, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()
refs = {}
def ref_of(s, a):
    if (s, a) not in refs:
        uth = Aya(s, a).get().uthmani; refs[(s, a)] = (uth, quran_phonetizer(uth, MOSHAF, remove_spaces=True, sura_idx=s))
    return refs[(s, a)]
def js(o):
    if dataclasses.is_dataclass(o): o = dataclasses.asdict(o)
    elif hasattr(o, 'model_dump'): o = o.model_dump()
    return json.loads(json.dumps(o, ensure_ascii=False, default=str))

# ---- exams (audio kept in memory)
QDAT_ALL = []
def exam_sets():
    ex = {}
    rows = json.loads(fetch(RAW + 'claude/project-thread-6abf09/harakat-model/tag/multi_rows.json')); seen = set(); mine = []
    for r in rows:
        if r['i'] in seen: continue
        seen.add(r['i']); mine.append(r)
    with cf.ThreadPoolExecutor(16) as p: bs = list(p.map(lambda r: fetch(r['url']), mine))
    ex['tags'] = [{'i': r['i'], 's': r['s'], 'a': r['a'], 'w': dec(b)} for r, b in zip(mine, bs) if b]
    try:
        import pandas as pd
        H = 'https://huggingface.co/datasets/MuazAhmad7/Surah_Ikhlas-Labeled_Dataset/resolve/main/'
        meta = pd.read_csv(io.BytesIO(fetch(H + 'metadata.csv'))); meta.to_csv(W + '/ikhlas_meta.csv', index=False)
        fs = list(meta['file_name'])
        with cf.ThreadPoolExecutor(16) as p: bs = list(p.map(lambda f: fetch(H + f), fs))
        ex['ikhlas'] = [{'i': f, 's': 112, 'a': int(v), 'ok': int(l) == 1, 'spk': f.split('/')[-1].split('V')[0], 'w': dec(b)} for f, v, l, b in zip(fs, meta['verse_number'], meta['label'], bs) if b]
    except Exception: traceback.print_exc()
    try:
        import pandas as pd
        q = pd.read_parquet(io.BytesIO(fetch('https://huggingface.co/datasets/obadx/qdat_bench/resolve/main/data/train-00000-of-00001.parquet')))
        keep = [c for c in q.columns if c not in ('audio', 'sifat')]; q[keep].to_json(W + '/qdat_meta.json', orient='records', force_ascii=False)
        ex['qdat'] = [{'i': r['id'], 'spk': str(r['original_id']), 'w': dec(r['audio']['bytes']), 'ph_ref': r['phonetic_transcript'], 'sf': [dict(x) for x in r['sifat']]} for _, r in q.iterrows()]
    except Exception: traceback.print_exc()
    # more open sets (17 Dec, "find more"): sobolev test half (MIT, teacher-marked, Hafs only) and Quran Voice
    # (RetaSy, no license stated: exam only); QDAT full (MIT): readers right on all 3 rules train, split like qdat_bench.
    try:
        import re, unicodedata
        def norm(t):
            t = ''.join(c for c in unicodedata.normalize('NFKD', str(t)) if not unicodedata.combining(c))
            t = re.sub('[إأآٱا]', 'ا', t); t = t.replace('ى', 'ي').replace('ة', 'ه').replace('ـ', '')
            return re.sub('[^\u0621-\u064A]', '', t)
        qt = fetch('https://github.com/brandyCO/automater/releases/download/harakat-model-v1/quran_text.txt').decode()
        NQ = {}
        for line in qt.splitlines():
            p = line.split('|')
            if len(p) >= 3: NQ.setdefault(norm(p[2]), (int(p[0]), int(p[1])))
        S = 'https://huggingface.co/datasets/sobolev210/quran-recitation-errors-test/resolve/main/'
        sm = [json.loads(l) for l in fetch(S + 'metadata.jsonl').decode().splitlines() if l.strip()]
        sm = [m for m in sm if m.get('riwayah') == 'Hafs']
        with cf.ThreadPoolExecutor(16) as p: bs = list(p.map(lambda m: fetch(S + m['file_name']), sm))
        ex['sobolev'] = [{'i': m['file_name'], 's': int(m['surah']), 'a': int(m['ayah']), 'errs': m.get('errors') or {}, 'w': dec(b)} for m, b in zip(sm, bs) if b]
        import pandas as pd
        R = 'https://huggingface.co/datasets/RetaSy/quranic_audio_dataset/resolve/main/data/'
        rv = []
        for k in range(3):
            d = pd.read_parquet(io.BytesIO(fetch(R + f'train-0000{k}-of-00003.parquet')))
            for _, r in d.iterrows():
                sa = None
                try: sa = (int(r['Surah']), int(r['Aya']))
                except Exception: sa = NQ.get(norm(r['Aya']))
                if sa and r['final_label'] in ('correct', 'in_correct'):
                    rv.append({'i': str(r.get('reciter_id')) + '_' + str(_), 's': sa[0], 'a': sa[1], 'label': r['final_label'], 'w': dec(r['audio']['bytes'])})
        ex['quranvoice'] = rv
        Q = 'https://huggingface.co/datasets/obadx/qdat/resolve/main/data/'
        qd = pd.concat([pd.read_parquet(io.BytesIO(fetch(Q + f'train-0000{k}-of-00002.parquet'))) for k in range(2)])
        for _, r in qd.iterrows():
            if int(r['target']) != 1: continue
            QDAT_ALL.append({'spk': str(r['original_id']), 'w': dec(r['audio']['bytes'])})
    except Exception: traceback.print_exc()
    # Marwan 17 Dec: the open sets train too. Split by speaker, 80 % train / 20 % exam (seeded, never mixed).
    extra = []
    for name in ('ikhlas', 'qdat'):
        if name not in ex: continue
        spk = sorted({it['spk'] for it in ex[name]}); random.Random(11).shuffle(spk); held = set(spk[:max(1, len(spk) // 5)])
        tr = [it for it in ex[name] if it['spk'] not in held]; ex[name] = [it for it in ex[name] if it['spk'] in held]
        json.dump(sorted(held), open(f'{W}/{name}_held_speakers.json', 'w'))
        if name == 'ikhlas': extra += [{'w': it['w'], 's': 112, 'a': it['a']} for it in tr if it['ok']]  # right ones: the ayah is the label
        else:
            extra += [{'w': it['w'], 'ph': it['ph_ref'], 'sf': it['sf']} for it in tr for _ in range(3)]  # real mistakes, labelled by a hafiz
            extra += [{'w': x['w'], 'qdat': True} for x in QDAT_ALL if x['spk'] not in held]  # QDAT full: right on all 3 rules
    log('exams', {k: len(v) for k, v in ex.items()}, 'extra train', len(extra), round(time.time() - T0))
    return ex, extra
def run_exam(mu, ex, tag):
    mu.model.eval()
    for name, items in ex.items():
        out = []
        for it in items:
            try:
                uth, ref = QDAT_REF if name == 'qdat' else ref_of(it['s'], it['a'])
                with torch.no_grad(): o = mu([it['w']], [ref], sampling_rate=16000)[0]
                pr = o.phonemes.probs; pr = pr.tolist() if hasattr(pr, 'tolist') else list(pr)
                out.append({'i': it['i'], 'uthmani': uth, 'ref_ph': ref.phonemes, 'ph': o.phonemes.text, 'pr': [round(float(x), 3) for x in pr],
                            'lab': it.get('ph_ref') or it.get('errs') or it.get('label'), 'err': [js(e) for e in explain_error(uthmani_text=uth, ref_ph_text=ref.phonemes, predicted_ph_text=o.phonemes.text, mappings=ref.mappings)]})
            except Exception as e: out.append({'i': it['i'], 'fail': str(e)[:200]})
        json.dump(out, open(f'{W}/exam_{name}_{tag}.json', 'w'), ensure_ascii=False)
        log('exam', name, tag, len(out), sum('fail' in o for o in out), round(time.time() - T0))

dev = 'cuda'
mu = Muaalem(device=dev)
ex, extra = exam_sets()
QDAT_REF = None
try:  # qdat: the end of 5:109 from "qalu"; its labels are what each reader really said (phonetic_transcript)
    u = Aya(5, 109).get().uthmani; k = u.index('قَالُوا'); uq = u[k:]
    QDAT_REF = (uq, quran_phonetizer(uq, MOSHAF, remove_spaces=True, sura_idx=5)); log('qdat ref', uq)
except Exception: traceback.print_exc()
try:  # the "before" exams are saved on harakat-results already: not run again on GPU time
    fetch(RAW + 'harakat-results/mu_ft/exam_tags_base.json'); log('base exams kept from the earlier run')
except Exception: run_exam(mu, ex, 'base')

# ---- training data
filt = json.loads(fetch(RAW + 'harakat-results/filt25.json'))
clean = [r for r in filt if r.get('ok') and 1.0 <= r.get('sec', 0) <= 20]
random.seed(7); np.random.seed(7); torch.manual_seed(7)
random.Random(7).shuffle(clean); nval = max(100, len(clean) // 20); val, train = clean[:nval], clean[nval:] + extra; random.Random(8).shuffle(train)
_seen = set(); train = [r for r in train if r.get('i') is None or not (r['i'] in _seen or _seen.add(r['i']))]
# the exact data of this run, so it can be repeated and compared
src = lambda r: 'tarteel' if r.get('i') is not None else 'qdat' if r.get('qdat') else 'qdat_bench' if 'ph' in r else 'ikhlas'
_n = {}; _sec = {}
for r in train: k = src(r); _n[k] = _n.get(k, 0) + 1; _sec[k] = _sec.get(k, 0) + (r.get('sec') or (len(r['w']) / 16000 if r.get('w') is not None else 0))
log('train by source', _n, 'hours', {k: round(v / 3600, 2) for k, v in _sec.items()})
assert len(train) > len(clean) - len(val), 'open sets missing from train'
json.dump({'train': [r.get('i', src(r)) for r in train], 'val': [r.get('i') for r in val], 'by_source': _n}, open(W + '/manifest.json', 'w'))
log('clean', len(clean), 'train', len(train), 'incl. open sets', len(extra), 'val', len(val))
def load(r):
    if 'w' in r: return r['w']
    b = fetch(RAW + f"tagger-audio/clips/{r['i']}.mp3")
    return dec(b) if b else None
tok = mu.multi_level_tokenizer; proc = mu.processor; model = mu.model.float(); mu.model, mu.dtype = model, torch.float32
# Muaalem ships in bf16; the fp16 GradScaler cannot unscale bf16 grads (run 2): weights in fp32, autocast fp16 for speed
# ---- our model as the teacher (ONNX on the GPU) and the new head
AS = 'https://raw.githubusercontent.com/brandyCO/ayah-studio/claude/recite-clips/'
os.makedirs('/kaggle/tmp/h', exist_ok=True); sys.path.insert(0, '/kaggle/tmp/h')
for f in ['harakat.py', 'follow.py', 'kinds.py', 'kinds.json', 'vocab.json', 'thresholds.json']:
    open('/kaggle/tmp/h/' + f, 'wb').write(fetch(AS + 'server/harakat/' + f))
QTEXT = json.loads(fetch(AS + 'public/data/quran-uthmani.json'))['surahs']
TEACH = None
try:
    sh('pip install -q onnxruntime-gpu')
    import onnxruntime as ort
    open('/kaggle/tmp/h/model.onnx', 'wb').write(fetch('https://github.com/brandyCO/Automater/releases/download/harakat-model-v1/model.onnx'))
    TEACH = ort.InferenceSession('/kaggle/tmp/h/model.onnx', providers=[('CUDAExecutionProvider', {'cudnn_conv_algo_search': 'HEURISTIC', 'arena_extend_strategy': 'kSameAsRequested'}), 'CPUExecutionProvider'])
    TEACH_CPU = ort.InferenceSession('/kaggle/tmp/h/model.onnx', providers=['CPUExecutionProvider'])  # a clip the GPU refuses (run 2: cudnn asked 17.6 GB)
    log('teacher on', TEACH.get_providers())
    if 'CUDAExecutionProvider' not in TEACH.get_providers(): log('teacher has no GPU: no distillation'); TEACH = None
except Exception as e: log('teacher failed', repr(e)[:300]); TEACH = None
import harakat as HK
NV = len(HK.V)
def teach(w):
    """Our model's frame log-probabilities for one clip (as harakat.Model.logp, one window: clips are <= 20 s)."""
    c = ((w - w.mean()) / (w.std() + 1e-7)).astype(np.float32).reshape(1, -1)
    try: lg = TEACH.run(None, {TEACH.get_inputs()[0].name: c})[0][0]
    except Exception:
        try: lg = TEACH_CPU.run(None, {TEACH_CPU.get_inputs()[0].name: c})[0][0]
        except Exception as e: log('teach skip', len(w), repr(e)[:120]); return None
    lg = lg - lg.max(-1, keepdims=True); return lg - np.log(np.exp(lg).sum(-1, keepdims=True))
hid = {}
model.wav2vec2_bert.register_forward_hook(lambda m, i, o: hid.__setitem__('h', o[0]))
kd = torch.nn.Linear(model.config.hidden_size, NV).to(dev)
KD_W = 0.5
try:
    from dataclasses import asdict as _ad; from quran_transcript import alphabet as _alph; PH_OK = set(_ad(_alph.phonetics).values())
except Exception: PH_OK = None
def batch(rs, waves):
    ws, phs, sfs = [], [], []
    for r, w in zip(rs, waves):
        if w is None: continue
        w = np.asarray(w, dtype=np.float32).reshape(-1)
        if len(w) < 8000 or len(w) > 20 * 16000: continue  # first run: one long open-set clip asked the teacher for 17.6 GB
        if 'ph' in r:
            try: sf = [SifaOutput(**d) for d in r['sf']]
            except Exception: continue
            ph = r['ph'].replace(' ', '')  # qdat_bench keeps word spaces; Muaalem's vocab has none (run 4 died on this)
            if PH_OK and not set(ph) <= PH_OK: continue
            ws.append(w); phs.append(ph); sfs.append(sf); continue
        uth, ref = QDAT_REF if r.get('qdat') else ref_of(r['s'], r['a']); ws.append(w); phs.append(ref.phonemes); sfs.append(ref.sifat)
    if not ws: return None
    tl = [teach(w) for w in ws] if TEACH else None
    f = proc(ws, sampling_rate=16000, return_tensors='pt', padding=True)
    lab = tok.tokenize(phs, sfs, to_dict=True, padding=True, return_tensors='pt')
    labels = {lv: ids.masked_fill(lab['attention_mask'][lv] == 0, -100).to(dev) for lv, ids in lab['input_ids'].items()}
    tg = None
    if tl:
        T = max((len(x) for x in tl if x is not None), default=1); tg = torch.zeros(len(tl), T, NV); tm = torch.zeros(len(tl), T)
        for j, x in enumerate(tl):
            if x is not None: tg[j, :len(x)] = torch.from_numpy(x); tm[j, :len(x)] = 1
        tg = (tg.to(dev), tm.to(dev))
    return {k: v.to(dev) for k, v in f.items()}, labels, tg
def kd_loss(tg):
    if not tg: return 0.0
    h = hid['h'].float(); lp = torch.log_softmax(kd(h), -1)
    T = min(lp.shape[1], tg[0].shape[1]); t, m = tg[0][:, :T], tg[1][:, :T]
    k = (t.exp() * (t - lp[:, :T])).sum(-1)
    return (k * m).sum() / m.sum().clamp(min=1)
# freeze the lower half; train upper conformer layers + heads
for p in model.parameters(): p.requires_grad = False
layers = model.wav2vec2_bert.encoder.layers if hasattr(model, 'wav2vec2_bert') else None
nl = len(layers); TRAIN_FROM = nl // 2
for l in layers[TRAIN_FROM:]:
    for p in l.parameters(): p.requires_grad = True
for p in model.level_to_lm_head.parameters(): p.requires_grad = True
params = [p for p in model.parameters() if p.requires_grad] + list(kd.parameters())
log('layers', nl, 'training from', TRAIN_FROM, 'params', sum(p.numel() for p in params))
opt = torch.optim.AdamW(params, lr=1e-5, weight_decay=0.01)
scaler = torch.cuda.amp.GradScaler()
BS, EPOCHS = 8, 1
# run 5 (17 Dec) ran out of the T4's 15 GB on 8 clips of ~20 s: recompute activations, and split a batch into parts of
# at most PART_SEC seconds of audio whose gradients add up (same update as one batch of 8)
PART_SEC = 45
try: model.gradient_checkpointing_enable(gradient_checkpointing_kwargs={'use_reentrant': False}); log('gradient checkpointing on')
except Exception as e: log('no gradient checkpointing', repr(e)[:120])
def parts(rs, waves):
    out, cur, sec = [], [], 0.0
    for r, w in zip(rs, waves):
        if w is None: continue
        d = len(np.asarray(w).reshape(-1)) / 16000
        if cur and sec + d > PART_SEC: out.append(cur); cur, sec = [], 0.0
        cur.append((r, w)); sec += d
    if cur: out.append(cur)
    return out
def grad_step(rs, waves, apply=True):
    ps = parts(rs, waves); tot = sum(len(p) for p in ps); loss_sum = lk_sum = 0.0; done = 0
    for p in ps:
        b = batch([r for r, _ in p], [w for _, w in p])
        if not b: continue
        with torch.autocast('cuda', dtype=torch.float16): out = model(**b[0], labels=b[1])
        lk = kd_loss(b[2]); loss = (out.loss + KD_W * lk) * (len(p) / tot)
        if not torch.isfinite(loss): opt.zero_grad(); return None
        scaler.scale(loss).backward(); loss_sum += float(loss); lk_sum += float(lk) * len(p) / tot; done += 1
        del out, loss, b
    if not done: return None
    scaler.unscale_(opt); torch.nn.utils.clip_grad_norm_(params, 1.0)
    if apply: scaler.step(opt); scaler.update()
    opt.zero_grad(); return loss_sum, lk_sum
steps = EPOCHS * math.ceil(len(train) / BS); sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=1e-5, total_steps=steps, pct_start=0.1)
pool = cf.ThreadPoolExecutor(16)
def evaluate():
    model.eval(); tot, n = 0.0, 0; kdt.clear()
    for k in range(0, len(val), BS):
        rs = val[k:k + BS]
        for p in parts(rs, list(pool.map(load, rs))):
            b = batch([r for r, _ in p], [w for _, w in p])
            if not b: continue
            with torch.no_grad(), torch.autocast('cuda', dtype=torch.float16):
                out = model(**b[0], labels=b[1])
            tot += float(out.loss); n += 1
            if b[2]: kdt.append(float(kd_loss(b[2])))
    model.train(); return tot / max(1, n)
# every row's labels tokenized once before the GPU work (run 4 died on one open-set row at the smoke step)
def lab_ok(r):
    try:
        if 'ph' in r: ph, sf = r['ph'].replace(' ', ''), [SifaOutput(**d) for d in r['sf']]
        else: ref = (QDAT_REF if r.get('qdat') else ref_of(r['s'], r['a']))[1]; ph, sf = ref.phonemes, ref.sifat
        tok.tokenize([ph], [sf], to_dict=True, padding=True, return_tensors='pt'); return True
    except Exception: return False
_n0 = len(train); train = [r for r in train if lab_ok(r)]; log('labels ok', len(train), 'of', _n0)
# smoke: one forward + backward on the longest clips with the real model and precision, so a crash shows in minutes
_long = sorted(train, key=lambda r: -(r.get('sec') or (len(r['w']) / 16000 if r.get('w') is not None else 0)))[:BS]
model.train(); torch.cuda.reset_peak_memory_stats(); assert grad_step(_long, list(map(load, _long)), apply=False) is not None, 'smoke gave no loss'
log('smoke ok', torch.cuda.max_memory_allocated() // 2**20, 'MB'); scaler = torch.cuda.amp.GradScaler()
kdt = []
EVAL_EVERY, PATIENCE = 250, 3
best = {'loss': float('inf'), 'state': None, 'step': 0}; worse = 0
def keep_if_best(v):
    global worse
    if v < best['loss'] - 1e-4:
        best.update(loss=v, step=step, state={k: t.detach().cpu().clone() for k, t in model.state_dict().items() if t.requires_grad or 'lm_head' in k or '.layers.' in k})
        best['kd'] = {k: t.detach().cpu().clone() for k, t in kd.state_dict().items()}; worse = 0
    else: worse += 1
    return worse >= PATIENCE
v0 = evaluate(); step = 0; keep_if_best(v0)
log('val loss before', round(v0, 4), 'kd', round(sum(kdt) / max(1, len(kdt)), 4), round(time.time() - T0))
model.train(); step = 0; nxt = pool.submit(lambda rs: list(map(load, rs)), train[0:BS])
for ep in range(EPOCHS):
    for k in range(0, len(train), BS):
        rs = train[k:k + BS]; waves = nxt.result()
        if k + BS < len(train): nxt = pool.submit(lambda rs: list(map(load, rs)), train[k + BS:k + 2 * BS])
        try: g = grad_step(rs, waves)
        except torch.cuda.OutOfMemoryError:
            opt.zero_grad(); torch.cuda.empty_cache(); log('oom', k); continue
        except Exception as e: opt.zero_grad(); log('batch skip', k, repr(e)[:150]); continue
        if g is None: continue
        sched.step(); step += 1; loss, lk = g
        if step % 50 == 0: log('step', step, steps, 'loss', round(loss, 4), 'kd', round(lk, 4), 'peak', torch.cuda.max_memory_allocated() // 2**20, round(time.time() - T0))
        if step and step % EVAL_EVERY == 0:
            v = evaluate(); stop = keep_if_best(v)
            log('val', step, round(v, 4), 'kd', round(sum(kdt) / max(1, len(kdt)), 4), 'best', round(best['loss'], 4), best['step'])
            if stop: log('early stop'); break
        if time.time() - T0 > 9.5 * 3600: log('time limit'); break
v = evaluate(); keep_if_best(v)
if best['state'] and best['step'] != step:
    model.load_state_dict(best['state'], strict=False); kd.load_state_dict(best['kd']); log('restored best', best['step'], round(best['loss'], 4))
log('val loss after', round(evaluate(), 4), 'kd', round(sum(kdt) / max(1, len(kdt)), 4), round(time.time() - T0))
model.eval(); run_exam(mu, ex, 'new')
# the head as our model: our own check() on Marwan's tagged clips, from our model and from the head
class LP:
    def __init__(self, f): self.f = f
    def logp(self, a): return self.f(a)
def head_lp(a):
    with torch.no_grad():
        f = proc([a], sampling_rate=16000, return_tensors='pt'); model(**{k: v.to(dev) for k, v in f.items()})
        return torch.log_softmax(kd(hid['h'].float()), -1)[0].cpu().numpy()
if TEACH:
    kdx = []
    for it in ex.get('tags', []):
        try:
            words = [w for w in QTEXT[it['s'] - 1][it['a'] - 1].split(' ') if w]
            pcm = (np.clip(it['w'], -1, 1) * 32767).astype('<i2').tobytes()
            kdx.append({'i': it['i'], 'ours': HK.check(LP(teach), pcm, words), 'head': HK.check(LP(head_lp), pcm, words)})
        except Exception as e: kdx.append({'i': it['i'], 'fail': str(e)[:200]})
    json.dump(kdx, open(f'{W}/exam_tags_kd.json', 'w'), ensure_ascii=False); log('kd exam', len(kdx))
    torch.save(kd.state_dict(), W + '/kd_head.pt')
# the server runs int8 on CPU: the same exam on the int8 copy, so a gain that int8 loses is seen before it ships
try:
    q = torch.quantization.quantize_dynamic(model.float().cpu(), {torch.nn.Linear}, dtype=torch.qint8)
    mu.model, mu.device, mu.dtype = q, 'cpu', torch.float32
    run_exam(mu, {'tags': ex.get('tags', [])}, 'new_int8')
except Exception: traceback.print_exc()
model.half().save_pretrained(W + '/mu_ft'); log('saved', round(time.time() - T0))
