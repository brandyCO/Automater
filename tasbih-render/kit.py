"""Shared kit for 'each tasbih brings one real element of the photo to life' previews.
A scene defines masks (soft, float32 HxW) and a list of timed effects. Rendering is
split across machines with SLICE/SLICES env vars (GitHub Actions)."""
import math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, map_coordinates

W, H = 720, 1280
FPS = 60
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
DARK = np.array([4, 6, 10], np.float32) / 255


def load(path):
    return np.asarray(Image.open(path).convert('RGB').resize((W, H), Image.LANCZOS), np.float32) / 255


def S(v):  # scale 1080-wide design coords to render coords
    return v * W / 1080


def poly_mask(pts, blur=6):
    im = Image.new('L', (W, H), 0)
    ImageDraw.Draw(im).polygon([(S(x), S(y)) for x, y in pts], fill=255)
    m = np.asarray(im, np.float32) / 255
    return gaussian_filter(m, blur) if blur else m


def ease_out(u): u = min(max(u, 0.0), 1.0); return 1 - (1 - u) ** 3
def ease_io(u): u = min(max(u, 0.0), 1.0); return u * u * (3 - 2 * u)
def ease_back(u, s=1.5):
    u = min(max(u, 0.0), 1.0); return 1 + (s + 1) * (u - 1) ** 3 + s * (u - 1) ** 2


def warp(img, dx, dy):
    X = np.clip(XX + dx, 0, W - 1); Y = np.clip(YY + dy, 0, H - 1)
    if img.ndim == 2: return map_coordinates(img, [Y, X], order=1)
    return np.stack([map_coordinates(img[..., c], [Y, X], order=1) for c in range(3)], -1)


def comp(out, src, a):
    a = np.clip(a, 0, 1)[..., None]
    return out * (1 - a) + src * a


def screen(out, col, a):
    a = np.clip(a, 0, 1)
    if a.ndim == 2: a = a[..., None]
    return 1 - (1 - out) * (1 - np.clip(col * a, 0, 1))


def sparkle_layer(img, mask, thr=.05):
    from scipy.ndimage import median_filter
    R = np.clip(img - median_filter(img, size=(5, 5, 1)), 0, 1)
    return R * mask[..., None]


def motes(t, n, seed, region_mask, start, col=(1, .95, .75), rise=18, size=(1.5, 4)):
    """Floating light motes that fade in after `start`, drifting gently upward."""
    rng = np.random.default_rng(seed)
    out = np.zeros((H, W), np.float32)
    ys, xs = np.where(region_mask > .5)
    if len(xs) == 0: return out[..., None] * 0
    idx = rng.choice(len(xs), n)
    for k, i in enumerate(idx):
        st = start + rng.uniform(0, .6)
        if t < st: continue
        a = ease_out((t - st) / .6) * (.6 + .4 * math.sin(t * rng.uniform(1, 2.5) + k)) * (1 + 2.5 * math.exp(-((t - st - .1) / .12) ** 2))
        x = xs[i] + math.sin(t * .5 + k) * 6; y = ys[i] - (t - st) * rise
        if 0 <= int(y) < H and 0 <= int(x) < W:
            out[int(y), int(x)] += a * rng.uniform(*size) * 4
    g = gaussian_filter(out, 2.2) * 2.2 + gaussian_filter(out, 7) * 1.2
    return np.clip(g, 0, 1)[..., None] * np.array(col, np.float32)


def overlay(arr, count, total, label, press):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255 + .5).astype(np.uint8)).convert('RGBA')
    ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    F = os.environ.get('FONT_DIR', '/usr/share/fonts/opentype/inter/')
    r = 88 * (1 - .07 * press); cx, cy = W / 2, H * .78
    d.ellipse((cx - r - 10, cy - r - 10, cx + r + 10, cy + r + 10), outline=(255, 255, 255, int(50 + 140 * press)), width=2)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(10, 12, 20, 140), outline=(255, 255, 255, 140), width=3)
    f = ImageFont.truetype(F + 'Inter-SemiBold.otf', 46); t = str(count); w = d.textlength(t, font=f); d.text((cx - w / 2, cy - 35), t, font=f, fill=(255, 255, 255, 240))
    f = ImageFont.truetype(F + 'Inter-Medium.otf', 20); t = f'of {total}'; w = d.textlength(t, font=f); d.text((cx - w / 2, cy + 18), t, font=f, fill=(255, 255, 255, 170))
    f = ImageFont.truetype(F + 'Inter-SemiBold.otf', 28); w = d.textlength(label, font=f); d.text((cx - w / 2, cy - r - 58), label, font=f, fill=(255, 255, 255, 225))
    return Image.alpha_composite(im, ov).convert('RGB')


class Timeline:
    def __init__(self, n=33, tap=.55, t0=.6, tail=3.4):
        self.n = n; self.taps = [t0 + i * tap for i in range(n)]; self.dur = self.taps[-1] + tail

    def since(self, i, t):  # i is 1-based tap number
        return t - self.taps[i - 1]

    def count(self, t): return sum(1 for x in self.taps if x <= t)

    def press(self, t):
        last = max([x for x in self.taps if x <= t], default=-9)
        return math.exp(-((t - last) / .08) ** 2)


def render(frame_fn, tl, label, outp, stills=None):
    if stills:
        ims = [overlay(frame_fn(t), tl.count(t), tl.n, label, tl.press(t)) for t in stills]
        tw, th = 216, 384
        sh = Image.new('RGB', (len(ims) * tw, th))
        for i, im in enumerate(ims): sh.paste(im.resize((tw, th), Image.LANCZOS), (i * tw, 0))
        sh.save(outp, quality=90)
        return
    nf = int(tl.dur * FPS); a, b = 0, nf
    if os.environ.get('SLICES'):
        n, i = int(os.environ['SLICES']), int(os.environ['SLICE']); step = -(-nf // n); a, b = i * step, min(nf, (i + 1) * step)
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-movflags', '+faststart', outp], stdin=subprocess.PIPE)
    for f in range(a, b):
        t = f / FPS
        p.stdin.write(np.asarray(overlay(frame_fn(t), tl.count(t), tl.n, label, tl.press(t))).tobytes())
    p.stdin.close(); p.wait()


def lay(out, src, a):
    """Add one piece of a partition on top of the dark base (soft seams between pieces stay exact)."""
    return out + (src - DARK) * np.clip(a, 0, 1)[..., None]


def nblur(a, m, s):
    return gaussian_filter(a * m[..., None], (s, s, 0)) / (gaussian_filter(m, s)[..., None] + 1e-4)


_CX, _CY = W / 2, H * .45
_DC = np.hypot(XX - _CX, YY - _CY)


def finale(out, t, tl, col=(1, .9, .7), seed=1):
    """Last three taps, each clearly visible: 31 a light sweep left to right, 32 right to left
    (each leaves the picture a little richer), 33 the finale burst, then the picture breathes."""
    col = np.array(col, np.float32)
    out = np.clip(out, 0, 1)
    lum = out @ np.array([.3, .55, .15], np.float32)
    rich = 0
    for i, d in ((tl.n - 2, 1), (tl.n - 1, -1)):
        s = tl.since(i, t)
        if s <= 0: continue
        rich += ease_out(s / .9)
        if s < 1.5:
            pos = -250 + s / 1.2 * (W + 500)
            proj = (XX if d > 0 else W - XX) + (YY - H / 2) * .3
            band = np.exp(-((proj - pos) / 130) ** 2)
            out = screen(out, col, (band * (.22 + .6 * lum ** 1.5))[..., None] * .9)
    if rich:
        m = out.mean(-1, keepdims=True)
        out = np.clip(out + (out - m) * .07 * rich + .015 * rich * col, 0, 1)
    s = tl.since(tl.n, t)
    if s > 0:
        ring = np.exp(-((_DC - s * 950) / 70) ** 2) * math.exp(-s / .9) * .9
        flash = math.exp(-s / .3) * .3
        out = screen(out, col, (ring + flash)[..., None])
        rng = np.random.default_rng(seed)
        sp = np.zeros((H, W), np.float32)
        ys, xs = np.where(lum > np.quantile(lum, .8))
        for k, j in enumerate(rng.choice(len(xs), 70)):
            st = rng.uniform(0, .5); u = s - st
            if u <= 0: continue
            a = math.exp(-((u - .12) / .1) ** 2) * 1.6 + .35 * (.5 + .5 * math.sin(t * rng.uniform(1.5, 3) + k)) * min(1, u / .3)
            sp[ys[j], xs[j]] += a
        out = screen(out, np.ones(3, np.float32), (gaussian_filter(sp, 1.6) * 6 + gaussian_filter(sp, 6) * 4)[..., None])
        breath = .5 + .5 * math.sin((s - .8) * 1.6)
        glow = gaussian_filter(np.clip(out - .55, 0, 1), (16, 16, 0))
        out = screen(out, col, glow * (.35 + .2 * breath * min(1, s / 1.5)))
    return np.clip(out, 0, 1)
