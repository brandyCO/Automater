"""The screen's big green button (Continue / Check / Start) in the given band: prints 'x y' of its centre or nothing.
usage: python3 greenbtn.py shot.png [ymin] [ymax] [green|accent|white]"""
import sys
import numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert('RGB'), dtype=np.int16)
H, W, _ = a.shape
y0 = int(sys.argv[2]) if len(sys.argv) > 2 else int(H * 0.6); y1 = int(sys.argv[3]) if len(sys.argv) > 3 else H - 60
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mode = sys.argv[4] if len(sys.argv) > 4 else 'green'
mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b)
# green: Continue / Check / Start; accent: any strong colour button (the note's teal Continue, Dress up)
green = ((g > 140) & (g > r + 50) & (g > b + 50)) if mode == 'green' else ((mn > 225) if mode == 'white' else ((mx - mn > 90) & (mx > 140)))
rows = [y for y in range(y0, y1) if green[y, int(W * 0.2):int(W * 0.8)].mean() > 0.6]
if rows:
    # the longest run of green rows
    runs, s = [], rows[0]
    for p, q in zip(rows, rows[1:] + [None]):
        if q != p + 1: runs.append((s, p)); s = q
    s, e = max(runs, key=lambda t: t[1] - t[0])
    if e - s >= 40: print(W // 2, (s + e) // 2)
