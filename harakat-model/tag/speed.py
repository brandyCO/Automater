# Full vs 4-bit on the same machine (16 Dec, for the Cloud Run plan): load time (≈ cold start's model part), memory,
# and seconds of work per second of recitation, 4 threads, the first 80 tagged clips, one model at a time.
import sys, time, json, glob, resource, subprocess
import numpy as np
sys.path.insert(0, '.')
from acc import H
def wav(f):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)
path, clips, out = sys.argv[1], sys.argv[2], sys.argv[3]
xs = [wav(f) for f in sorted(glob.glob(clips + '/clips/*.mp3'), key=lambda p: int(p.rsplit('/', 1)[1].split('.')[0]))[:80]]
t0 = time.time(); M = H.Model(path, threads=4); load = time.time() - t0
M.logp(xs[0])
t0 = time.time(); audio = 0
for x in xs: M.logp(x); audio += len(x) / 16000
work = time.time() - t0
r = {'model': path, 'load_s': round(load, 2), 'rt': round(work / audio, 3), 'audio_s': round(audio, 1), 'peak_mb': resource.getrusage(resource.RUSAGE_SELF).ru_maxrss // 1024}
print(r); json.dump(r, open(out, 'w'))
