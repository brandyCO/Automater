"""Mockup: reading long adhkar/ayat over a growing picture (morning set, lavender scene).
Text sits on a dark panel; the picture dims behind it, glows on each tap, and a toggle hides it."""
import json, math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
# usage: ui_mock.py PHOTO OUT [stills]
import s_lavender as SL
from kit import W, H, FPS, ease_out, ease_io

FD = os.environ.get('FONT_DIR', 'fonts/')
Q = json.load(open('quran.json', encoding='utf-8'))
BISM = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ'
SETS = [
    ('Ayat al-Kursi', [Q['kursi']], 1),
    ('Al-Ikhlas', [BISM] + Q['112'], 3),
    ('Al-Falaq', [BISM] + Q['113'], 3),
    ('An-Nas', [BISM] + Q['114'], 3),
    ('SubhanAllah wa bihamdihi', ['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ'], 100),
]
TOTAL = sum(s[2] for s in SETS)
# tap times: read Kursi (scroll), a few calm taps, then the 100 sped up
taps = [7.6]
t = 9.0
for k in range(3):
    for j in range(3): taps.append(t); t += .7
    t += .5
t += .4
for j in range(100): taps.append(t); t += .13
END = taps[-1] + 5.2
EYE = [(11.9, 13.5)]  # picture hidden between these times (eye toggle)
STEPS = 33
# each dhikr gets a share of the picture: long or rare ones a big share, the 100 a small step every few taps
WEIGHT = [3, 1, 1, 1, .21]
wts = [w for (s, w) in zip(SETS, WEIGHT) for _ in range(s[2])]
cum = np.cumsum(wts); cum = cum / cum[-1] * STEPS
step_t = [taps[int(np.searchsorted(cum, k - 1e-6))] for k in range(1, STEPS + 1)]
SL.sc.tl.taps = step_t; SL.sc.tl.n = STEPS
PX, PY, PW, PH = 28, 150, W - 56, 760  # panel


def ar_panel(lines, size, font):
    f = ImageFont.truetype(FD + font, size)
    maxw = PW - 70
    out = []
    for ln in lines:
        words = ln.split(); cur = ''
        for w in words:
            tr = (cur + ' ' + w).strip()
            if f.getlength(tr, direction='rtl') <= maxw: cur = tr
            else: out.append(cur); cur = w
        out.append(cur); out.append('')
    lh = int(size * 2.0)
    im = Image.new('RGBA', (PW, max(PH, lh * len(out) + 120)), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    y = 50
    for ln in out:
        if ln:
            wl = f.getlength(ln, direction='rtl')
            d.text(((PW - wl) / 2, y), ln, font=f, fill=(255, 255, 255, 245), direction='rtl')
            y += lh
        else:
            y += lh // 3
    return im.crop((0, 0, PW, max(PH - 60, y + 50)))


PANELS = [ar_panel(s[1], 46 if i == 0 else 40, 'AmiriQuran.ttf') for i, s in enumerate(SETS)]
fL = ImageFont.truetype(FD + 'Inter-SemiBold.otf', 26); fS = ImageFont.truetype(FD + 'Inter-Medium.otf', 18)
fC = ImageFont.truetype(FD + 'Inter-SemiBold.otf', 44)


def state(t):
    n = sum(1 for x in taps if x <= t)
    last = max([x for x in taps if x <= t], default=-9)
    acc, idx = 0, 0
    for i, s in enumerate(SETS):
        if n < acc + s[2] or i == len(SETS) - 1: idx = i; break
        acc += s[2]
    within = n - acc
    if within >= SETS[idx][2] and idx < len(SETS) - 1: idx += 1; acc += SETS[idx - 1][2]; within = 0
    sw = max([x for i, x in enumerate(taps) if x <= t and sum(s[2] for s in SETS[:SETS.index(SETS[idx])]) == i + 1] + [-9])  # time this dhikr started
    return n, last, idx, within, sw


def ui(arr, t):
    n, last, idx, within, sw = state(t)
    done = n >= TOTAL
    pulse = math.exp(-((t - last) / .22) ** 2) if last > 0 else 0
    hidden = any(a <= t < b for a, b in EYE)
    hk = 0
    for a, b in EYE:
        if a <= t: hk = ease_io((t - a) / .4) if t < b else 1 - ease_io((t - b) / .4)
    fin = ease_io((t - taps[-1] - 1.2) / 1.0) if done else 0
    # picture: dimmed while reading, glows on tap, full after the set
    bright = .42 + .38 * pulse + .58 * fin
    pic = arr * bright * (1 - hk) + np.array([.04, .05, .08]) * hk
    im = Image.fromarray((np.clip(pic, 0, 1) * 255 + .5).astype(np.uint8)).convert('RGBA')
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    ua = int(255 * (1 - fin))
    # top bar
    d.text((32, 52), 'Morning adhkar', font=fL, fill=(255, 255, 255, int(.95 * ua)))
    d.text((32, 90), f'{idx + 1} of {len(SETS)}  ·  {SETS[idx][0]}', font=fS, fill=(255, 255, 255, int(.7 * ua)))
    d.rounded_rectangle((32, 124, W - 32, 130), 3, fill=(255, 255, 255, int(.18 * ua)))
    d.rounded_rectangle((32, 124, 32 + (W - 64) * n / TOTAL, 130), 3, fill=(255, 226, 160, int(.95 * ua)))
    # eye toggle
    ex, ey = W - 62, 70
    d.ellipse((ex - 24, ey - 24, ex + 24, ey + 24), fill=(255, 255, 255, int((.14 + .3 * math.exp(-((t - 11.9) / .15) ** 2) + .3 * math.exp(-((t - 13.5) / .15) ** 2)) * ua)))
    d.ellipse((ex - 13, ey - 7, ex + 13, ey + 7), outline=(255, 255, 255, ua), width=2); d.ellipse((ex - 4, ey - 4, ex + 4, ey + 4), fill=(255, 255, 255, ua))
    if hidden: d.line((ex - 14, ey + 12, ex + 14, ey - 12), fill=(255, 255, 255, ua), width=2)
    # panel
    pa = int(255 * (1 - fin))
    if pa > 0:
        sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(sh)
        ds.rounded_rectangle((PX, PY, PX + PW, PY + PH), 30, fill=(6, 8, 16, int(.62 * pa)), outline=(255, 255, 255, int(.12 * pa)), width=2)
        ov = Image.alpha_composite(ov, sh)
        pan = PANELS[idx]
        # scroll: Ayat al-Kursi scrolls while being read; others fit
        maxs = max(0, pan.height - (PH - 40))
        sc = maxs * ease_io((t - 1.2) / 5.6) if idx == 0 else 0
        # change of dhikr: slide the new text in
        ch = ease_out((t - sw) / .45) if sw > 0 else 1
        crop = pan.crop((0, int(sc), PW, int(sc) + PH - 40))
        fade = Image.new('L', crop.size, 255); fd = ImageDraw.Draw(fade)
        for k in range(40):
            fd.line((0, k, PW, k), fill=int(255 * k / 40)); fd.line((0, crop.height - 1 - k, PW, crop.height - 1 - k), fill=int(255 * k / 40))
        a = crop.split()[3].point(lambda v: v)
        a = Image.composite(a, Image.new('L', crop.size, 0), fade)
        a = a.point(lambda v: int(v * ch * pa / 255)); crop.putalpha(a)
        ov.alpha_composite(crop, (PX, PY + 20 + int((1 - ch) * 40)))
        if idx == 0 and maxs > 0:  # scroll bar
            sbh = (PH - 80) * (PH - 40) / pan.height; sy = PY + 40 + (PH - 80 - sbh) * (sc / maxs)
            d2 = ImageDraw.Draw(ov); d2.rounded_rectangle((PX + PW - 12, sy, PX + PW - 8, sy + sbh), 2, fill=(255, 255, 255, int(.35 * pa)))
    # counter button
    d = ImageDraw.Draw(ov)
    cx, cy = W / 2, 1090; r = 86 * (1 - .07 * pulse)
    d.ellipse((cx - r - 12, cy - r - 12, cx + r + 12, cy + r + 12), outline=(255, 226, 160, int((60 + 160 * pulse) * ua / 255)), width=3)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(10, 12, 22, int(.7 * ua)), outline=(255, 255, 255, int(.5 * ua)), width=2)
    tx = str(within if within or idx == 0 else 0) if not done else str(SETS[-1][2])
    tw = d.textlength(tx, font=fC); d.text((cx - tw / 2, cy - 36), tx, font=fC, fill=(255, 255, 255, ua))
    sub = f'of {SETS[idx][2]}'; tw = d.textlength(sub, font=fS); d.text((cx - tw / 2, cy + 18), sub, font=fS, fill=(255, 255, 255, int(.7 * ua)))
    # finger tap ripple
    if 0 < t - last < .5:
        u = (t - last) / .5; rr = 30 + 60 * u
        d.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), outline=(255, 255, 255, int(180 * (1 - u))), width=3)
    # caption at the end
    if fin > 0:
        cap = 'Morning adhkar complete'; f2 = ImageFont.truetype(FD + 'Inter-SemiBold.otf', 30)
        tw = d.textlength(cap, font=f2); d.text(((W - tw) / 2, 1150), cap, font=f2, fill=(255, 255, 255, int(230 * fin)))
    return Image.alpha_composite(im, ov).convert('RGB')


def frame(t):
    return ui(SL.sc.frame(t), t)


if __name__ == '__main__':
    outp = sys.argv[2]
    if len(sys.argv) > 3:
        for tt in map(float, sys.argv[3].split(',')): frame(tt).save(outp.replace('.jpg', f'_{tt:05.1f}.jpg'), quality=88)
        sys.exit()
    nf = int(END * FPS); a, b = 0, nf
    if os.environ.get('SLICES'):
        n, i = int(os.environ['SLICES']), int(os.environ['SLICE']); st = -(-nf // n); a, b = i * st, min(nf, (i + 1) * st)
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-movflags', '+faststart', outp], stdin=subprocess.PIPE)
    for f in range(a, b): p.stdin.write(np.asarray(frame(f / FPS)).tobytes())
    p.stdin.close(); p.wait()
