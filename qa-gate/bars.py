"""The mushaf's title bar and the tab bar come and go together: label each shot's top band (under the status bar)
and bottom band (the tab bar) by which of the first two shots (A: before the first tap, B: after it) it matches.
A band that matches neither ('?') is the page itself on another page (after a page turn). Pass: top == bottom on
every shot, and the first tap changed both bands.
usage: python3 bars.py TAB_Y shot0.png shot1.png ..."""
import sys, json
import numpy as np
from PIL import Image
ty = int(sys.argv[1]); files = sys.argv[2:]
img = [np.asarray(Image.open(f).convert('L'), dtype=np.int16) for f in files]
H = img[0].shape[0]
top = (140, 330); bot = (max(0, ty - 70), min(H - 40, ty + 70))
band = lambda a, b: a[b[0]:b[1], 40:-40]
def lab(i, b):
    dA = float(np.abs(band(img[i], b) - band(img[0], b)).mean()); dB = float(np.abs(band(img[i], b) - band(img[1], b)).mean())
    if min(dA, dB) > 4: return '?', round(dA, 1), round(dB, 1)
    return ('A' if dA <= dB else 'B'), round(dA, 1), round(dB, 1)
rows = []
for i, f in enumerate(files):
    t = lab(i, top); b = lab(i, bot)
    rows.append({'shot': f.split('/')[-1], 'top': t[0], 'bottom': b[0], 'topD': t[1:], 'botD': b[1:], 'together': t[0] == b[0]})
first = float(np.abs(band(img[1], top) - band(img[0], top)).mean()) > 4 and float(np.abs(band(img[1], bot) - band(img[0], bot)).mean()) > 4
print(json.dumps({'firstTapToggles': first, 'allTogether': all(r['together'] for r in rows), 'rows': rows}))
