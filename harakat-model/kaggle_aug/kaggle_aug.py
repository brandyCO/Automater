# 24 Dec (Marwan: "can you make mistakes in audio recordings ... so you can train with them", then "yes to both"):
# a TRIAL fine-tune of Muaalem (obadx/muaalem-model-v3_2, QML-1.0) on mistakes made by editing correct recitations:
# a madd cut short, a ghunnah cut short, a shadda read without its weight. The labels are Muaalem's own phonetic script
# with that group shortened (اااا -> اا, نننن -> نن, ںںں -> ں, لل -> ل). The same cut-and-rejoin is made, 5-10 ms out,
# on correct clips (controls), and room echo / noise goes on every kind of clip, so only the mistake itself can be learned.
# All editing happens in memory in this PRIVATE kernel: no altered recitation is saved, published or played anywhere.
# Audio: Tarteel tlog clips our checks agree are right (CC BY 4.0, (c) Tarteel), Surah Al-Ikhlas right clips (CC BY 4.0),
# QDAT (MIT), qdat_bench real mistakes (Apache 2.0, as labelled). Reciter recordings we use elsewhere carry no training licence.
# Before training it MEASURES: do the edits read as mistakes to the original model, and do the control joins stay clean
# (stops if joins alone add > 3 % word flags). Exams: Marwan's own tagged real mistakes (never trained on) and the open sets.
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
tok = mu.multi_level_tokenizer; proc = mu.processor; model = mu.model.float(); mu.model, mu.dtype = model, torch.float32
# ======== edited mistakes (Marwan 24 Dec, "yes to both"): madd cut short, ghunnah cut short, shadda without its weight.
# Made in memory inside this private kernel only: no altered recitation is written to disk or leaves it (the workflow
# fetches only json/log/csv). Correct clips are also cut and rejoined with no change to the recitation (controls), so a
# join alone never means "wrong", and every kind of clip gets the same room noise.
from dataclasses import asdict as _ad
from quran_transcript import alphabet as _alph
_P = _ad(_alph.phonetics); PH_OK = set(_P.values())
MADD = {_P['alif'], _P['yaa_madd'], _P['waw_madd']}
NASAL = {_P['noon'], _P['meem']}; HIDDEN = {_P['noon_mokhfah'], _P['meem_mokhfah']}
MARKS = {_P['fatha'], _P['dama'], _P['kasra'], _P['fatha_momala'], _P['dama_mokhtalasa'], _P['qlqla'], _P['sakt']}
KINDS = ('madd', 'ghunnah', 'shadda')
def plan_group(g):
    """(kind, core letter, length now, length after the mistake, marks after) for one sifat group, or None."""
    core = ''.join(c for c in g if c not in MARKS); rest = ''.join(c for c in g if c in MARKS)
    if not core or len(set(core)) != 1 or not g.startswith(core): return None
    c, n = core[0], len(core)
    if c in MADD and n >= 2: return ('madd', c, n, 2 if n >= 4 else 1, rest)
    if c in NASAL and n >= 4: return ('ghunnah', c, n, 2, rest)      # noon / meem with shadda: the ghunnah is the extra length
    if c in HIDDEN and n >= 3: return ('ghunnah', c, n, 1, rest)     # ikhfa
    if c not in MADD | NASAL | HIDDEN and n == 2: return ('shadda', c, n, 1, rest)
    return None
def ref_for(r):
    return (QDAT_REF if r.get('qdat') else ref_of(r['s'], r['a']))[1]
def ctc_viterbi(lp, ids, blank=0):
    """Best CTC path of ids through lp [T, V] (numpy log-probs): (first frame, last frame) per id, or None."""
    T, N = lp.shape[0], len(ids); S = 2 * N + 1
    if T < N: return None
    lab = np.full(S, blank); lab[1::2] = ids
    em = lp[:, lab]; NEG = -1e9
    dp = np.full(S, NEG); dp[0] = em[0, 0]; dp[1] = em[0, 1]; bp = np.zeros((T, S), np.int8)
    skip = np.zeros(S, bool); skip[3::2] = lab[3::2] != lab[1:-2:2]
    for t in range(1, T):
        a = dp; b = np.concatenate([[NEG], dp[:-1]]); c = np.where(skip, np.concatenate([[NEG, NEG], dp[:-2]]), NEG)
        st = np.stack([a, b, c]); k = st.argmax(0); dp = st[k, np.arange(S)] + em[t]; bp[t] = k
    s = S - 1 if dp[S - 1] >= dp[S - 2] else S - 2; path = np.zeros(T, int)
    for t in range(T - 1, -1, -1): path[t] = s; s -= bp[t, s]
    span = [[None, None] for _ in range(N)]
    for t, s in enumerate(path):
        if s % 2: j = s // 2; span[j][0] = t if span[j][0] is None else span[j][0]; span[j][1] = t
    return span if all(x[0] is not None for x in span) else None
def candidates(r, w):
    """Every group of this clip that can carry a trial mistake, with its sample span (base model alignment)."""
    try:
        ref = ref_for(r); ph = ref.phonemes; sf = ref.sifat
        if ''.join(x.phonemes for x in sf) != ph: return []
        ids = tok.tokenize([ph], [sf], to_dict=True)['input_ids']['phonemes'][0]
        if len(ids) != len(ph): return []
        with torch.no_grad(), torch.autocast('cuda', dtype=torch.float16):
            f = proc([w], sampling_rate=16000, return_tensors='pt'); lg = model(**{k: v.to(dev) for k, v in f.items()}).logits['phonemes'][0]
        lp = torch.log_softmax(lg.float(), -1).cpu().numpy(); span = ctc_viterbi(lp, list(ids))
        if not span: return []
        spf = len(w) / lp.shape[0]; out = []; pos = 0
        for gi, x in enumerate(sf):
            pl = plan_group(x.phonemes)
            if pl:
                n = pl[2]; s0 = int(span[pos][0] * spf); s1 = int((span[pos + n - 1][1] + 1) * spf)
                if s1 - s0 >= int(0.06 * 16000): out.append((pl[0], gi, pos, s0, s1))
            pos += len(x.phonemes)
        return out
    except Exception as e:
        log('align skip', repr(e)[:120]); return []
def _zc(w, i, lim=80):
    """Nearest rising zero crossing to i (within lim samples), so a join starts in phase."""
    lo, hi = max(1, i - lim), min(len(w) - 1, i + lim); seg = w[lo:hi]
    z = np.where((seg[:-1] <= 0) & (seg[1:] > 0))[0]
    return lo + int(z[np.abs(z + lo - i).argmin()]) if len(z) else i
def cut(w, a, b, xf=160):
    """w without samples a..b, joined with a 10 ms crossfade at zero crossings."""
    a, b = _zc(w, a), _zc(w, b)
    if b - a < 8 or a < xf or b + xf > len(w): return None
    t = np.linspace(0, 1, xf, dtype=np.float32)
    return np.concatenate([w[:a], w[a:a + xf] * (1 - t) + w[b:b + xf] * t, w[b + xf:]]).astype(np.float32)
def make_mistake(r, w, c):
    """(audio, phonemes, sifat) with candidate c's group shortened as the mistake says."""
    kind, gi, pos, s0, s1 = c; ref = ref_for(r); sf = list(ref.sifat); g = sf[gi].phonemes
    _, ch, n, m, rest = plan_group(g); keep = m / n; L = s1 - s0; drop = int(L * (1 - keep))
    mid = s0 + L // 2; y = cut(w, mid - drop // 2, mid + drop - drop // 2)
    if y is None: return None
    sf[gi] = sf[gi].model_copy(update={'phonemes': ch * m + rest})
    return y, ''.join(x.phonemes for x in sf), sf
def make_control(r, w, c, rng):
    """(audio, phonemes, sifat): the same kind of join in the same kind of place, 5-10 ms out, recitation unchanged."""
    kind, gi, pos, s0, s1 = c; ref = ref_for(r); mid = (s0 + s1) // 2; d = int(rng.integers(80, 161))
    y = cut(w, mid - d // 2, mid + d - d // 2)
    return None if y is None else (y, ref.phonemes, list(ref.sifat))
def room(w, rng):
    """Phone-room conditions on any clip: a small room's echo (30 %) and background noise at 15-35 dB SNR (50 %)."""
    w = w.astype(np.float32)
    if rng.random() < 0.3:
        rt = rng.uniform(0.15, 0.5); n = int(0.3 * 16000); ir = rng.standard_normal(n).astype(np.float32) * np.exp(-6.9 * np.arange(n) / (rt * 16000)).astype(np.float32)
        ir[0] = 1.0; wet = np.convolve(w, ir / np.abs(ir).sum() * 4)[:len(w)]; w = 0.7 * w + 0.3 * wet
    if rng.random() < 0.5:
        nz = np.fft.irfft(np.fft.rfft(rng.standard_normal(len(w))) / np.maximum(1, np.sqrt(np.arange(len(w) // 2 + 1))), len(w)).astype(np.float32)
        snr = rng.uniform(15, 35); p = (w ** 2).mean() + 1e-9; w = w + nz * np.sqrt(p / (10 ** (snr / 10)) / ((nz ** 2).mean() + 1e-12))
    pk = np.abs(w).max(); return (w / pk * 0.9 if pk > 1 else w).astype(np.float32)
P_MISTAKE, P_CONTROL = 0.45, 0.25
def variant(r, w, rng):
    """One training example from row r: a mistake (45 %), a control join (25 %) or the clip as it is, then room noise."""
    cs = CAND.get(id(r)) or []; out = None
    if cs:
        u = rng.random()
        if u < P_MISTAKE: out = make_mistake(r, w, cs[int(rng.integers(len(cs)))])
        elif u < P_MISTAKE + P_CONTROL: out = make_control(r, w, cs[int(rng.integers(len(cs)))], rng)
    if out is None:
        ref = ref_for(r); out = (w, ref.phonemes, list(ref.sifat))
    return (room(out[0], rng),) + out[1:]
RNG = np.random.default_rng(7)
def batch(rs, waves, rng=None):
    ws, phs, sfs = [], [], []
    for r, w in zip(rs, waves):
        if w is None: continue
        w = np.asarray(w, dtype=np.float32).reshape(-1)
        if len(w) < 8000 or len(w) > 20 * 16000: continue
        if 'ph' in r:  # qdat_bench: a hafiz's labels of what was really said (real mistakes)
            try: sf = [SifaOutput(**d) for d in r['sf']]
            except Exception: continue
            ph = r['ph'].replace(' ', '')
            if not set(ph) <= PH_OK: continue
            ws.append(room(w, rng or RNG)); phs.append(ph); sfs.append(sf); continue
        y, ph, sf = variant(r, w, rng or RNG); ws.append(y); phs.append(ph); sfs.append(sf)
    if not ws: return None
    f = proc(ws, sampling_rate=16000, return_tensors='pt', padding=True)
    lab = tok.tokenize(phs, sfs, to_dict=True, padding=True, return_tensors='pt')
    labels = {lv: ids.masked_fill(lab['attention_mask'][lv] == 0, -100).to(dev) for lv, ids in lab['input_ids'].items()}
    return {k: v.to(dev) for k, v in f.items()}, labels
pool = cf.ThreadPoolExecutor(16)
# ---- align every clip once with the original model: where each madd / ghunnah / shadda sits in the audio
model.eval(); CAND = {}; WAV = {}
def _get(r):
    if id(r) not in WAV: WAV[id(r)] = load(r)
    return WAV[id(r)]
rows_c = [r for r in train + val if 'ph' not in r]
for k in range(0, len(rows_c), 32):
    ch = rows_c[k:k + 32]; wv = list(pool.map(_get, ch))
    for r, w in zip(ch, wv):
        if w is not None and 8000 <= len(w) <= 20 * 16000: CAND[id(r)] = candidates(r, np.asarray(w, np.float32))
_kc = {kk: sum(c[0] == kk for v in CAND.values() for c in v) for kk in KINDS}
if not any(_kc.values()): log('STOP: no place for an edit was found (alignment or tokenizer mismatch)'); sys.exit(1)
log('aligned', len(CAND), 'clips; places', _kc, 'clips with none', sum(not v for v in CAND.values()), round(time.time() - T0))
def load(r, _l=load):  # aligned audio is kept in memory, no second download
    return WAV.get(id(r)) if id(r) in WAV else _l(r)
# ---- MEASURE before training: do the edits read as mistakes to the original model, and are the joins clean?
def errs_by_word(uth, ref, text):
    try: es = explain_error(uthmani_text=uth, ref_ph_text=ref.phonemes, predicted_ph_text=text, mappings=ref.mappings)
    except Exception: return None
    st = []; p = 0; us = uth.split(' ')
    for x in us: st.append(p); p += len(x) + 1
    out = set()
    for e in es:
        e = js(e)
        if e['speech_error_type'] not in ('replace', 'insert'): continue
        a, b = e['uthmani_pos']
        for j, s0 in enumerate(st):
            if s0 < max(b, a + 1) and a < s0 + len(us[j]): out.add(j)
    return out
SPACED = {}
def ph_word(r, pos):
    """The uthmani word holding phoneme position pos. The phonetizer's mappings (one span per uthmani letter) count
    word spaces, the phoneme labels do not: pos is moved onto the spaced string first."""
    key = 'q' if r.get('qdat') else (r['s'], r['a']); uth, ref = (QDAT_REF if r.get('qdat') else ref_of(r['s'], r['a']))
    if key not in SPACED:
        sp = quran_phonetizer(uth, MOSHAF, remove_spaces=False, sura_idx=5 if r.get('qdat') else r['s']).phonemes
        SPACED[key] = [i for i, c in enumerate(sp) if c != ' '] if sp.replace(' ', '') == ref.phonemes else None
    idx = SPACED[key]
    if not idx or pos >= len(idx): return None
    p = idx[pos]; best = None
    for i, m in enumerate(ref.mappings):  # the span holding p, else the last letter starting before it (madd fills gaps)
        if m.deleted or m.start > p: continue
        if m.start <= p < m.end: return uth[:i].count(' ')
        if best is None or m.start >= ref.mappings[best].start: best = i
    return None if best is None else uth[:best].count(' ')
def hear(ws, refs):
    with torch.no_grad(): return [o.phonemes.text for o in mu(ws, refs, sampling_rate=16000)]
def measure(tag, rows, n=300):
    model.eval(); rng = np.random.default_rng(11); res = {k: [0, 0] for k in KINDS}; ctl = [0, 0, 0, 0]; one = []
    for r in [r for r in rows if r.get('i') is not None and CAND.get(id(r))][:n]:
        try:
            w = np.asarray(WAV[id(r)], np.float32); uth, ref = ref_of(r['s'], r['a']); cs = CAND[id(r)]
            base = hear([w], [ref])[0]; e0 = errs_by_word(uth, ref, base)
            if e0 is None: continue
            c = cs[int(rng.integers(len(cs)))]; ct = make_control(r, w, c, rng)
            if ct:
                t = hear([ct[0]], [ref])[0]; e1 = errs_by_word(uth, ref, t) or set(); nw = len(uth.split(' '))
                ctl[0] += 1; ctl[1] += t != base; ctl[2] += len(e1 - e0); ctl[3] += nw
            for kd_ in KINDS:
                ks = [c for c in cs if c[0] == kd_]
                if not ks: continue
                c = ks[int(rng.integers(len(ks)))]; mk = make_mistake(r, w, c); wi = ph_word(r, c[2])
                if not mk or wi is None or wi in e0: continue
                e2 = errs_by_word(uth, ref, hear([mk[0]], [ref])[0]) or set(); res[kd_][0] += wi in e2; res[kd_][1] += 1
                one.append({'i': r['i'], 'kind': kd_, 'word': wi, 'caught': wi in e2, 'ms_cut': round((c[4] - c[3]) * (1 - plan_group(ref.sifat[c[1]].phonemes)[3] / plan_group(ref.sifat[c[1]].phonemes)[2]) / 16)})
        except Exception as e: log('measure skip', repr(e)[:120])
    out = {'caught': {k: v for k, v in res.items()}, 'control_clips': ctl[0], 'control_text_changed': ctl[1], 'control_new_word_flags': ctl[2], 'control_words': ctl[3], 'items': one}
    json.dump(out, open(f'{W}/measure_{tag}.json', 'w'), ensure_ascii=False)
    log('measure', tag, {k: f'{a}/{b}' for k, (a, b) in res.items()}, 'controls', ctl[0], 'text changed', ctl[1], 'new word flags', f'{ctl[2]}/{ctl[3]}', round(time.time() - T0))
    return out
M0 = measure('base_val', val, 1000); M1 = measure('base_train', train, 200)  # same seed later on val with the tuned model
GATE = (M0['control_new_word_flags'] + M1['control_new_word_flags']) / max(1, M0['control_words'] + M1['control_words'])
if GATE > 0.03:
    log('STOP: control joins alone add', round(100 * GATE, 1), '% word flags; the joins are audible, no training'); sys.exit(0)
# ---- training: top half of the encoder + heads, as step 1, now on mistakes + controls + clean
for p in model.parameters(): p.requires_grad = False
layers = model.wav2vec2_bert.encoder.layers; nl = len(layers); TRAIN_FROM = nl // 2
for l in layers[TRAIN_FROM:]:
    for p in l.parameters(): p.requires_grad = True
for p in model.level_to_lm_head.parameters(): p.requires_grad = True
params = [p for p in model.parameters() if p.requires_grad]
log('layers', nl, 'training from', TRAIN_FROM, 'params', sum(p.numel() for p in params))
opt = torch.optim.AdamW(params, lr=1e-5, weight_decay=0.01); scaler = torch.cuda.amp.GradScaler()
BS, EPOCHS, PART_SEC = 8, 2, 45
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
    ps = parts(rs, waves); tot = sum(len(p) for p in ps); loss_sum = 0.0; done = 0
    for p in ps:
        b = batch([r for r, _ in p], [w for _, w in p])
        if not b: continue
        with torch.autocast('cuda', dtype=torch.float16): out = model(**b[0], labels=b[1])
        loss = out.loss * (len(p) / tot)
        if not torch.isfinite(loss): opt.zero_grad(); return None
        scaler.scale(loss).backward(); loss_sum += float(loss); done += 1; del out, loss, b
    if not done: return None
    scaler.unscale_(opt); torch.nn.utils.clip_grad_norm_(params, 1.0)
    if apply: scaler.step(opt); scaler.update()
    opt.zero_grad(); return loss_sum
steps = EPOCHS * math.ceil(len(train) / BS); sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=1e-5, total_steps=steps, pct_start=0.1)
def evaluate():
    """Val loss on the held-out clips with a fixed mix of mistakes, controls and clean (same every time)."""
    model.eval(); tot, n = 0.0, 0; rng = np.random.default_rng(5)
    for k in range(0, len(val), BS):
        rs = val[k:k + BS]
        for p in parts(rs, [load(r) for r in rs]):
            b = batch([r for r, _ in p], [w for _, w in p], rng)
            if not b: continue
            with torch.no_grad(), torch.autocast('cuda', dtype=torch.float16): out = model(**b[0], labels=b[1])
            tot += float(out.loss); n += 1
    model.train(); return tot / max(1, n)
# every row's labels, and an edited label per row, tokenized once before the GPU work
def lab_ok(r):
    try:
        if 'ph' in r: ph, sf = r['ph'].replace(' ', ''), [SifaOutput(**d) for d in r['sf']]
        else:
            ref = ref_for(r); ph, sf = ref.phonemes, list(ref.sifat)
            for c in (CAND.get(id(r)) or [])[:3]:
                _, ch, n, m, rest = plan_group(sf[c[1]].phonemes); s2 = list(sf); s2[c[1]] = s2[c[1]].model_copy(update={'phonemes': ch * m + rest})
                tok.tokenize([''.join(x.phonemes for x in s2)], [s2], to_dict=True, padding=True, return_tensors='pt')
        tok.tokenize([ph], [sf], to_dict=True, padding=True, return_tensors='pt'); return True
    except Exception: return False
_n0 = len(train); train = [r for r in train if lab_ok(r)]; log('labels ok', len(train), 'of', _n0)
# smoke: the 8 longest clips, edits on, real model and precision
_long = sorted(train, key=lambda r: -len(load(r) if load(r) is not None else []))[:BS]
model.train(); torch.cuda.reset_peak_memory_stats(); assert grad_step(_long, [load(r) for r in _long], apply=False) is not None, 'smoke gave no loss'
log('smoke ok', torch.cuda.max_memory_allocated() // 2**20, 'MB'); scaler = torch.cuda.amp.GradScaler()
EVAL_EVERY, PATIENCE = 250, 3
best = {'loss': float('inf'), 'state': None, 'step': 0}; worse = 0
def keep_if_best(v):
    global worse
    if v < best['loss'] - 1e-4:
        best.update(loss=v, step=step, state={k: t.detach().cpu().clone() for k, t in model.state_dict().items() if '.layers.' in k or 'lm_head' in k}); worse = 0
    else: worse += 1
    return worse >= PATIENCE
step = 0; v0 = evaluate(); keep_if_best(v0); log('val loss before', round(v0, 4), round(time.time() - T0))
model.train(); stop = False
for ep in range(EPOCHS):
    order = list(train); random.Random(100 + ep).shuffle(order)
    nxt = pool.submit(lambda rs: [load(r) for r in rs], order[0:BS])
    for k in range(0, len(order), BS):
        rs = order[k:k + BS]; waves = nxt.result()
        if k + BS < len(order): nxt = pool.submit(lambda rs: [load(r) for r in rs], order[k + BS:k + 2 * BS])
        try: g = grad_step(rs, waves)
        except torch.cuda.OutOfMemoryError: opt.zero_grad(); torch.cuda.empty_cache(); log('oom', k); continue
        except Exception as e: opt.zero_grad(); log('batch skip', k, repr(e)[:150]); continue
        if g is None: continue
        sched.step(); step += 1
        if step % 50 == 0: log('step', step, steps, 'loss', round(g, 4), 'peak', torch.cuda.max_memory_allocated() // 2**20, round(time.time() - T0))
        if step % EVAL_EVERY == 0:
            v = evaluate(); stop = keep_if_best(v); log('val', step, round(v, 4), 'best', round(best['loss'], 4), best['step'])
            if stop: log('early stop'); break
        if time.time() - T0 > 9.5 * 3600: log('time limit'); stop = True; break
    if stop: break
v = evaluate(); keep_if_best(v)
if best['state'] and best['step'] != step: model.load_state_dict(best['state'], strict=False); log('restored best', best['step'], round(best['loss'], 4))
log('val loss after', round(evaluate(), 4), round(time.time() - T0))
model.eval(); measure('aug_val', val, 1000)  # the same held-out clips and picks as base_val, tuned model
run_exam(mu, ex, 'aug')
try:
    q = torch.quantization.quantize_dynamic(model.float().cpu(), {torch.nn.Linear}, dtype=torch.qint8)
    mu.model, mu.device, mu.dtype = q, 'cpu', torch.float32
    run_exam(mu, {'tags': ex.get('tags', [])}, 'aug_int8')
except Exception: traceback.print_exc()
model.half().save_pretrained(W + '/mu_aug'); log('saved (private kernel output only)', round(time.time() - T0))
