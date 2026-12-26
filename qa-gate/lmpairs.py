"""usage: python3 lmpairs.py OUT names.json -> OUT/lightmode.txt + OUT/shots/lm-pairs-N.jpg (dark | light, 3 pairs a sheet)"""
import json, os, sys
from PIL import Image, ImageDraw
out, names = sys.argv[1], json.load(open(sys.argv[2]))
rows, pairs = [], []
def lum(f):
    try:
        im = Image.open(f).convert('L'); w, h = im.size; return round(sum(im.crop((0, int(h * .1), w, int(h * .9))).resize((60, 100)).getdata()) / 6000, 1)
    except Exception: return None
for n in names:
    d, l = f"{out}/shots/ocr-lm-dark-{n['k']}.png", f"{out}/shots/ocr-lm-light-{n['k']}.png"
    ld, ll = lum(d), lum(l)
    wd, wl = n.get('dark', 0), n.get('light', 0)
    flags = []
    if ll is not None and ll < 90: flags.append(f'STILL DARK in light (mean {ll})')
    if wd >= 8 and wl < wd * 0.6: flags.append(f'fewer readable words in light ({wl} vs {wd})')
    rows.append(f"{n['k']:<22} dark {ld} / {wd} words   light {ll} / {wl} words   {'; '.join(flags) or 'ok'}")
    pairs.append((n['k'], d, l, flags))
open(f'{out}/lightmode.txt', 'w').write('\n'.join(rows) + '\n')
W, H = 300, 650
for s in range(0, len(pairs), 3):
    sheet = Image.new('RGB', (W * 6 + 50, H + 40), (40, 40, 40)); dr = ImageDraw.Draw(sheet)
    for j, (k, d, l, fl) in enumerate(pairs[s:s + 3]):
        x = j * (W * 2 + 25)
        for i, f in enumerate((d, l)):
            try: sheet.paste(Image.open(f).convert('RGB').resize((W, H)), (x + i * W, 40))
            except Exception: pass
        dr.text((x + 4, 4), k + ('  !' if fl else ''), fill=(255, 220, 90) if fl else (230, 230, 230))
        dr.text((x + 4, 20), 'dark | light', fill=(180, 180, 180))
    os.makedirs(f'{out}/jpg', exist_ok=True); sheet.save(f'{out}/jpg/lm-pairs-{s // 3 + 1}.jpg', quality=80)
print(len(rows))
