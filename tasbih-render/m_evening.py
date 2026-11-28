"""Evening adhkar: crescent moon, stars and a pine (Pexels 13651742). 33 steps: night falls, the crescent fills in, stars come out."""
import math, sys
import numpy as np
from scipy.ndimage import gaussian_filter, median_filter, label, center_of_mass
from kit import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '13651742.jpg')
D = W / 1080
X1, Y1 = XX / D, YY / D
lum = img @ np.array([.3, .55, .15], np.float32)
sm = lambda m, s=3: gaussian_filter(m.astype(np.float32), s)

MX, MY, MR = 570, 912, 132
dm = np.hypot(X1 - MX, Y1 - MY)
from scipy.ndimage import binary_opening
tree = sm(binary_opening((gaussian_filter(lum, 3) > .085) & (Y1 > 1260) & (dm > 400), iterations=3), 1.5)
sky = 1 - tree
R = np.clip(img - median_filter(img, size=(5, 5, 1)), 0, 1)
rl = R @ np.array([.3, .55, .15], np.float32)
starmask = (rl > .04) & (dm > 260) & (sky > .5)
starless = img - R * sm(starmask, .6)[..., None]
moonzone = np.clip((1000 - dm) / 700, 0, 1) ** .7
sky_bg = nblur(starless, sky * (1 - np.clip((1050 - dm) / 60, 0, 1)), 40)
detail = starless - sky_bg
disc = np.clip((MR + 4 - dm) / 6, 0, 1)
lit = disc * np.clip((lum - .55) / .15, 0, 1)
angd = np.degrees(np.arctan2(Y1 - MY, X1 - MX))
halo = moonzone * (1 - disc)
# stars in groups, centre-out
lab, n = label(starmask)
cents = center_of_mass(rl, lab, range(1, n + 1))
order = np.argsort([math.hypot(c[1] - S(540), c[0] - S(912)) for c in cents])
NG = 16
gid = np.zeros(n + 1, np.int32)
for r, k in enumerate(order): gid[k + 1] = r * NG // n
gmap = gid[lab] * (lab > 0)
gmasks = [sm((gmap == g) & (lab > 0), .7) * 1.0 for g in range(NG)]
tw_phase = gaussian_filter(np.random.default_rng(3).uniform(0, 6.28, (H, W)).astype(np.float32), 1.5)
VX, VY = 478, 1078  # the bright planet beside the moon
dusk = np.stack([.09 + .25 * (Y1 / 1920) ** 2, .1 + .14 * (Y1 / 1920) ** 2, .26 + .12 * (Y1 / 1920)], -1).astype(np.float32)
tl = Timeline(33)


def frame(t):
    out = np.broadcast_to(DARK, (H, W, 3)).copy()
    sn = lambda i: tl.since(i, t)
    # 1 dusk, 2-4 night falls
    s = sn(1)
    if s > 0:
        night = sum(ease_io(sn(i) / 1.0) for i in (2, 3, 4)) / 3
        src = dusk * (1 - night) + (sky_bg + detail * (1 - moonzone)[..., None]) * night
        out = lay(out, src, sky * ease_out(s / 1.0))
    # 5 the dark side of the moon (earthshine), 6-8 the crescent lights from horn to horn
    s = sn(5)
    if s > 0:
        out = out + detail * (disc * (1 - lit) * ease_out(s / 1.2))[..., None]
        sweep = sum(ease_io(sn(i) / .8) for i in (6, 7, 8)) / 3
        if sweep > 0:
            ang = -25 + sweep * 200
            cres = lit * np.clip((ang - angd) / 45, 0, 1) * (angd > -60)
            cres = np.maximum(cres, lit * (sweep >= .999))
            out = out + detail * cres[..., None]
            out = out + detail * (halo * ease_io(sweep))[..., None]
    # 9 the bright planet beside it
    s = sn(9)
    if s > 0:
        pm = np.clip((22 - np.hypot(X1 - VX, Y1 - VY)) / 10, 0, 1)
        flash = 1 + 2.5 * math.exp(-((s - .15) / .12) ** 2)
        out = out + detail * (pm * ease_out(s / .4) * flash)[..., None]
    # 10-25 stars come out, one group per tap, then twinkle
    tw = .8 + .2 * np.sin(t * 2.2 + tw_phase * 3)
    for g in range(NG):
        s = sn(10 + g)
        if s <= 0: continue
        a = ease_out(s / .35) * (1 + 1.4 * math.exp(-((s - .12) / .09) ** 2))
        out = out + R * (gmasks[g] * a * tw)[..., None]
    # 26-29 the pine rises into the frame, swaying
    gr = sum(ease_out(sn(i) / .9) for i in range(26, 30)) / 4
    if gr > 0:
        top = 1920 - gr * 700
        sway = np.sin(t * .8) * np.clip((1700 - Y1) / 400, 0, 1) * 3 * D
        tm = warp(tree, sway, 0) * np.clip((Y1 - top) / 60, 0, 1)
        out = out * (1 - tm[..., None]) + warp(img, sway, 0) * tm[..., None]
    # 30 a shooting star
    s = sn(30)
    if 0 < s < 1.1:
        u = ease_out(s / .9)
        x0, y0 = S(900 - 520 * u), S(240 + 260 * u)
        for k in range(36):
            q = k / 35; x, y = x0 + S(220) * q * .9, y0 - S(220) * q * .45
            r = (1 - q) * 2 + .4
            gg = np.exp(-((XX - x) ** 2 + (YY - y) ** 2) / (2 * r * r)) * (1 - q) * (1 - max(0, s - .7) / .4)
            out = out + gg[..., None] * np.array([1, .95, .85]) * sky[..., None]
    # 31-33 moonlight breathes
    s = sn(31)
    if s > 0:
        pulse = math.exp(-((sn(33) - .5) / .6) ** 2) * .3 if sn(33) > 0 else 0
        glow = gaussian_filter(np.clip(out - .5, 0, 1), (20, 20, 0))
        out = screen(out, np.array([.85, .9, 1]), glow * (min(1, s / 1.2) * .5 + pulse))
    return np.clip(out, 0, 1)


if __name__ == '__main__':
    outp = sys.argv[2] if len(sys.argv) > 2 else 'evening.mp4'
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    render(frame, tl, 'Evening adhkar', outp, stills=st)
