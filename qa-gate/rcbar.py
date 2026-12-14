# The Recite bar (violet #5b3fbf, the lowest violet band in the lower half): prints "x0 x1 y0 y1" in screen px, or nothing.
import sys
import numpy as n
from PIL import Image
a = n.asarray(Image.open(sys.argv[1]).convert('RGB'), dtype=n.int16)
H = a.shape[0]
r, g, b = a[..., 0], a[..., 1], a[..., 2]
m = (abs(r - 91) < 28) & (abs(g - 63) < 28) & (abs(b - 191) < 34)
ys = n.where(m[H // 2:].mean(axis=1) > 0.5)[0] + H // 2
if not len(ys):
    print('')
    sys.exit()
s = set(ys.tolist())
y1 = int(ys[-1]); y0 = y1
while (y0 - 1) in s or (y0 - 2) in s or (y0 - 3) in s:
    y0 -= 1
cols = n.where(m[y0:y1 + 1].mean(axis=0) > 0.3)[0]
# rows through the round buttons and the words are mostly not violet: the bar goes on up while a quarter of a row is
frac = m.mean(axis=1)
while y0 > H // 2 and frac[y0 - 1] > 0.12:
    y0 -= 1
print(int(cols[0]), int(cols[-1]), y0, y1)
