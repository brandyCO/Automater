"""Astaghfirullah: misty mountain lake (Pexels 9744681). 33 taps: drops cleanse the lake, mist lifts off the forest."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '9744681.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D
WL = 910  # waterline (design)
lum = img @ np.array([.3, .55, .15], np.float32)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

# ridge: top of the dark forest per column
bl = gaussian_filter(lum, 3)
ridge = np.full(W, int(S(WL)), np.float32)
for x in range(W):
    col = bl[int(S(150)):int(S(WL)), x]; idx = np.where(col < .36)[0]
    if len(idx): ridge[x] = idx[0] + int(S(150))
ridge = gaussian_filter(ridge, 3)
logs = np.maximum.reduce([poly_mask(p, 3) for p in (
    [(455, 1300), (520, 1262), (600, 1258), (685, 1318), (640, 1362), (530, 1372), (458, 1362)],
    [(0, 1628), (100, 1660), (200, 1730), (360, 1772), (330, 1795), (240, 1792), (300, 1880), (300, 1920), (0, 1920)],
    [(0, 1370), (80, 1385), (70, 1460), (40, 1515), (0, 1525)])])
slide = poly_mask([(395, 600), (510, 588), (600, 640), (612, 905), (400, 908)], 8)
layers, rest = {}, np.ones((H, W), np.float32)
for k, m in [('logs', logs), ('lake', sm(Y1 > WL, 1.5)), ('slide', slide), ('forest', sm(YY > ridge[None, :], 2))]:
    a = np.clip(m, 0, 1) * rest; layers[k] = a; rest = rest - a
layers['sky'] = rest
log_parts = [layers['logs'] * sm(c, 4) for c in ((Y1 < 1600) & (X1 > 200), Y1 >= 1600, (Y1 < 1600) & (X1 <= 200))]

MIST = np.array([.86, .89, .9], np.float32)
misty = img * .35 + MIST * .65
slide_misty = nblur(img, slide, 14) * .4 + MIST * .6
lake_fill = nblur(img, layers['lake'], 30)
logfill = np.clip(sm(layers['logs'], 2) * 2.5, 0, 1)
rng = np.random.default_rng(11)
mistnoise = gaussian_filter(rng.normal(0, 1, (H, W * 2)).astype(np.float32), (10, 60)); mistnoise = np.clip(mistnoise / mistnoise.std() * .5 + .3, 0, 1)
fband = np.clip(1 - np.abs(Y1 - 560) / 260, 0, 1) ** 1.5  # where mist hangs

# ten drops on the lake, near the shore first then toward you
DROPS = [(540, 1000), (330, 1060), (780, 1080), (560, 1180), (220, 1240), (880, 1260), (420, 1420), (720, 1500), (300, 1640), (620, 1760)]
tl = Timeline(33)


def ripples(t):
    dy = np.zeros((H, W), np.float32); hl = np.zeros((H, W), np.float32)
    for k, (x0, y0) in enumerate(DROPS):
        s = tl.since(2 + k, t)
        if s <= 0 or s > 6: continue
        d = np.hypot(X1 - x0, (Y1 - y0) * 2.4)
        front = s * 230
        env = np.exp(-((d - front) / 110) ** 2) * math.exp(-s / 1.8)
        wv = np.sin(d * .07 - s * 7) * env
        dy += wv * 5 * D; hl += np.clip(wv, 0, 1) * .12
        if s < .25: hl += np.exp(-d ** 2 / 300) * (1 - s / .25) * 2
    for k, i in enumerate((21, 22, 23)):  # logs surfacing make rings too
        s = tl.since(i, t)
        if s <= 0 or s > 5: continue
        cx, cy = [(570, 1320), (180, 1760), (40, 1450)][k]
        d = np.hypot(X1 - cx, (Y1 - cy) * 2.4); env = np.exp(-((d - 120 - s * 200) / 100) ** 2) * math.exp(-s / 1.6)
        wv = np.sin(d * .07 - s * 7) * env; dy += wv * 4 * D; hl += np.clip(wv, 0, 1) * .1
    return dy, hl


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    logs_up = sum(ease_out(sn(i) / .9) * m for i, m in zip((21, 22, 23), log_parts)) if sn(21) > 0 else 0
    shimmer = np.sin(YY * .09 + t * 1.1) * .8 * D * (Y1 > WL)
    # 1 the mirror line of the lake appears; 2-11 each drop clears a circle of the lake
    s1 = sn(1)
    if s1 > 0:
        dy, hl = ripples(t)
        src = warp(img, shimmer, dy)
        rev = np.clip(1 - np.abs(Y1 - WL - 25) / 40, 0, 1) * ease_out(s1 / .8) * np.clip((ease_out(s1 / 1.2) * 600 - np.abs(X1 - 540)) / 80, 0, 1)
        for k, (x0, y0) in enumerate(DROPS):
            s = sn(2 + k)
            if s > 0:
                d = np.hypot(X1 - x0, (Y1 - y0) * 1.6)
                rev = np.maximum(rev, np.clip((ease_out(s / 1.4) * (330 + 50 * k) - d) / 120, 0, 1))
        rev = np.maximum(rev, ease_out(sn(11) / 1.5) if sn(11) > 0 else 0)
        out = lay(out, src, layers['lake'] * rev)
        out = comp(out, lake_fill, logfill * rev * (1 - logs_up))
        out = screen(out, np.array([.95, 1, 1]), (hl * layers['lake'])[..., None])
    # 12-13 the forest rises from the waterline (left, then right), still wrapped in mist
    clear = sum(ease_io(sn(i) / .9) for i in (14, 15, 16, 17)) / 4  # 14-17 mist lifts bottom to top
    mistamt = np.clip((Y1 - (WL - clear * 640)) / -120, 0, 1)
    fsrc_full = img * (1 - mistamt[..., None]) + misty * mistamt[..., None]
    sp = sn(18); pour_m = np.clip((590 + ease_out(sp / 1.2) * 340 - Y1) / 50, 0, 1) if sp > 0 else 0
    SPL = 1 / (1 + np.exp(-(X1 - 540) / 30))
    for i, side in ((12, 1 - SPL), (13, SPL)):
        s = sn(i)
        if s <= 0: continue
        u = ease_back(s / 1.1, 1.2); dyy = (1 - u) * S(160); a = ease_out(s / .5)
        m = layers['forest'] * side
        if abs(dyy) > .05:
            mm = warp(m, 0, -dyy) * (Y1 < WL); src = warp(fsrc_full, 0, -dyy)
        else:
            mm, src = m, fsrc_full
        out = lay(out, src, mm * a)
        sl = layers['slide'] * side * a * (1 - pour_m)
        out = lay(out, slide_misty, warp(sl, 0, -dyy) if abs(dyy) > .05 else sl)
    # 18 the rock slide pours down the slope
    s = sn(18)
    if s > 0:
        out = lay(out, img, layers['slide'] * pour_m)
    # 19-20 clouds and the misty peak drift in from each side
    for i, sgn in ((19, -1), (20, 1)):
        s = sn(i)
        if s <= 0: continue
        u = ease_out(s / 1.6); dx = sgn * (1 - u) * S(260)
        side = sm(X1 < 540, 20) if sgn < 0 else sm(X1 >= 540, 20)
        out = lay(out, warp(img, -dx, 0), warp(layers['sky'] * side, -dx, 0) * ease_out(s / .8))
    # 21-23 old logs surface from the water
    for i, m in zip((21, 22, 23), log_parts):
        s = sn(i)
        if s <= 0: continue
        u = ease_out(s / 1.3); dyy = (1 - u) * S(30)
        out = comp(out, warp(img, 0, -dyy), warp(m, 0, -dyy) * ease_out(s / .9))
    # 24-27 living mist drifts across the forest, 28-30 soft light behind the clouds
    mist_k = sum(ease_out(sn(i) / 1.0) for i in (24, 25, 26, 27)) / 4
    if mist_k > 0:
        off = int(t * 14 * D) % W
        mn = mistnoise[:, off:off + W]
        out = screen(out, MIST, (mn * fband * mist_k * .32)[..., None])
    lk = sum(ease_out(sn(i) / 1.2) for i in (28, 29, 30)) / 3
    if lk > 0:
        g = np.exp(-((X1 - 560) ** 2 + (Y1 - 120) ** 2) / 380 ** 2)
        out = screen(out, np.array([1, .97, .9]), (g * lk * (.22 + .03 * math.sin(t)))[..., None])
    # 31-33 calm glow
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .25 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .6, 0, 1), (16, 16, 0))
        out = screen(out, 1, glow * (min(1, s / 1.2) * .4 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'lake.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'Astaghfirullah', outp, stills=st)
