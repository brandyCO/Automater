"""Staged motion preview: SubhanAllah (Milky Way over a lake), 33 taps.
Each tap brings one real element of the photo to life."""
import math, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, median_filter, label, center_of_mass, map_coordinates
import kit
from kit import finale, Timeline
_TL = Timeline(33)

W, H = 720, 1280
FPS = 60
img = np.asarray(Image.open(sys.argv[1]).convert('RGB').resize((W, H), Image.LANCZOS), np.float32) / 255
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
WATER = int(1218 * H / 1920)
lum = img @ np.array([.3, .55, .15], np.float32)

# --- ridge (sky above, mountains below) per column
bB = gaussian_filter(img[..., 2], 2)
ridge = np.full(W, WATER, np.int32)
for x in range(W):
    col = bB[int(760 * H / 1920):WATER, x]
    idx = np.where(col < .33)[0]
    if len(idx): ridge[x] = idx[0] + int(760 * H / 1920)
ridge = np.minimum(gaussian_filter(ridge.astype(np.float32), 1.5).astype(np.int32), WATER)
sky_m = (YY < ridge[None, :]).astype(np.float32)
mtn_m = ((YY >= ridge[None, :]) & (YY < WATER)).astype(np.float32)
lake_m = (YY >= WATER).astype(np.float32)
soft = lambda m, s=1.2: gaussian_filter(m, s)
sky_ms, mtn_ms, lake_ms = soft(sky_m), soft(mtn_m), soft(lake_m)

# --- stars = small bright residuals in the sky
med = median_filter(img, size=(7, 7, 1))
R = np.clip(img - med, 0, 1)
rl = R @ np.array([.3, .55, .15], np.float32)
starmask = (rl > .05) * sky_m
lab, n = label(starmask)
cents = center_of_mass(rl, lab, range(1, n + 1))
from scipy.ndimage import maximum as _mx
bright = np.array(_mx(rl, lab, range(1, n + 1)))
print('stars', n)
starless = img - R * gaussian_filter(starmask, .6)[..., None] * 1.0

# --- smooth night sky vs Milky Way detail (normalized blur of sky only)
def nblur(a, m, s):
    num = gaussian_filter(a * m[..., None], (s, s, 0)); den = gaussian_filter(m, s)[..., None] + 1e-4
    return num / den
sky_smooth = nblur(starless, sky_m, 45)
MW = (starless - sky_smooth) * sky_m[..., None]

CX, CY = W / 2, H / 2
# Milky Way band axis: from lower-left to upper-right, reveal from its middle outward
p0 = np.array([140, 760]) * W / 1080; p1 = np.array([1060, 120]) * W / 1080
ax = (p1 - p0) / np.linalg.norm(p1 - p0); mid = (p0 + p1) / 2
band_t = ((XX - mid[0]) * ax[0] + (YY - mid[1]) * ax[1])
band_t = np.abs(band_t) / (np.abs(band_t).max())

# star groups by distance from centre
stars = [(c[1], c[0], b) for c, b in zip(cents, bright)]
stars.sort(key=lambda s: math.hypot(s[0] - CX, s[1] - CY * .75))
NG = 20
groups = [stars[int(len(stars) * g / NG):int(len(stars) * (g + 1) / NG)] for g in range(NG)]
# per-star alpha map built from discs, so each group can fade separately
gmaps = []
for g in groups:
    m = np.zeros((H, W), np.float32)
    for (x, y, b) in g:
        xi, yi = int(round(x)), int(round(y))
        if 0 <= xi < W and 0 <= yi < H: m[yi, xi] = 1
    gmaps.append(np.clip(gaussian_filter(m, 2.2) * 40, 0, 1) * starmask.astype(np.float32) + np.clip(gaussian_filter(m, 2.2) * 40, 0, 1) * .0)
# brightest stars get a flare when they ignite
flares = sorted(stars, key=lambda s: -s[2])[:30]

# --- timeline
TAP = .55
T0 = .6
ntaps = 33
t_tap = [T0 + i * TAP for i in range(ntaps)]
DUR = t_tap[-1] + 3.2


def ease_out(u): u = np.clip(u, 0, 1); return 1 - (1 - u) ** 3
def ease_back(u, s=1.6):
    u = np.clip(u, 0, 1); return 1 + (s + 1) * (u - 1) ** 3 + s * (u - 1) ** 2
def since(i, t): return t - t_tap[i]

dark = np.array([4, 5, 12], np.float32) / 255
import os
F = os.environ.get('FONT_DIR', '/usr/share/fonts/opentype/inter/')
fnt = ImageFont.truetype(F + 'Inter-SemiBold.otf', 44); fs = ImageFont.truetype(F + 'Inter-Medium.otf', 20); fl = ImageFont.truetype(F + 'Inter-SemiBold.otf', 28)
tw_phase = np.random.default_rng(3).uniform(0, 6.28, (H, W)).astype(np.float32)
tw_phase = gaussian_filter(tw_phase, 1.5)


def frame(t):
    out = np.broadcast_to(dark, (H, W, 3)).copy()
    # 1 sky deepens in
    u = ease_out(since(0, t) / 1.2)
    if u > 0:
        above = soft((YY < WATER).astype(np.float32), 3)[..., None] * u
        out = out * (1 - above) + sky_smooth * above
    # Milky Way glows in from its middle, one segment per tap (taps 5-24)
    mwp = sum(ease_out(since(i, t) / .5) for i in range(4, 24)) / 20
    if mwp > 0:
        mk = np.clip((mwp * 1.15 - band_t) / .15, 0, 1)
        out = out + MW * (mk * sky_ms)[..., None]
    # stars ignite, one group per tap, with a flash + gentle twinkle afterward
    for gi in range(NG):
        s = since(4 + gi, t)
        if s <= 0: continue
        a = ease_out(s / .35) * (1 + 1.6 * math.exp(-((s - .12) / .09) ** 2))
        tw = .82 + .18 * np.sin(t * 2.4 + tw_phase * 3)
        out = out + R * (gmaps[gi] * a * tw)[..., None]
    # 2-3 mountains rise from behind the water line and settle
    SPL = 1 / (1 + np.exp(-(XX - W * .57) / 14))
    for i, side in ((1, 1 - SPL), (2, SPL)):
        s = since(i, t)
        if s <= 0: continue
        u = ease_back(s / 1.0)
        dy = (1 - u) * 140
        a = ease_out(s / .4)
        m = mtn_ms * side
        if dy != 0:
            ys = np.clip(YY - dy, 0, H - 1)
            mm = map_coordinates(m, [ys, XX], order=1) * (YY < WATER)
            src = np.stack([map_coordinates(img[..., c], [ys, XX], order=1) for c in range(3)], -1)
        else:
            mm, src = m, img
        mm = mm * a
        out = out * (1 - mm[..., None]) + src * mm[..., None]
    # 4 lake opens with ripples from the centre of the shore
    s = since(3, t)
    if s > 0:
        rad = ease_out(s / 1.6) * 900
        d = np.hypot(XX - CX, (YY - WATER) * 2.2)
        reveal = np.clip((rad - d) / 120, 0, 1) * lake_ms
        clear = sum(ease_out(since(i, t) / .6) for i in range(24, 30)) / 6  # reflection clears band by band
        amp = 6 * math.exp(-s / 2.5) + 1.2 + 0 * clear
        dx = np.sin(d * .06 - s * 5) * amp * np.exp(-d / 700) + np.sin(YY * .15 + t * 1.3) * 1.2
        xs = np.clip(XX + dx, 0, W - 1)
        src = np.stack([map_coordinates(img[..., c], [YY, xs], order=1) for c in range(3)], -1)
        dim = gaussian_filter(src, (6, 6, 0)) * .45
        band = np.clip((clear * 1.1 - (YY - WATER) / (H - WATER)) / .12, 0, 1)
        lake = dim * (1 - band[..., None]) + src * band[..., None]
        out = out * (1 - reveal[..., None]) + lake * reveal[..., None]
    # 31 shooting star
    s = since(30, t)
    if 0 < s < 1.1:
        u = ease_out(s / .9)
        x0, y0 = 620 - 420 * u, 120 + 210 * u
        tail = 160
        for k in range(40):
            q = k / 39; x, y = x0 + tail * q * .9, y0 - tail * q * .45
            r = (1 - q) * 2.2 + .4
            g = np.exp(-((XX - x) ** 2 + (YY - y) ** 2) / (2 * r * r)) * (1 - q) * (1 - max(0, s - .7) / .4)
            out = out + g[..., None] * np.array([1, .95, .85])
    out = finale(out, t, _TL, (.85, .9, 1))
    return np.clip(out, 0, 1)


def overlay(arr, t):
    im = Image.fromarray((arr * 255 + .5).astype(np.uint8)).convert('RGBA')
    ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    cnt = sum(1 for x in t_tap if x <= t)
    last = max([x for x in t_tap if x <= t], default=-9)
    press = math.exp(-((t - last) / .09) ** 2) if cnt else 0
    r = 88 * (1 - .06 * press); cx, cy = W / 2, H * .78
    d.ellipse((cx - r - 10, cy - r - 10, cx + r + 10, cy + r + 10), outline=(255, 255, 255, int(60 + 120 * press)), width=2)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(10, 12, 20, 140), outline=(255, 255, 255, 140), width=3)
    tx = str(cnt); w = d.textlength(tx, font=fnt); d.text((cx - w / 2, cy - 34), tx, font=fnt, fill=(255, 255, 255, 240))
    tx = 'of 33'; w = d.textlength(tx, font=fs); d.text((cx - w / 2, cy + 18), tx, font=fs, fill=(255, 255, 255, 170))
    tx = 'SubhanAllah'; w = d.textlength(tx, font=fl); d.text((cx - w / 2, cy - r - 62), tx, font=fl, fill=(255, 255, 255, 220))
    return Image.alpha_composite(im, ov).convert('RGB')


if __name__ == '__main__':
    st = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
    kit.render(frame, _TL, 'SubhanAllah', sys.argv[2], stills=st)
