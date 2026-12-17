# 17 Dec (Marwan "start step 1"): Muaalem int8 on the 25k clips both of our models call clean (p == 0, wrong-ayah
# clips left out). A clip is kept for fine-tuning only if Muaalem also hears it exactly as the ayah (no error besides
# allowed madd lengths).  python tag/filt25.py part nparts rows.json out.json
import sys, json, subprocess, os, urllib.request, time, traceback
import numpy as np, torch
part, nparts, rowsf, outf = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3], sys.argv[4]
from quran_transcript import Aya, MoshafAttributes, quran_phonetizer, explain_error
from quran_muaalem import Muaalem
MOSHAF = MoshafAttributes(rewaya='hafs', madd_monfasel_len=4, madd_mottasel_len=4, madd_mottasel_waqf=4, madd_aared_len=4)
ALLOWED = {'Aared Madd', 'Monfasel Madd'}
torch.set_num_threads(4)
mu = Muaalem(device='cpu'); mu.model = torch.quantization.quantize_dynamic(mu.model, {torch.nn.Linear}, dtype=torch.qint8)
URL = 'https://raw.githubusercontent.com/brandyCO/Automater/tagger-audio/clips/{}.mp3'
def wav(b):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', '-', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], input=b, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()
def get(i):
    for t in range(5):
        try: return urllib.request.urlopen(URL.format(i), timeout=30).read()
        except Exception:
            time.sleep(2 + 4 * t)
    raise RuntimeError('download')
import dataclasses
def js(o):
    if dataclasses.is_dataclass(o): o = dataclasses.asdict(o)
    elif hasattr(o, 'model_dump'): o = o.model_dump()
    return json.loads(json.dumps(o, ensure_ascii=False, default=str))
def rules(e):
    return {r.get('en') for k in ('ref_tajweed_rules', 'replaced_tajweed_rules', 'missing_tajweed_rules') for r in (e.get(k) or []) if isinstance(r, dict)}
rows = json.load(open(rowsf))[part::nparts]; out = []; t0 = time.time()
for n, r in enumerate(rows):
    try:
        a = wav(get(r['i']))
        uth = Aya(r['s'], r['a']).get().uthmani
        ref = quran_phonetizer(uth, MOSHAF, remove_spaces=True, sura_idx=r['s'])
        o = mu([a], [ref], sampling_rate=16000)[0]
        pr = o.phonemes.probs; pr = [float(p) for p in (pr.tolist() if hasattr(pr, 'tolist') else pr)]
        errs = [js(e) for e in explain_error(uthmani_text=uth, ref_ph_text=ref.phonemes, predicted_ph_text=o.phonemes.text, mappings=ref.mappings)]
        bad = [e for e in errs if not (e['error_type'] == 'tajweed' and (e['predicted_len'] or 0) >= 2 and rules(e) & ALLOWED)]
        out.append({'i': r['i'], 's': r['s'], 'a': r['a'], 'sec': round(len(a) / 16000, 2), 'ok': not bad, 'ne': len(bad),
                    'kinds': sorted({f"{e['error_type']}:{e['speech_error_type']}" for e in bad}),
                    'minp': round(min(pr), 3) if pr else 0, 'meanp': round(sum(pr) / len(pr), 3) if pr else 0,
                    'same': o.phonemes.text == ref.phonemes})
    except Exception as e:
        traceback.print_exc(); out.append({'i': r['i'], 'fail': str(e)[:200]})
    if n % 25 == 0: print(part, n, len(rows), round(time.time() - t0), flush=True)
json.dump(out, open(outf, 'w'), ensure_ascii=False)
