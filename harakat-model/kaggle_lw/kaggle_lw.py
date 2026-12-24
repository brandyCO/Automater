# 24 Dec (Marwan: "The goal is word and letter missing/wrong catching"). MEASURE ONLY, no training: can edited audio
# stand in for real word and letter mistakes? Edits, made in memory in this PRIVATE kernel (no edited audio is saved or
# leaves it; the workflow fetches only json/log/csv), on ordinary people's correct recitations (Tarteel tlog, CC BY 4.0,
# (c) Tarteel) whose text our checks agree on:
#   letter left out (one letter with its haraka), letter swapped for a commonly confused one (the consonant taken from the
#   same speaker's own sound elsewhere in the clip), word left out, word swapped for another word of the same clip.
# Controls: the same splice with the SAME letter from elsewhere in the clip (recitation unchanged), and 5-10 ms joins.
# For each edit: does the original Muaalem flag the edited word, and does it hear the edited text rather than the original?
# Pass for training letters: >= 70 % of letter edits heard as edited, controls adding < 3 % new word flags.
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
ex, extra = {}, []  # measure only: no exams, no open sets
QDAT_REF = None
try:  # qdat: the end of 5:109 from "qalu"; its labels are what each reader really said (phonetic_transcript)
    u = Aya(5, 109).get().uthmani; k = u.index('قَالُوا'); uq = u[k:]
    QDAT_REF = (uq, quran_phonetizer(uq, MOSHAF, remove_spaces=True, sura_idx=5)); log('qdat ref', uq)
except Exception: traceback.print_exc()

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
json.dump({'train': [r.get('i', src(r)) for r in train], 'val': [r.get('i') for r in val], 'by_source': _n}, open(W + '/manifest.json', 'w'))
log('clean', len(clean), 'train', len(train), 'incl. open sets', len(extra), 'val', len(val))
def load(r):
    if 'w' in r: return r['w']
    b = fetch(RAW + f"tagger-audio/clips/{r['i']}.mp3")
    return dec(b) if b else None
tok = mu.multi_level_tokenizer; proc = mu.processor; model = mu.model.float(); mu.model, mu.dtype = model, torch.float32
from dataclasses import asdict as _ad
from quran_transcript import alphabet as _alph
_P = _ad(_alph.phonetics); PH_OK = set(_P.values())
MADD = {_P['alif'], _P['yaa_madd'], _P['waw_madd']}
NASAL = {_P['noon'], _P['meem']}; HIDDEN = {_P['noon_mokhfah'], _P['meem_mokhfah']}
MARKS = {_P['fatha'], _P['dama'], _P['kasra'], _P['fatha_momala'], _P['dama_mokhtalasa'], _P['qlqla'], _P['sakt']}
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
LETTERS = {v for k, v in _P.items() if v not in MADD | MARKS | HIDDEN and k not in ('alif_momala', 'hamza_mosahala')}
_C = lambda *ps: {a: b for p in ps for a, b in (p, p[::-1])}
CONFUSED = _C('حه', 'قك', 'ذز', 'ثس', 'ضد', 'صس', 'طت', 'ظز', 'عء', 'ظذ', 'ضظ', 'غخ', 'ثف')
def groups_of(r, w):
    """Per sifat group: (phonemes, first char frame span, consonant span, whole span) in samples, from the base model's
    CTC alignment, and the uthmani word each group sits in."""
    uth, ref = QDAT_REF if r.get('qdat') else ref_of(r['s'], r['a']); ph = ref.phonemes; sf = ref.sifat
    if ''.join(x.phonemes for x in sf) != ph: return None
    ids = tok.tokenize([ph], [sf], to_dict=True)['input_ids']['phonemes'][0]
    if len(ids) != len(ph): return None
    with torch.no_grad(), torch.autocast('cuda', dtype=torch.float16):
        f = proc([w], sampling_rate=16000, return_tensors='pt'); lg = model(**{k: v.to(dev) for k, v in f.items()}).logits['phonemes'][0]
    lp = torch.log_softmax(lg.float(), -1).cpu().numpy(); span = ctc_viterbi(lp, list(ids))
    if not span: return None
    spf = len(w) / lp.shape[0]; out = []; pos = 0
    # CTC marks each sound with a spike of 1-2 frames, while the sound itself runs from about halfway after the previous
    # spike to halfway before the next one: cut at those midpoints (run 1 swapped only the spikes, 6 % were heard).
    B = [0] + [(span[i - 1][1] + 1 + span[i][0]) / 2 for i in range(1, len(span))] + [lp.shape[0]]
    for x in sf:
        g = x.phonemes; n = len(g); core = 1
        while core < n and g[core] == g[0]: core += 1
        s0 = int(B[pos] * spf); c1 = int(B[pos + core] * spf); s1 = int(B[pos + n] * spf)
        out.append({'g': g, 'pos': pos, 'core': core, 's0': s0, 'c1': c1, 's1': s1, 'w': ph_word(r, pos)})
        pos += n
    for k, o in enumerate(out): o['nx'] = out[k + 1]['s0'] if k + 1 < len(out) else None  # where the next sound starts
    return uth, ref, out
def splice(w, a, b, piece, xf=160):
    """w with a..b replaced by piece, 10 ms crossfades at zero crossings on both sides."""
    a, b = _zc(w, a), _zc(w, b)
    if a < xf or b + xf > len(w) or len(piece) < 2 * xf: return None
    t = np.linspace(0, 1, xf, dtype=np.float32)
    mid = piece.copy(); mid[:xf] = w[a:a + xf] * (1 - t) + piece[:xf] * t; mid[-xf:] = piece[-xf:] * (1 - t) + w[b - xf:b] * t
    return np.concatenate([w[:a], mid, w[b:]]).astype(np.float32)
def edits(r, w, G, rng):
    """Every edit and control this clip allows: (kind, word index, audio, edited phonemes)."""
    uth, ref, gs = G; ph = ref.phonemes; out = []; nw = len(uth.split(' '))
    single = [k for k, o in enumerate(gs) if o['g'][0] in LETTERS and o['core'] == 1 and o['w'] is not None and o['nx']]
    rng.shuffle(single)
    for k in single[:1]:  # letter left out: the letter with its haraka, up to where the next sound starts
        o = gs[k]; y = cut(w, o['s0'], o['nx'])
        if y is not None: out.append(('letter_drop', o['w'], y, ph[:o['pos']] + ph[o['pos'] + len(o['g']):]))
    def swap(k, j, kind):  # the consonant of group k replaced by the consonant of group j (same clip, same speaker)
        o, d = gs[k], gs[j]; y = splice(w, o['s0'], o['c1'], w[d['s0']:d['c1']])
        if y is None: return
        e = ph[:o['pos']] + d['g'][0] + ph[o['pos'] + 1:]
        out.append((kind, o['w'], y, e))
    done = set()
    for k in single:
        c = gs[k]['g'][0]; t = CONFUSED.get(c)
        js_ = [j for j in single if j != k and gs[j]['g'][0] == t and gs[j]['c1'] - gs[j]['s0'] >= 480]
        if t and js_ and 'swap' not in done and gs[k]['c1'] - gs[k]['s0'] >= 480: swap(k, js_[0], 'letter_swap'); done.add('swap')
        js_ = [j for j in single if j != k and gs[j]['g'][0] == c and gs[j]['w'] != gs[k]['w'] and gs[j]['c1'] - gs[j]['s0'] >= 480]
        if js_ and 'same' not in done and gs[k]['c1'] - gs[k]['s0'] >= 480: swap(k, js_[0], 'control_same_letter'); done.add('same')
    if single:  # a 5-10 ms join inside a letter, recitation unchanged
        o = gs[single[0]]; m = (o['s0'] + o['s1']) // 2; d = int(rng.integers(80, 161)); y = cut(w, m - d // 2, m + d - d // 2)
        if y is not None: out.append(('control_join', o['w'], y, ph))
    starts = {}
    for o in gs:
        if o['w'] is not None and o['w'] not in starts: starts[o['w']] = o
    if nw >= 3 and os.environ.get('LW_WORDS', '1') == '1':
        wi = int(rng.integers(1, nw - 1))  # a word in the middle (edges may be cut off in the clip anyway)
        if wi in starts and wi + 1 in starts:
            a, b = starts[wi], starts[wi + 1]; y = cut(w, a['s0'], b['s0'])
            if y is not None: out.append(('word_drop', wi, y, ph[:a['pos']] + ph[b['pos']:]))
            others = [x for x in starts if x not in (wi, wi + 1) and x + 1 in starts and uth.split(' ')[x] != uth.split(' ')[wi]]
            if others:
                x = others[int(rng.integers(len(others)))]; p0, p1 = starts[x], starts[x + 1]
                y = splice(w, a['s0'], b['s0'], w[p0['s0']:p1['s0']])
                if y is not None: out.append(('word_swap', wi, y, ph[:a['pos']] + ph[p0['pos']:p1['pos']] + ph[b['pos']:]))
    return out
def all_errs(uth, ref, text):
    """Uthmani words with any error (replace, insert or delete) between the reference and what was heard."""
    try: es = explain_error(uthmani_text=uth, ref_ph_text=ref.phonemes, predicted_ph_text=text, mappings=ref.mappings)
    except Exception: return None
    st = []; p = 0; us = uth.split(' ')
    for x in us: st.append(p); p += len(x) + 1
    out = set()
    for e in es:
        a, b = js(e)['uthmani_pos']
        for j, s0 in enumerate(st):
            if s0 < max(b, a + 1) and a < s0 + len(us[j]): out.add(j)
    return out
def lev(a, b):
    d = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        prev, d[0] = d[0], i
        for j, cb in enumerate(b, 1): prev, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, prev + (ca != cb))
    return d[-1]
def hear(ws, refs):
    with torch.no_grad(): return [o.phonemes.text for o in mu(ws, refs, sampling_rate=16000)]

os.environ.setdefault('LW_WORDS', '0')  # run 2: words were settled in run 1 (97 % caught), letters only
model.eval(); pool = cf.ThreadPoolExecutor(16); rng = np.random.default_rng(11)
rows = [r for r in val + train if r.get('i') is not None][:int(os.environ.get('LW_N', '700'))]
log('measure rows', len(rows))
KS = ('letter_drop', 'letter_swap', 'word_drop', 'word_swap', 'control_same_letter', 'control_join')
res = {k: {'n': 0, 'flagged': 0, 'heard_edit': 0, 'heard_orig': 0, 'new_flags': 0, 'words': 0} for k in KS}; items = []; smoke = True
for k in range(0, len(rows), 32):
    ch = rows[k:k + 32]
    for r, w in zip(ch, pool.map(load, ch)):
        if w is None: continue
        w = np.asarray(w, np.float32).reshape(-1)
        if not 16000 <= len(w) <= 20 * 16000: continue
        try:
            G = groups_of(r, w)
            if not G: continue
            uth, ref, gs = G; base = hear([w], [ref])[0]; e0 = all_errs(uth, ref, base)
            if e0 is None: continue
            for kind, wi, y, e in edits(r, w, G, rng):
                t = hear([y], [ref])[0]; e1 = all_errs(uth, ref, t) or set(); R = res[kind]; R['n'] += 1
                if kind.startswith('control'):
                    nf = len(e1 - e0); R['new_flags'] += nf; R['words'] += len(uth.split(' ')); R['flagged'] += nf > 0
                    items.append({'i': r['i'], 'kind': kind, 'word': wi, 'new_flags': nf}); continue
                if wi in e0: R['n'] -= 1; continue  # the word was already flagged on the untouched clip
                de, do = lev(t, e), lev(t, ref.phonemes)
                R['flagged'] += wi in e1; R['heard_edit'] += de < do; R['heard_orig'] += do < de
                R['new_flags'] += len(e1 - e0 - {wi}); R['words'] += len(uth.split(' ')) - 1
                items.append({'i': r['i'], 'kind': kind, 'word': wi, 'flagged': wi in e1, 'd_edit': de, 'd_orig': do})
            if smoke: log('smoke ok', r['i'], round(time.time() - T0)); smoke = False
        except Exception as ex_: log('skip', r.get('i'), repr(ex_)[:160])
    log('progress', k + len(ch), {kk: f"{v['flagged']}/{v['n']}" for kk, v in res.items()}, round(time.time() - T0))
pct = lambda a, b: round(100 * a / b, 1) if b else None
summary = {kk: dict(v, flagged_pct=pct(v['flagged'], v['n']), heard_edit_pct=pct(v['heard_edit'], v['n']), new_flag_pct=pct(v['new_flags'], v['words'])) for kk, v in res.items()}
json.dump({'summary': summary, 'items': items}, open(f'{W}/measure_lw2.json', 'w'), ensure_ascii=False)
log('SUMMARY', json.dumps(summary, ensure_ascii=False), round(time.time() - T0))
