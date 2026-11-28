"""3D tasbih puzzle: thick bevelled pieces fly from the button, land, fuse into the photo.
The outer edge of the finished area stays raised so the next piece docks onto it."""
import math, sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, map_coordinates, shift as nd_shift
import puzzle as pz
pz.TAB = [((0.36, 0), (0.44, 0.0), (0.42, 0.08)), ((0.36, 0.20), (0.40, 0.33), (0.50, 0.33)),
          ((0.60, 0.33), (0.64, 0.20), (0.58, 0.08)), ((0.56, 0.0), (0.64, 0), (1.0, 0))]

W, H = 720, 1280
pz.W, pz.H = W, H
FPS = 60
TO_LIGHT = np.array([-.55, -.83])  # light from top-left (x, y)
T = 11  # thickness
import os
CALM = os.environ.get('CALM') == '1'
GOLD = np.array([1, .84, .5], np.float32)
WHITE = np.array([1, 1, 1], np.float32)
SPARK = [np.array(c, np.float32) for c in ((1, 1, 1), (1, .85, .45), (1, .6, .8), (.55, .9, 1))]


def bevel(m, k=1.0, s=2.2):
    b = gaussian_filter(m, s)
    gy, gx = np.gradient(b)
    d = (gx * TO_LIGHT[0] + gy * TO_LIGHT[1]) * 6
    hi = np.clip(-d, 0, 1) * k; sh = np.clip(d, 0, 1) * k
    return hi, sh


def ease_out(u): u = min(max(u, 0), 1); return 1 - (1 - u) ** 3


class Board:
    def __init__(self, photo, n, label):
        self.img = np.asarray(Image.open(photo).convert('RGB').resize((W, H), Image.LANCZOS), np.float32) / 255
        self.n, self.label = n, label
        img, masks, polys, cents = pz.build(photo, n)
        self.img = img; self.masks = masks; self.cents = cents
        dark = np.array([5, 6, 12], np.float32) / 255
        hint = gaussian_filter(img, (10, 10, 0)) * .24 + dark * .76
        sr, sa = pz.outline(polys, 2.0, (1, 1, 1, .10))
        self.board = hint * (1 - sa[..., None]) + sr
        self.polys = polys
        from scipy.ndimage import median_filter
        self.sparkle = np.clip(img - median_filter(img, size=(5, 5, 1)), 0, 1) * 1.2
        self.phase = gaussian_filter(np.random.default_rng(1).uniform(0, 12, (H, W)).astype(np.float32), 1.2)
        # per-piece tiles (bbox) for flight
        self.tiles = []
        for m in masks:
            ys, xs = np.where(m > .01)
            y0, y1, x0, x1 = max(0, ys.min() - 4), min(H, ys.max() + 5), max(0, xs.min() - 4), min(W, xs.max() + 5)
            mm = m[y0:y1, x0:x1]
            hi, sh = bevel(mm, 1.6, 4.5)
            gl = np.clip(gaussian_filter(mm, 1) - gaussian_filter(mm, 5), 0, 1) * 2.5  # glossy edge line
            face = img[y0:y1, x0:x1] * (1 - sh[..., None] * .45)
            face = 1 - (1 - face) * (1 - WHITE * np.clip(hi * .75 + gl * .25, 0, 1)[..., None])
            wall = img[y0:y1, x0:x1] * .62 + WHITE * .10
            self.tiles.append((y0, x0, mm, face, wall))

    def placed_frame(self, P):
        img = self.img
        out = self.board.copy()
        # drop shadow of the raised finished area onto the empty board
        shd = gaussian_filter(nd_shift(P, (12, 8), order=1), 7) * (1 - P)
        out *= (1 - shd[..., None] * .7)
        # side walls (bottom/right) of the raised area
        wall = np.zeros_like(P)
        for k in range(1, T + 1):
            wall = np.maximum(wall, nd_shift(P, (k, k * .6), order=1))
        wall = np.clip(wall - P, 0, 1)
        wcol = gaussian_filter(img, (2, 2, 0)) * .55 + WHITE * .08
        out = out * (1 - wall[..., None]) + wcol * wall[..., None]
        out = out * (1 - P[..., None]) + img * P[..., None]
        hi, sh = bevel(P, 1.6, 4.5)
        out = out * (1 - sh[..., None] * .45)
        out = 1 - (1 - out) * (1 - WHITE * hi[..., None] * .7)
        return out

    def draw_flying(self, out, i, u, bounce=None):
        y0, x0, mm, face, wall = self.tiles[i]
        th, tw = mm.shape
        tx, ty = self.cents[i]
        bx, by = W / 2, H * .78
        # arc from the button to the slot, lifted toward the camera
        if CALM:  # piece is gently lowered into its own slot
            e = ease_out(u); h = (1 - e) * .45
            px, py = tx, ty - (1 - e) * 26
            sc = 1 + .16 * (1 - e)
            rot = (1 - e) * math.radians(4)
        else:
            h = math.sin(math.pi * u) * .5 + (1 - u) * .25
            px = bx + (tx - bx) * ease_out(u); py = by + (ty - by) * ease_out(u) - math.sin(math.pi * u) * 120
            sc = (.35 + .65 * ease_out(u)) * (1 + .3 * h)
            rot = (1 - ease_out(u)) * math.radians(28)
        sx = sy = 1.0
        if bounce is not None:  # landing squash-and-stretch
            b = bounce
            amp = math.exp(-b / .12) * math.cos(b * 28)
            sx, sy = 1 + .10 * amp, 1 - .10 * amp
            h = max(0, .08 * math.exp(-b / .1)); sc = 1.0; px, py = tx, ty; rot = 0
        # shadow on the board (offset grows with height)
        cos, sin = math.cos(rot), math.sin(rot)
        ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
        R = int(max(th, tw) * sc * .8 + 60)
        Y0, Y1, X0, X1 = max(0, int(py) - R), min(H, int(py) + R), max(0, int(px) - R), min(W, int(px) + R)
        if Y1 <= Y0 or X1 <= X0: return out
        yy, xx = ys[Y0:Y1, X0:X1], xs[Y0:Y1, X0:X1]
        def sample(arr, ox, oy, order=1):
            dx, dy = (xx - px - ox) / (sc * sx), (yy - py - oy) / (sc * sy)
            lx = cos * dx + sin * dy + (tx - x0); ly = -sin * dx + cos * dy + (ty - y0)
            if arr.ndim == 2: return map_coordinates(arr, [ly, lx], order=order, cval=0)
            return np.stack([map_coordinates(arr[..., c], [ly, lx], order=order, cval=0) for c in range(3)], -1)
        so = 10 + 70 * h
        sm = gaussian_filter(sample(mm, so * .6, so), 4 + 14 * h) * (.55 - .2 * h) * (min(1, u / .35) if CALM and bounce is None else 1)
        reg = out[Y0:Y1, X0:X1]
        reg *= (1 - sm[..., None])
        # extrusion: stacked walls
        thick = T * sc * 1.3
        for k in range(int(thick), 0, -1):
            a = sample(mm, k * .6, k)
            wv = sample(wall, k * .6, k)
            if CALM and bounce is None: a = a * min(1, u / .35)
            reg[:] = reg * (1 - a[..., None]) + wv * a[..., None] * (.8 + .2 * (1 - k / thick))
        a = sample(mm, 0, 0); f = sample(face, 0, 0)
        if CALM and bounce is None:
            fa = min(1, u / .35); a = a * fa
        reg[:] = reg * (1 - a[..., None]) + f * a[..., None] * 1.0
        rim = np.clip(gaussian_filter(a, 1.5) - a, 0, 1) * 4
        reg[:] = 1 - (1 - reg) * (1 - np.clip(rim[..., None] * WHITE * .7, 0, 1))
        return out


def overlay(arr, count, total, label, press):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255 + .5).astype(np.uint8)).convert('RGBA')
    ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    F = os.environ.get('FONT_DIR', '/usr/share/fonts/opentype/inter/')
    r = 88 * (1 - .07 * press); cx, cy = W / 2, H * .78
    d.ellipse((cx - r - 10, cy - r - 10, cx + r + 10, cy + r + 10), outline=(255, 220, 150, int(50 + 150 * press)), width=2)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(10, 12, 20, 150), outline=(255, 255, 255, 140), width=3)
    f = ImageFont.truetype(F + 'Inter-SemiBold.otf', 46); t = str(count); w = d.textlength(t, font=f); d.text((cx - w / 2, cy - 35), t, font=f, fill=(255, 255, 255, 240))
    f = ImageFont.truetype(F + 'Inter-Medium.otf', 20); t = f'of {total}'; w = d.textlength(t, font=f); d.text((cx - w / 2, cy + 18), t, font=f, fill=(255, 255, 255, 170))
    f = ImageFont.truetype(F + 'Inter-SemiBold.otf', 28); w = d.textlength(label, font=f); d.text((cx - w / 2, cy - r - 58), label, font=f, fill=(255, 255, 255, 225))
    return Image.alpha_composite(im, ov).convert('RGB')


def run(photo, n, label, outp, stills=None):
    B = Board(photo, n, label)
    TAP, T0, FLY = .55, .5, .42
    taps = [T0 + i * TAP for i in range(n)]
    lands = [t + FLY for t in taps]
    dur = lands[-1] + 2.6
    cache = {}
    def placed_union(k):
        if k not in cache:
            P = np.zeros((H, W), np.float32)
            for m in B.masks[:k]: P = np.maximum(P, m)
            cache.clear(); cache[k] = (P, B.placed_frame(P))
        return cache[k]
    def frame(t):
        k = sum(1 for x in lands if x <= t)
        P, base = placed_union(k)
        out = base.copy()
        # fuse: the newest piece's own seam/bevel melts into the picture
        if k:
            s = t - lands[k - 1]
            if s < .32:
                out = B.draw_flying(out, k - 1, 1.0, bounce=s)
            if s < .7:
                cx0, cy0 = B.cents[k - 1]
                rng = np.random.default_rng(k)
                for j in range(6 if CALM else 12):
                    ang = rng.uniform(0, 6.28); sp = rng.uniform(90, 190); col = SPARK[j % 4]
                    q = min(1, s / .6); d = sp * (1 - (1 - q) ** 2)
                    x = cx0 + math.cos(ang) * d; y = cy0 + math.sin(ang) * d - 30 * q
                    r = (14 + 6 * (j % 3)) * (1 - q * .8) + 1
                    x0_, y0_ = int(max(0, x - 3 * r)), int(max(0, y - 3 * r)); x1_, y1_ = int(min(W, x + 3 * r)), int(min(H, y + 3 * r))
                    if x1_ <= x0_ or y1_ <= y0_: continue
                    yy, xx = np.mgrid[y0_:y1_, x0_:x1_].astype(np.float32)
                    ax_, ay_ = np.abs(xx - x), np.abs(yy - y)
                    star = np.clip(1 - (np.sqrt(ax_) + np.sqrt(ay_)) / math.sqrt(r) * .9, 0, 1) ** 1.5
                    star += np.exp(-(ax_ ** 2 + ay_ ** 2) / (r * r * .8)) * .5
                    reg = out[y0_:y1_, x0_:x1_]
                    reg[:] = 1 - (1 - reg) * (1 - np.clip(star[..., None] * col, 0, 1))
            if .32 <= s < .8:
                s = s - .32
                m = B.masks[k - 1]
                hi, sh = bevel(m, 1.6, 4.5)
                f = 1 - ease_out(s / .45)
                out = out * (1 - sh[..., None] * .5 * f)
                out = 1 - (1 - out) * (1 - WHITE * hi[..., None] * .7 * f)
                ring = np.clip(gaussian_filter(m, 6) - m, 0, 1) * 2.5 * math.exp(-s / .18)
                out = 1 - (1 - out) * (1 - np.clip(ring[..., None] * np.array([1, .95, .8]) * 1.6, 0, 1))
        for i in range(n):
            if taps[i] <= t < lands[i]:
                out = B.draw_flying(out, i, (t - taps[i]) / FLY)
        if k == n:
            s = t - lands[-1]
            # the finished picture comes alive: slow breath-zoom + twinkling highlights
            z = 1.0
            ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
            Y = (ys - H / 2) / z + H / 2; X = (xs - W / 2) / z + W / 2
            alive = np.stack([map_coordinates(B.img[..., c], [Y, X], order=1) for c in range(3)], -1)
            tw = B.sparkle * (0.5 + 0.9 * (0.5 + 0.5 * np.sin(t * 3.1 + B.phase)))[..., None] * min(1, s / .8)
            out = alive + tw
            glow = gaussian_filter(np.clip(B.img - .45, 0, 1), (16, 16, 0))
            out = 1 - (1 - out) * (1 - glow * (.5 + .6 * math.exp(-((s - .4) / .45) ** 2)))
        cnt = sum(1 for x in taps if x <= t)
        last = max([x for x in taps if x <= t], default=-9)
        press = math.exp(-((t - last) / .08) ** 2)
        return overlay(out, cnt, n, label, press)
    if stills:
        return [frame(t) for t in stills]
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-movflags', '+faststart', outp], stdin=subprocess.PIPE)
    nf = int(dur * FPS); a, b = 0, nf
    if os.environ.get('SLICES'):
        S, i = int(os.environ['SLICES']), int(os.environ['SLICE']); step = -(-nf // S); a, b = i * step, min(nf, (i + 1) * step)
    for f in range(a, b):
        p.stdin.write(np.asarray(frame(f / FPS)).tobytes())
    p.stdin.close(); p.wait()


if __name__ == '__main__':
    photo, n, label, outp = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
    if len(sys.argv) > 5:
        ts = [float(x) for x in sys.argv[5].split(',')]
        ims = run(photo, n, label, outp, ts)
        tw, th = 270, 480
        sh = Image.new('RGB', (len(ims) * (tw + 10) + 10, th + 20), (10, 10, 12))
        for i, im in enumerate(ims):
            im.save(outp.replace('.jpg', f'-{i}.jpg'), quality=92)
            sh.paste(im.resize((tw, th), Image.LANCZOS), (10 + i * (tw + 10), 10))
        sh.save(outp, quality=90)
    else:
        run(photo, n, label, outp)
