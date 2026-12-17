# 17 Dec (Marwan: "3 to 5 models on the same par"): other public Quran speech models, raw (no ayah given to decode),
# on the tagged clips. Per clip: Muaalem (obadx/muaalem-model-v3_2, QML-1.0: phonemes + sifat, and its own error
# explainer against the Hafs phonetic script), Whisper-small with tashkeel (NightPrince), wav2vec2 Quran phonetics
# (TBOGamer22). Free GitHub runners only.  python tag/multi.py part nparts rows.json out.json
import time, sys, json, subprocess, tempfile, os, urllib.request, dataclasses, traceback
import numpy as np, torch
part, nparts, rowsf, outf = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3], sys.argv[4]
torch.set_num_threads(4)
from quran_transcript import Aya, MoshafAttributes, quran_phonetizer, explain_error
from quran_muaalem import Muaalem
from transformers import pipeline, AutoProcessor, AutoModelForCTC
MOSHAF = MoshafAttributes(rewaya='hafs', madd_monfasel_len=4, madd_mottasel_len=4, madd_mottasel_waqf=4, madd_aared_len=4)
mu = Muaalem(device='cpu')
wh = pipeline('automatic-speech-recognition', model='NightPrince/whisper-small-quran-tashkeel', device='cpu')
pp = AutoProcessor.from_pretrained('TBOGamer22/wav2vec2-quran-phonetics'); pm = AutoModelForCTC.from_pretrained('TBOGamer22/wav2vec2-quran-phonetics').eval()
def wav(f):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()
def js(o):
    return json.loads(json.dumps(dataclasses.asdict(o) if dataclasses.is_dataclass(o) else o, ensure_ascii=False, default=str))
rows = json.load(open(rowsf))[part::nparts]
out = []
for n, r in enumerate(rows):
    f = tempfile.mktemp(suffix='.mp3')
    try:
        urllib.request.urlretrieve(r['url'], f); a = wav(f); os.remove(f)
        res = {'i': r['i']}
        uth = Aya(r['s'], r['a']).get().uthmani; res['uthmani'] = uth
        ref = quran_phonetizer(uth, MOSHAF, remove_spaces=True, sura_idx=r['s'])
        t0 = time.time(); o = mu([a], [ref], sampling_rate=16000)[0]; res['mu_ms'] = round((time.time() - t0) * 1000); res['sec'] = round(len(a) / 16000, 2)
        res['mu_ph'] = o.phonemes.text; res['ref_ph'] = ref.phonemes
        res['mu_err'] = [js(e) for e in explain_error(uthmani_text=uth, ref_ph_text=ref.phonemes, predicted_ph_text=o.phonemes.text, mappings=ref.mappings)]
        res['mu_sifat'] = [js(s) for s in o.sifat]
        res['ref_sifat'] = [js(s) for s in ref.sifat]
        res['wh'] = wh({'raw': a, 'sampling_rate': 16000}, generate_kwargs={'language': 'ar', 'task': 'transcribe'})['text']
        with torch.no_grad():
            lg = pm(pp(a, sampling_rate=16000, return_tensors='pt').input_values).logits
        res['tb'] = pp.batch_decode(lg.argmax(-1))[0]
        out.append(res)
    except Exception as e:
        traceback.print_exc(); out.append({'i': r['i'], 'err': str(e)})
    if n % 20 == 0: print(part, n, len(rows), flush=True)
json.dump(out, open(outf, 'w'), ensure_ascii=False)
