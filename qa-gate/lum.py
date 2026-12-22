"""Mean brightness (0-255) of each picture, the status bar and the bottom gesture bar left out (a dim layer lowers it)."""
import sys, json
import numpy as np
from PIL import Image
out = []
for f in sys.argv[1:]:
    try:
        a = np.asarray(Image.open(f).convert('L'), dtype=np.float32); out.append(round(float(a[130:-120].mean()), 1))
    except Exception:
        out.append(None)
print(json.dumps(out))
