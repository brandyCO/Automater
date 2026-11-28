"""Alhamdulillah: rainforest waterfall (Pexels 14055688). 33 taps, each brings one real element to life."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '14055688.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D  # design coords
lum = img @ np.array([.3, .55, .15], np.float32)
sat = img.max(-1) - img.min(-1)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

# ---- element masks (design coords), made into a partition so the last frame is the photo
fall_poly = poly_mask([(425, 430), (490, 430), (560, 640), (640, 860), (690, 1075), (545, 1085), (500, 820), (455, 600)], 4)
fall = np.clip(fall_poly * np.clip((lum - .45) / .2, 0, 1) * 1.4, 0, 1)
fall = sm(fall, 1.5)
rock_band = sm((Y1 > 1030) & (Y1 < 1410), 4)
rocks = rock_band * sm(np.clip((.5 - lum) / .12, 0, 1) + np.clip((.18 - sat) / .08, 0, 1) * (lum < .62), 2)
rocks = np.clip(rocks, 0, 1)
river = sm(Y1 > 1150, 6)
canL = poly_mask([(0, 0), (470, 0), (455, 300), (400, 600), (330, 850), (0, 880)], 14)
canR = poly_mask([(610, 0), (1080, 0), (1080, 860), (820, 820), (600, 620), (575, 330)], 14)
moss = sm((Y1 > 800) & (Y1 < 1110), 10)
layers = {}
rest = np.ones((H, W), np.float32)
for k, m in [('fall', fall), ('rocks', rocks), ('river', river), ('canL', canL), ('canR', canR), ('moss', moss)]:
    a = np.clip(m, 0, 1) * rest; layers[k] = a; rest = rest - a
layers['back'] = rest

# cliff behind the falling water (shown before the water reaches it)
def nblur(a, m, sg):
    return gaussian_filter(a * m[..., None], (sg, sg, 0)) / (gaussian_filter(m, sg)[..., None] + 1e-4)
cliff = nblur(img, layers['back'] * (1 - fall_poly), 10)
river_fill = nblur(img, layers['river'], 34)
edge_noise = gaussian_filter(np.random.default_rng(5).normal(0, 1, (H, W)).astype(np.float32), 18); edge_noise /= edge_noise.std()
# rock clusters: four vertical strips, centre first
strip = np.clip(X1 // 270, 0, 3)
rock_parts = [layers['rocks'] * sm(strip == s, 6) for s in (1, 2, 0, 3)]

# streak textures for moving water
rng = np.random.default_rng(7)
vstreak = gaussian_filter(rng.normal(0, 1, (H, W)).astype(np.float32), (14, .9)); vstreak /= vstreak.std()
hstreak = gaussian_filter(rng.normal(0, 1, (H, W)).astype(np.float32), (2.5, 16)); hstreak /= hstreak.std()

GX, GY = S(520), S(40)  # light gap
dgap = np.hypot(XX - GX, YY - GY)
ang = np.arctan2(YY - GY, XX - GX)
rays = (np.clip(np.sin(ang * 9 + 1.3) * .6 + np.sin(ang * 14 + .4) * .4, 0, 1) ** 2) * np.exp(-dgap / S(1000)) * np.clip((YY - GY) / S(200), 0, 1)
rays = gaussian_filter(rays, 10)
haze = np.exp(-dgap / S(260))
tl = Timeline(33)


def rise(img_, m, s, dist=50, dur=.9):
    u = ease_back(s / dur, 1.2); dy = (1 - u) * S(dist)
    a = ease_out(s / .45)
    if abs(dy) < .05: return img_, m * a
    return warp(img_, 0, -dy), warp(m, 0, -dy) * a


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    # 1-2 light at the gap, then the cliff and back forest open around it
    s1, s2 = sn(1), sn(2)
    if s1 > 0:
        rad = ease_out(s1 / 1.0) * S(260) + (ease_out(s2 / 1.4) * S(1500) if s2 > 0 else 0)
        rev = np.clip((rad - dgap) / S(160), 0, 1)
        out = comp(out, img, layers['back'] * rev)
        out = comp(out, cliff, layers['fall'] * rev)
        out = screen(out, np.array([1, .97, .85]), haze[..., None] * .35 * math.exp(-max(0, s1 - .4) / 1.5))
    # 3-6 waterfall pours, its front falling in four steps
    pour = sum(ease_io(sn(i) / .55) for i in range(3, 7)) / 4
    if pour > 0:
        front = 430 + pour * 700
        fm = layers['fall'] * np.clip((front - Y1) / 40, 0, 1)
        out = comp(out, img, fm)
        tex = np.roll(vstreak, int(t * 260 * D) % H, 0)
        out = screen(out, np.array([1, 1, 1]), (fm * np.clip(tex * .09, 0, .25))[..., None])
    # 7 mist bursts at the base
    s = sn(7)
    if s > 0:
        mist = np.exp(-((XX - S(620)) ** 2 / S(180) ** 2 + (YY - S(1060)) ** 2 / S(70) ** 2))
        k = ease_out(s / .8) * (.18 + .25 * math.exp(-s / .9)) * (1 + .1 * math.sin(t * 1.7))
        out = screen(out, np.array([.9, .95, 1]), mist[..., None] * k)
    # 8-9 river flows open from the base toward you
    sr = sn(8)
    if sr > 0:
        rad = ease_out(sr / 1.0) * S(500) + (ease_out(sn(9) / 1.3) * S(1400) if sn(9) > 0 else 0)
        d = np.hypot(XX - S(620), (YY - S(1120)) * 1.3)
        rev = np.clip((rad - d) / S(140), 0, 1) * layers['river']
        dx = np.sin(YY * .045 - t * 2.2) * 1.6 * D * 1.5
        src = warp(img, dx, 0)
        out = comp(out, src, rev)
        out = comp(out, river_fill, np.clip(sm(layers['rocks'], 3) * 2.5, 0, 1) * np.clip((rad - d) / S(140), 0, 1) * (Y1 > 1150))
        tex = np.roll(hstreak, int(t * 70 * D) % H, 0)
        out = screen(out, np.array([.85, .97, 1]), (rev * np.clip(tex * .06, 0, .18))[..., None])
    # 12-15 rocks rise out of the water, one cluster per tap
    for i, m in zip(range(12, 16), rock_parts):
        s = sn(i)
        if s <= 0: continue
        src, mm = rise(img, m, s)
        out = comp(out, src, mm)
    # 10-11 mossy slopes grow up from the bank
    for i, side in ((10, X1 < 540), (11, X1 >= 540)):
        s = sn(i)
        if s <= 0: continue
        top = 1120 - ease_out(s / 1.0) * 380
        out = comp(out, img, layers['moss'] * sm(side, 8) * np.clip((Y1 - top) / 60, 0, 1))
    # 16-23 canopies grow branch by branch from the edges, then sway
    for name, ax_, ay_, taps, ph in (('canL', 0, 300, (16, 18, 20, 22), 0), ('canR', 1080, 250, (17, 19, 21, 23), 1.7)):
        g = sum(ease_out(sn(i) / .7) for i in taps) / 4
        if g <= 0: continue
        d = np.hypot(X1 - ax_, (Y1 - ay_) * .8) + edge_noise * 70
        rev = np.clip((g * 760 - d) / 90, 0, 1)
        sway = np.sin(t * .9 + ph + Y1 * .004) * np.clip(d / 500, 0, 1) * 2.2 * D
        out = comp(out, warp(img, sway, 0), warp(layers[name] * rev, sway, 0))
    # 24-26 sun rays fall through the gap, 27-30 light motes drift
    ray = sum(ease_out(sn(i) / .8) for i in (24, 25, 26)) / 3
    if ray > 0:
        out = screen(out, np.array([1, .95, .78]), rays[..., None] * ray * (.28 + .05 * math.sin(t * .8)))
    for gi, i in enumerate(range(27, 31)):
        if sn(i) > 0:
            out = screen(out, 1, motes(t, 10, 40 + gi, (layers['back'] + layers['moss'] > .5) * (Y1 > 300), tl.taps[i - 1], rise=10) * .7)
    # 31-33 everything breathes brighter at the finish
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .3 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .55, 0, 1), (16, 16, 0))
        out = screen(out, 1, glow * (min(1, s / 1.2) * .5 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'waterfall.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'Alhamdulillah', outp, stills=st)
