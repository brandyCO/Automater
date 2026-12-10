# Exports the FULL (fp32, unquantised) Quran harakat model to ONNX for the on-phone test, then checks that the
# ONNX copy gives the same text as PyTorch on a real recitation (Alafasy 1:2 and 2:255).
import sys, json, subprocess, numpy as np, torch, onnxruntime as ort
from transformers import Wav2Vec2ForCTC
MID = "rabah2026/wav2vec2-large-xlsr-53-arabic-quran-v_final"
out = sys.argv[1]
m = Wav2Vec2ForCTC.from_pretrained(MID).eval()
x = torch.randn(1, 16000 * 4)
torch.onnx.export(m, (x,), out, input_names=["input_values"], output_names=["logits"],
                  dynamic_axes={"input_values": {1: "n"}, "logits": {1: "t"}}, opset_version=17, dynamo=False)
vocab = json.load(open(sys.argv[2], encoding="utf-8")); inv = {v: k for k, v in vocab.items()}
def dec(ids):
    s, p = [], -1
    for i in ids:
        if i != p and i > 4: s.append(inv[i])
        elif i != p and i == 4: s.append(" ")
        p = i
    return "".join(s).strip()
so = ort.InferenceSession(out, providers=["CPUExecutionProvider"])
for a in ["001002", "002255"]:
    subprocess.run(["curl", "-sL", "-o", f"/tmp/{a}.mp3", f"https://everyayah.com/data/Alafasy_128kbps/{a}.mp3"], check=True)
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f"/tmp/{a}.mp3", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    w = np.frombuffer(pcm, np.float32); w = (w - w.mean()) / np.sqrt(w.var() + 1e-7)
    with torch.no_grad(): t = m(torch.from_numpy(w)[None]).logits[0].numpy()
    o = so.run(None, {"input_values": w[None]})[0][0]
    print(a, "max diff", float(np.abs(t - o).max()))
    print(" torch:", dec(t.argmax(-1))); print(" onnx: ", dec(o.argmax(-1)))
    assert dec(t.argmax(-1)) == dec(o.argmax(-1))
