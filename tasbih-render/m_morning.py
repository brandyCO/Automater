"""Morning adhkar: sunrise over a sea of clouds (Pexels 14024555). 33 steps: the sun rises, clouds roll in, the hill wakes."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '14024555.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D
lum = img @ np.array([.3, .55, .15], np.float32)
sat = img.max(-1) - img.min(-1)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

bl = gaussian_filter(lum, 1.5)
ridge = np.full(W, S(760), np.float32); ctop = np.full(W, S(800), np.float32)
for x in range(W):
    idx = np.where(bl[int(S(690)):int(S(800)), x] < .5)[0]
    if len(idx): ridge[x] = idx[0] + int(S(690))
    idx = np.where(bl[int(ridge[x]):int(S(900)), x] > .66)[0]
    ctop[x] = ridge[x] + (idx[0] if len(idx) else S(40))
ridge = gaussian_filter(ridge, 1); ctop = gaussian_filter(ctop, 2)
grass = sm(Y1 > 1390 - .15 * X1, 6)
low = sm(YY >= ctop[None, :], 1.5) * (1 - grass)
cloudy = np.clip((lum - .58) / .1, 0, 1) * np.clip((.25 - sat) / .08, 0, 1) * (Y1 < 1250)
layers, rest = {}, np.ones((H, W), np.float32)
for k, m in [('grass', grass), ('clouds', low * sm(cloudy, 1.5)), ('veg', low), ('mtn', sm(YY >= ridge[None, :], 1.2))]:
    a = np.clip(m, 0, 1) * rest; layers[k] = a; rest = rest - a
layers['sky'] = rest
vegL = layers['veg'] * sm(X1 < 560, 20); vegR = layers['veg'] - vegL

SX, SY = 520, 445  # sun
dsun = np.hypot(X1 - SX, Y1 - SY)
sunm = np.clip((260 - dsun) / 120, 0, 1)
sky_ns = nblur(img, layers['sky'] * (1 - sunm), 40)  # sky without the sun
sun = (img - sky_ns) * sunm[..., None]
dimf = lambda a: np.clip((a @ np.array([.3, .55, .15], np.float32))[..., None] * np.array([.5, .55, .78]) * .7 + a * .15, 0, 1)
sky_dim = dimf(sky_ns)
rng = np.random.default_rng(21)
sheen_n = gaussian_filter(rng.normal(0, 1, (H, W)).astype(np.float32), 6); sheen_n = np.clip(sheen_n / sheen_n.std(), 0, 3)
tl = Timeline(33)


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    # 1-6 the sun climbs from behind the mountains and the sky warms with it
    rise_p = sum(ease_io(sn(i) / .8) for i in range(1, 7)) / 6
    if sn(1) > 0:
        warm = ease_io(rise_p)
        sky = sky_dim * (1 - warm) + sky_ns * warm
        dy = (1 - rise_p) * S(380)
        sa = warp(sunm, 0, -dy)[..., None] * (.6 + .4 * warm)
        sky = sky * (1 - sa) + warp(img, 0, -dy) * sa
        out = lay(out, sky, layers['sky'] * ease_out(sn(1) / 1.0))
        glow = np.exp(-np.hypot(X1 - SX, Y1 - SY - dy / D) / 180)
        out = screen(out, np.array([1, .85, .55]), (glow * .35 * (1 - .6 * warm))[..., None])
    # 7-8 the mountain line, then the light reaches it
    s = sn(7)
    if s > 0:
        lit = ease_io(sn(8) / 1.2) if sn(8) > 0 else 0
        out = lay(out, dimf(img) * (1 - lit) + img * lit, layers['mtn'] * ease_out(s / .8))
    # 9-14 the sea of clouds rolls in from the right
    cl = sum(ease_out(sn(i) / .9) for i in range(9, 15)) / 6
    if cl > 0:
        front = 1080 - cl * 1250
        dx = (np.sin(Y1 * .02 + t * .5) * 3 + (1 - cl) * 40) * D
        out = lay(out, warp(img, dx, 0), warp(layers['clouds'], dx, 0) * np.clip((X1 - front) / 160, 0, 1))
    # 15-18 the near hill and trees on the left wake, bottom up; 19-21 the bushes on the right
    for m, taps, base in ((vegL, range(15, 19), 1420), (vegR, range(19, 22), 1280)):
        g = sum(ease_out(sn(i) / .8) for i in taps) / len(taps)
        if g <= 0: continue
        top = base - g * 620
        sway = np.sin(t * 1.1 + X1 * .01) * np.clip((1300 - Y1) / 300, 0, 1) * 1.5 * D
        out = lay(out, warp(img, sway, 0), m * np.clip((Y1 - top) / 70, 0, 1))
    # 22-25 the meadow grows up the slope, swaying
    g = sum(ease_out(sn(i) / .9) for i in range(22, 26)) / 4
    if g > 0:
        top = 1920 - g * 760
        sway = np.sin(t * 1.4 + X1 * .015 + Y1 * .01) * 1.6 * D
        out = lay(out, warp(img, sway, 0), layers['grass'] * np.clip((Y1 - top) / 80, 0, 1))
    # 26-30 golden light sweeps across the grass and the sun's halo widens
    sw = sum(ease_out(sn(i) / 1.0) for i in range(26, 31)) / 5
    if sw > 0:
        band = np.exp(-(((X1 + (Y1 - 1300) * .6) - ((t * 140) % 1800 - 300)) / 220) ** 2)
        out = screen(out, np.array([1, .9, .55]), (band * layers['grass'] * sheen_n * .12 * sw)[..., None])
        out = screen(out, np.array([1, .92, .7]), (np.exp(-dsun / 420) * .25 * sw)[..., None])
    # 31-33 morning glow
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .25 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .6, 0, 1), (18, 18, 0))
        out = screen(out, 1, glow * (min(1, s / 1.2) * .45 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'morning.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'Morning adhkar', outp, stills=st)
