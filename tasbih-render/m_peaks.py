"""Allahu Akbar: mountain peaks over a mirror lake (Pexels 417074). 33 taps: peaks rise, the lake mirrors them, first light paints the summits."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '417074.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D
lum = img @ np.array([.3, .55, .15], np.float32)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

skyish = gaussian_filter(((img[..., 2] - img[..., 0] > .1) & (lum > .4)).astype(np.float32), 1.5) > .5
ridge = np.zeros(W, np.float32)
for x in range(W):
    st = int(S(300 if x > S(600) else 230)); idx = np.where(~skyish[st:int(S(900)), x])[0]
    ridge[x] = (idx[0] if len(idx) else 0) + st
ridge = gaussian_filter(ridge, 1)
wl = np.where(X1[0] < 440, 958, 1003) * D
green = gaussian_filter(((img[..., 1] > img[..., 0] + .05) & (lum < .32)).astype(np.float32), 2) > .5
forest = green & (((X1 > 430) & (Y1 > 760)) | (Y1 > 870)) & (YY < wl[None, :])
forest = np.clip(sm(forest, 4) * 1.6, 0, 1)
layers, rest = {}, np.ones((H, W), np.float32)
for k, m in [('lake', sm(YY >= wl[None, :], 1.5)), ('forest', forest), ('mtn', sm(YY >= ridge[None, :], 1.2))]:
    a = np.clip(m, 0, 1) * rest; layers[k] = a; rest = rest - a
layers['sky'] = rest
# five peaks, centre first
cuts = [0, 225, 400, 565, 800, 1080]
peak = lambda a, b: sm((X1 >= a) & (X1 < b), 10)
order = [2, 3, 1, 4, 0]
peaks = [layers['mtn'] * peak(cuts[k], cuts[k + 1]) for k in order]
# pre-dawn colours (cool, dim) and the first-light front measured from each column's ridge
g = lum[..., None]
dim = np.clip(g * np.array([.55, .66, .9]) * .85 + img * .12, 0, 1)
depth = (YY - ridge[None, :]) / D
mirror_depth = ((2 * 880 * D - YY) - ridge[None, :]) / D  # reflection of the same point
light_depth = np.where(YY >= wl[None, :], np.maximum(mirror_depth, 0) * 1.1 + 40, depth)
cloud = layers['sky'] * np.clip((lum - .55) / .12, 0, 1) * np.clip((img[..., 0] - img[..., 2] + .05) / .1, 0, 1) * (Y1 < 300)
cloud = sm(cloud, 3)
skym = layers['sky'] * (1 - np.clip(sm(cloud, 4) * 3, 0, 1))
img_nc = img * (1 - np.clip(cloud * 1.5, 0, 1))[..., None] + nblur(img, skym, 25) * np.clip(cloud * 1.5, 0, 1)[..., None]
dim_nc = np.clip((img_nc @ np.array([.3, .55, .15], np.float32))[..., None] * np.array([.55, .66, .9]) * .85 + img_nc * .12, 0, 1)
rng = np.random.default_rng(4)
wave = gaussian_filter(rng.normal(0, 1, (H, W)).astype(np.float32), (2, 30)); wave /= wave.std()
tl = Timeline(33)


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    light = sum(ease_io(sn(i) / .7) for i in range(13, 25)) / 12  # 13-24 first light walks down the peaks
    lit = np.clip((light * 720 - light_depth) / 90, 0, 1) if light > 0 else np.zeros((H, W), np.float32)
    skylit = ease_io(light * 1.3)
    col = dim * (1 - lit[..., None]) + img * lit[..., None]
    skycol = dim * (1 - skylit) + img * skylit
    # 1 the pre-dawn sky fades in
    s = sn(1)
    if s > 0:
        # 25-27 the pink clouds drift in from the right
        src = dim_nc * (1 - skylit) + img_nc * skylit
        for i, k in ((25, .34), (26, .33), (27, .33)):
            s2 = sn(i)
            if s2 > 0:
                dx = (1 - ease_out(s2 / 2.0)) * S(220)
                cm = warp(cloud, dx, 0)[..., None] * k * ease_out(s2 / .8)
                src = src * (1 - cm) + warp(skycol, dx, 0) * cm
        out = lay(out, src, layers['sky'] * ease_out(s / 1.2))
    # 2-6 five peaks rise, heavy, from behind the water, centre first
    for i, m in zip(range(2, 7), peaks):
        s = sn(i)
        if s <= 0: continue
        u = ease_back(s / 1.3, 1.1); dy = (1 - u) * S(380); a = ease_out(s / .5)
        if abs(dy) > .05:
            mm = warp(m, 0, -dy) * (YY < wl[None, :]); src = warp(col, 0, -dy)
        else:
            mm, src = m, col
        out = lay(out, src, mm * a)
        if .8 < s < 2.2:  # dust of settling snow
            out = screen(out, np.array([.9, .93, 1]), (gaussian_filter(mm, 8) * (1 - mm) * .5 * math.exp(-(s - .8) / .4))[..., None])
    # 7-8 the forest grows up along the shore
    for i, side in ((7, X1 >= 430), (8, X1 < 430)):
        s = sn(i)
        if s <= 0: continue
        top = 1010 - ease_out(s / 1.0) * 280
        out = lay(out, col, layers['forest'] * sm(side, 6) * np.clip((Y1 - top) / 40, 0, 1))
    # 9-12 the lake becomes a mirror, band by band from the shore
    mir = sum(ease_out(sn(i) / .8) for i in range(9, 13)) / 4
    if mir > 0:
        calm = 1 - mir
        dx = (np.sin(YY * .07 + t * 1.6) * (1 + 5 * calm) + wave * .6) * D
        breeze = sum(math.exp(-((sn(i) - 1) / .8) ** 2) for i in (28, 29, 30) if sn(i) > 0)
        dx = dx + np.roll(wave, int(t * 40 * D) % W, 1) * 2.2 * breeze * D
        src = warp(col, dx, 0)
        rev = np.clip((mir * 1.1 - (Y1 - 958) / 962) / .1, 0, 1)
        out = lay(out, src, layers['lake'] * rev)
        if breeze > 0:
            out = screen(out, np.array([.9, .95, 1]), (layers['lake'] * np.clip(np.roll(wave, int(t * 40 * D) % W, 1) * .05, 0, .12) * breeze)[..., None])
    # 31-33 alpenglow breathes
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .3 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .5, 0, 1) * np.array([1, .7, .5]), (18, 18, 0))
        out = screen(out, 1, glow * (min(1, s / 1.2) * .6 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'peaks.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'Allahu Akbar', outp, stills=st)
