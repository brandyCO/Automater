"""After salah: golden sky over a sea of clouds (Pexels 31473901). 33 steps: the sky fills, clouds billow up, the hill and trees rise."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '31473901.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D
lum = img @ np.array([.3, .55, .15], np.float32)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

bl = gaussian_filter(lum, 1.5)
land_top = np.full(W, H - 1, np.float32)
for x in range(W):
    idx = np.where(bl[int(S(1440)):, x] < .3)[0]
    if len(idx): land_top[x] = idx[0] + int(S(1440))
land = sm(YY >= gaussian_filter(land_top, 1)[None, :], 1)
trees = land * sm((Y1 < 1575) & (X1 < 600), 4)
near = land * sm(Y1 > 1700, 25)
far = np.clip(land - trees - near, 0, 1)
cloud_top = sm(Y1 > 1010, 8)
clouds = np.clip(cloud_top - land, 0, 1)
sky = np.clip(1 - cloud_top, 0, 1) * (1 - land)
bands = [(1000, 1150), (1150, 1300), (1300, 1450), (1450, 1700)]
puffs = []
for a, b in bands:
    for side in (X1 < 540, X1 >= 540):
        puffs.append(clouds * sm((Y1 >= a) & (Y1 < b), 14) * sm(side, 30))
tot = sum(puffs) + 1e-6
puffs = [p * clouds / tot for p in puffs]  # exact partition of the cloud sea
gold = np.clip((lum - .55) / .3, 0, 1) * clouds
tl = Timeline(33)


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    # 1-3 the sky fills from the horizon up, gold first then blue
    g = sum(ease_io(sn(i) / .9) for i in (1, 2, 3)) / 3
    if g > 0:
        top = 1100 - g * 1300
        out = lay(out, img, sky * np.clip((Y1 - top) / 220, 0, 1))
    # 4-11 the sea of clouds billows up, far rows first
    drift = np.sin(t * .35 + Y1 * .004) * (Y1 - 950) / 600 * 3 * D
    for i, m in zip(range(4, 12), puffs):
        s = sn(i)
        if s <= 0: continue
        u = ease_out(s / 1.3); dy = (1 - u) * S(60); a = ease_out(s / .9)
        out = lay(out, warp(img, drift, -dy), warp(m, drift, -dy) * a)
    # 12-13 the far hill rises out of the clouds
    for i, side in ((12, X1 < 500), (13, X1 >= 500)):
        s = sn(i)
        if s <= 0: continue
        u = ease_back(s / 1.2, 1.1); dy = (1 - u) * S(220)
        out = lay(out, warp(img, 0, -dy), warp(far * sm(side, 25), 0, -dy) * ease_out(s / .5))
    # 14-15 the trees on the ridge grow
    for i, side in ((14, X1 < 300), (15, X1 >= 300)):
        s = sn(i)
        if s <= 0: continue
        top = 1590 - ease_out(s / 1.0) * 150
        sway = np.sin(t * 1.0 + X1 * .02) * np.clip((1560 - Y1) / 60, 0, 1) * 1.2 * D
        out = lay(out, warp(img, sway, 0), trees * sm(side, 20) * np.clip((Y1 - top) / 20, 0, 1))
    # 16-17 the near slope rises in front
    for i, side in ((16, X1 >= 540), (17, X1 < 540)):
        s = sn(i)
        if s <= 0: continue
        u = ease_back(s / 1.2, 1.1); dy = (1 - u) * S(300)
        out = lay(out, warp(img, 0, -dy), warp(near * sm(side, 30), 0, -dy) * ease_out(s / .5))
    # 18-22 golden light rolls across the cloud tops
    lk = sum(ease_out(sn(i) / 1.0) for i in range(18, 23)) / 5
    if lk > 0:
        band = np.exp(-((X1 - ((t * 110) % 1700 - 300)) / 260) ** 2) * .5 + .5
        out = screen(out, np.array([1, .8, .45]), (gold * band * lk * .3)[..., None])
    # 23-28 golden motes rise softly from the clouds
    for k, i in enumerate(range(23, 29)):
        if sn(i) > 0:
            out = screen(out, 1, motes(t, 8, 70 + k, (clouds > .5) * (Y1 < 1400), tl.taps[i - 1], col=(1, .85, .55), rise=14) * .6)
    # 29-30 the horizon glows warmer
    hk = sum(ease_out(sn(i) / 1.2) for i in (29, 30)) / 2
    if hk > 0:
        out = screen(out, np.array([1, .82, .5]), (np.exp(-((Y1 - 1000) / 220) ** 2) * hk * (.22 + .03 * math.sin(t * .8)))[..., None])
    # 31-33 peace settles
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .25 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .6, 0, 1), (18, 18, 0))
        out = screen(out, 1, glow * (min(1, s / 1.2) * .45 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'salah.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'After salah', outp, stills=st)
