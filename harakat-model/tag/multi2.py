# 17 Dec (Marwan): Muaalem with a confidence per predicted sound (to set a threshold like ours) and its speed,
# full fp32 vs dynamic int8, 4 threads vs 2. Free GitHub runners.  python tag/multi2.py part nparts rows.json out.json
import time, sys, json, subprocess, tempfile, os, urllib.request, dataclasses, traceback
import numpy as np, torch
part, nparts, rowsf, outf = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3], sys.argv[4]
from quran_transcript import Aya, MoshafAttributes, quran_phonetizer, explain_error
from quran_muaalem import Muaalem
MOSHAF = MoshafAttributes(rewaya='hafs', madd_monfasel_len=4, madd_mottasel_len=4, madd_mottasel_waqf=4, madd_aared_len=4)
mu = Muaalem(device='cpu')
q8 = Muaalem(device='cpu'); q8.model = torch.quantization.quantize_dynamic(q8.model, {torch.nn.Linear}, dtype=torch.qint8)
def wav(f):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()
js = lambda o: json.loads(json.dumps(dataclasses.asdict(o), ensure_ascii=False, default=str))
def run(m, a, ref, uth, th):
    torch.set_num_threads(th); t0 = time.time(); o = m([a], [ref], sampling_rate=16000)[0]; ms = round((time.time() - t0) * 1000)
    pr = o.phonemes.probs; pr = pr.tolist() if hasattr(pr, 'tolist') else list(pr)
    return {'ph': o.phonemes.text, 'pr': [round(float(p), 3) for p in pr], 'ms': ms,
            'err': [js(e) for e in explain_error(uthmani_text=uth, ref_ph_text=ref.phonemes, predicted_ph_text=o.phonemes.text, mappings=ref.mappings)],
            'sifat': [{k: (v['text'], round(v['prob'], 3)) if isinstance(v, dict) else v for k, v in js(s).items()} for s in o.sifat]}
rows = json.load(open(rowsf)); seen = set(); rows = [r for r in rows if not (r['i'] in seen or seen.add(r['i']))][part::nparts]
out = []
for n, r in enumerate(rows):
    f = tempfile.mktemp(suffix='.mp3')
    try:
        urllib.request.urlretrieve(r['url'], f); a = wav(f); os.remove(f)
        uth = Aya(r['s'], r['a']).get().uthmani
        ref = quran_phonetizer(uth, MOSHAF, remove_spaces=True, sura_idx=r['s'])
        res = {'i': r['i'], 'sec': round(len(a) / 16000, 2), 'uthmani': uth, 'ref_ph': ref.phonemes,
               'ref_sifat': [{k: (v if not isinstance(v, dict) else v) for k, v in js(s).items()} for s in ref.sifat],
               'fp': run(mu, a, ref, uth, 4), 'q8': run(q8, a, ref, uth, 4)}
        if n < 6: res['fp2'] = run(mu, a, ref, uth, 2)['ms']; res['q82'] = run(q8, a, ref, uth, 2)['ms']
        out.append(res)
    except Exception as e:
        traceback.print_exc(); out.append({'i': r['i'], 'err': str(e)})
    if n % 10 == 0: print(part, n, len(rows), flush=True)
json.dump(out, open(outf, 'w'), ensure_ascii=False)
