"""After adhan: the sun calling through golden mist (Pexels 5668108). 33 steps: light spreads in waves like an echo, the land answers."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '5668108.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D
lum = img @ np.array([.3, .55, .15], np.float32)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

SX, SY = 700, 615
ds = np.hypot(X1 - SX, Y1 - SY)
trees = sm((gaussian_filter(lum, 2) < .13) & (Y1 > 1150), 2)
glint = sm((lum > .55) & (X1 > 540) & (X1 < 820) & (Y1 > 860) & (Y1 < 975), 2)
layers, rest = {}, np.ones((H, W), np.float32)
for k, m in [('trees', trees), ('valley', sm(Y1 > 1000, 12)), ('far', sm(Y1 > 895, 6)), ('clouds', sm(Y1 > 790, 8))]:
    a = np.clip(m, 0, 1) * rest; layers[k] = a; rest = rest - a
layers['sky'] = rest
cl_parts = [layers['clouds'] * sm(c, 30) for c in (X1 < 540, X1 >= 540)]
tree_parts = [layers['trees'] * sm(c, 25) for c in ((X1 < 300) & (Y1 < 1600), (X1 >= 300) & (Y1 < 1600), (Y1 >= 1600) & (X1 < 540), (Y1 >= 1600) & (X1 >= 540))]
mistbase = nblur(img, layers['valley'], 30)
rng = np.random.default_rng(31)
mn = gaussian_filter(rng.normal(0, 1, (H, W * 2)).astype(np.float32), (14, 50)); mn = mn / mn.std()
tl = Timeline(33)


def ring(t0, t, speed=700, width=60, k=.35):
    s = t - t0
    if s <= 0 or s > 3: return 0
    return np.exp(-((ds - s * speed) / width) ** 2) * k * math.exp(-s / 1.2)


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    # 1 the sun's core ignites; 2-9 its light spreads outward in waves, like an echo
    s = sn(1)
    if s > 0:
        rad = ease_out(s / .7) * 110 + sum(ease_out(sn(i) / 1.0) for i in range(2, 10)) * 160
        out = lay(out, img, layers['sky'] * np.clip((rad - ds) / 90, 0, 1))
        echo = sum(ring(tl.taps[i - 1], t) for i in range(2, 10))
        if s < 1.5: echo = echo + np.exp(-ds / 90) * 1.2 * math.exp(-((s - .15) / .25) ** 2)
        out = screen(out, np.array([1, .8, .4]), np.asarray(echo, np.float32)[..., None] * np.ones(3) if np.ndim(echo) else 0)
    # 10-11 the cloud line catches the light, left then right
    for i, m, sgn in ((10, cl_parts[0], -1), (11, cl_parts[1], 1)):
        s = sn(i)
        if s <= 0: continue
        dx = sgn * (1 - ease_out(s / 1.5)) * S(120)
        out = lay(out, warp(img, -dx, 0), warp(m, -dx, 0) * ease_out(s / .8))
    # 12-13 the far sea and hills, then the golden path on the water
    s = sn(12)
    if s > 0:
        out = lay(out, img, layers['far'] * np.clip((ease_out(s / 1.2) * 950 - np.abs(X1 - SX)) / 120, 0, 1))
    s = sn(13)
    if s > 0:
        sh = np.clip(np.sin(Y1 * .45 + t * 2.5) * np.sin(X1 * .08 - t * 1.3), 0, 1)
        out = screen(out, np.array([1, .9, .6]), (glint * sh * .35 * ease_out(s / 1.0))[..., None])
    # 14-21 golden mist rolls up the valley, wave after wave
    m_k = sum(ease_out(sn(i) / 1.0) for i in range(14, 22)) / 8
    if m_k > 0:
        front = 1000 + m_k * 1000
        off = int(t * 10 * D) % W
        dx = mn[:, off:off + W] * 2.5 * D
        rev = layers['valley'] * np.clip((front - Y1) / 140, 0, 1)
        out = lay(out, warp(img, dx, 0), rev)
    # 22-25 the trees rise as silhouettes against the glow
    for i, m in zip(range(22, 26), tree_parts):
        s = sn(i)
        if s <= 0: continue
        u = ease_back(s / 1.1, 1.1); dy = (1 - u) * S(260)
        sway = np.sin(t * .9 + X1 * .01) * 1.5 * D
        out = lay(out, warp(img, sway, -dy), warp(m, sway, -dy) * ease_out(s / .5))
    # 26-30 the call echoes: a soft gold wave crosses the whole picture each tap
    for i in range(26, 31):
        e = ring(tl.taps[i - 1], t, speed=650, width=110, k=.16)
        if np.ndim(e): out = screen(out, np.array([1, .78, .4]), e[..., None])
    # 31-33 the sun breathes
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .3 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .55, 0, 1), (22, 22, 0))
        out = screen(out, np.array([1, .85, .6]), glow * (min(1, s / 1.2) * .5 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'adhan.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'After adhan', outp, stills=st)
