"""La ilaha illallah: light breaking through clouds over layered hills (Pexels 15740865). 33 taps."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '15740865.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D
lum = img @ np.array([.3, .55, .15], np.float32)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

bl = gaussian_filter(lum, 2)
fr = np.full(W, H - 1, np.float32)
for x in range(W):
    idx = np.where(bl[int(S(1000)):, x] < .3)[0]
    if len(idx): fr[x] = idx[0] + int(S(1000))
fr = gaussian_filter(fr, 1.5)
forest = sm(YY >= fr[None, :], 1.2)
sky = sm(Y1 < 640, 25) * (1 - forest)
hills = np.clip(1 - forest - sky, 0, 1)
# hill depth layers: brighter (hazier) = farther; triangular weights so they add up to one
hl = gaussian_filter(lum, 6)
vals = hl[hills > .5]; qs = np.quantile(vals, [1, .8, .6, .4, .2, 0]) if len(vals) else np.linspace(1, 0, 6)
w = []
for k in range(6):
    c = qs[k]; lo = qs[k + 1] if k < 5 else c - 1; hi = qs[k - 1] if k else c + 1
    a = np.where(hl >= c, np.clip((hi - hl) / (hi - c + 1e-6), 0, 1), np.clip((hl - lo) / (c - lo + 1e-6), 0, 1))
    w.append(a)
w = np.array(w); w = w / (w.sum(0) + 1e-6)
hill_layers = [hills * w[k] for k in range(6)]
fog = nblur(img, hills, 50) * .9 + np.array([1, .95, .88], np.float32) * .1
strip = lambda a, b: sm((X1 >= a) & (X1 < b), 30)
forest_parts = [forest * strip(a, b) for a, b in ((270, 540), (540, 810), (0, 270), (810, 1080))]
OX, OY = 500, 590  # the opening in the clouds
dop = np.hypot(X1 - OX, (Y1 - OY) * 1.4)
ang = np.arctan2(Y1 - OY, X1 - OX)
RAYS = [(.95, 1.0), (1.35, .8), (.72, .9), (1.65, .7), (1.12, .85), (.55, .6), (1.9, .55), (1.5, .6)]  # angle (rad, down-right=0), strength
rng = np.random.default_rng(9)
mist = gaussian_filter(rng.normal(0, 1, (H, W * 2)).astype(np.float32), (12, 70)); mist = np.clip(mist / mist.std() * .5 + .25, 0, 1)
ridge_rim = np.clip(gaussian_filter(forest, 3) - forest, 0, 1) * 4 * np.clip((Y1 - 1000) / 100, 0, 1)
tl = Timeline(33)


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    # 1 the opening glows; 2-5 the clouds roll outward from it
    s = sn(1)
    if s > 0:
        part = sum(ease_out(sn(i) / 1.0) for i in range(2, 6)) / 4
        rad = ease_out(s / 1.0) * 220 + part * 1100
        rev = np.clip((rad - dop) / 160, 0, 1)
        push = (1 - part) * 40
        dx = np.cos(ang) * push * D; dy = np.sin(ang) * push * D
        out = lay(out, warp(img, -dx, -dy), sky * rev)
        out = lay(out, fog, hills * rev)
        out = screen(out, np.array([1, .96, .86]), (np.exp(-dop / 260) * .5 * math.exp(-max(0, s - 1) / 3))[..., None])
    # 6-11 the hills appear one layer at a time, far to near, settling out of the haze
    for i, m in zip(range(6, 12), hill_layers):
        s = sn(i)
        if s <= 0: continue
        dy = (1 - ease_out(s / 1.2)) * S(40)
        out = out + (warp(img, 0, -dy) - fog) * (warp(m, 0, -dy) * ease_out(s / .9))[..., None]
    # 12-15 the dark forest rises in front, centre first
    for i, m in zip(range(12, 16), forest_parts):
        s = sn(i)
        if s <= 0: continue
        u = ease_back(s / 1.2, 1.1); dy = (1 - u) * S(420)
        out = lay(out, warp(img, 0, -dy), warp(m, 0, -dy) * ease_out(s / .5))
    # 16-23 one shaft of light reaches down per tap
    for k, i in enumerate(range(16, 24)):
        s = sn(i)
        if s <= 0: continue
        a0, st = RAYS[k]
        reach = ease_out(s / 1.2) * 1500
        shaft = np.exp(-((ang - a0) / .035) ** 2) * np.clip((reach - dop) / 200, 0, 1) * np.exp(-dop / 1300) * (dop > 60)
        shaft = gaussian_filter(shaft, 4) * (1 - forest * .85)
        out = screen(out, np.array([1, .93, .76]), (shaft * st * (.32 + .04 * math.sin(t * .7 + k)))[..., None])
    # 24-28 mist drifts through the valleys
    mk = sum(ease_out(sn(i) / 1.2) for i in range(24, 29)) / 5
    if mk > 0:
        off = int(t * 12 * D) % W
        out = screen(out, np.array([1, .96, .9]), (mist[:, off:off + W] * hills * mk * .22)[..., None])
    # 29-30 warm light catches the forest's crown
    rk = sum(ease_out(sn(i) / 1.0) for i in (29, 30)) / 2
    if rk > 0:
        out = screen(out, np.array([1, .8, .5]), (ridge_rim * rk * .35)[..., None])
    # 31-33 the light breathes
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .25 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .6, 0, 1), (20, 20, 0))
        out = screen(out, 1, glow * (min(1, s / 1.2) * .5 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'light.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'La ilaha illallah', outp, stills=st)
