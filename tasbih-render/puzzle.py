"""Tasbih puzzle: N real jigsaw pieces, one per tap, filling from the centre outward."""
import math, random, sys
import numpy as np, cairo
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter

W, H = 1080, 1920


def grid_for(n):
    best = None
    for c in range(2, 9):
        if n % c: continue
        r = n // c; asp = (W / c) / (H / r)
        sc = abs(math.log(asp))
        if best is None or sc < best[0]: best = (sc, c, r)
    return best[1], best[2]


def bez(p0, p1, p2, p3, k=14):
    return [tuple((1 - t) ** 3 * np.array(p0) + 3 * (1 - t) ** 2 * t * np.array(p1) + 3 * (1 - t) * t * t * np.array(p2) + t ** 3 * np.array(p3)) for t in np.linspace(0, 1, k)[1:]]


TAB = [((0.35, 0), (0.41, 0.02), (0.39, 0.10)), ((0.37, 0.18), (0.42, 0.27), (0.50, 0.27)),
       ((0.58, 0.27), (0.63, 0.18), (0.61, 0.10)), ((0.59, 0.02), (0.65, 0), (1.0, 0))]


def edge(a, b, sign, unit, rnd):
    """Points from a to b (excluding a) with a tab bulging to the left of travel * sign."""
    ax, ay = a; bx, by = b; L = math.hypot(bx - ax, by - ay)
    ux, uy = (bx - ax) / L, (by - ay) / L; nx, ny = uy, -ux
    j = rnd.uniform(-.04, .04)
    def P(u, v): return (ax + ux * L * (u + j * (0 < u < 1)) + nx * v * unit * sign, ay + uy * L * (u + j * (0 < u < 1)) + ny * v * unit * sign)
    if sign == 0: return [b]
    pts = [P(0.35, 0)]; cur = (0.35, 0)
    for c1, c2, c3 in TAB:
        pts += bez(P(*cur), P(*c1), P(*c2), P(*c3)); cur = c3
    return pts


def pieces(cols, rows, seed=2):
    rnd = random.Random(seed)
    pw, ph = W / cols, H / rows; unit = min(pw, ph)
    hs = [[rnd.choice((-1, 1)) for c in range(cols)] for r in range(rows + 1)]
    vs = [[rnd.choice((-1, 1)) for c in range(cols + 1)] for r in range(rows)]
    for c in range(cols): hs[0][c] = hs[rows][c] = 0
    for r in range(rows): vs[r][0] = vs[r][cols] = 0
    hedge = {(r, c): edge((c * pw, r * ph), ((c + 1) * pw, r * ph), hs[r][c], unit, random.Random(r * 99 + c)) for r in range(rows + 1) for c in range(cols)}
    vedge = {(r, c): edge((c * pw, r * ph), (c * pw, (r + 1) * ph), vs[r][c], unit, random.Random(r * 77 + c + 5)) for r in range(rows) for c in range(cols + 1)}
    out = []
    for r in range(rows):
        for c in range(cols):
            tl = (c * pw, r * ph)
            top = hedge[(r, c)]
            right = vedge[(r, c + 1)]
            bot = [tl_ for tl_ in reversed([(c * pw, (r + 1) * ph)] + hedge[(r + 1, c)][:-1])]
            left = [p for p in reversed([(c * pw, r * ph)] + vedge[(r, c)][:-1])]
            poly = [tl] + top + right + bot + left
            out.append(((c + .5) * pw, (r + .5) * ph, poly))
    return out


def mask(poly):
    s = cairo.ImageSurface(cairo.FORMAT_A8, W, H); c = cairo.Context(s)
    c.move_to(*poly[0]); [c.line_to(*p) for p in poly[1:]]; c.close_path(); c.fill(); s.flush()
    st = s.get_stride()
    return np.ndarray((H, st), np.uint8, s.get_data())[:, :W].astype(np.float32) / 255


def outline(polys, width, col):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(s)
    c.set_line_join(cairo.LINE_JOIN_ROUND)
    for poly in polys:
        c.move_to(*poly[0]); [c.line_to(*p) for p in poly[1:]]; c.close_path()
    c.set_source_rgba(*col); c.set_line_width(width); c.stroke(); s.flush()
    a = np.ndarray((H, W, 4), np.uint8, s.get_data()).astype(np.float32) / 255
    return a[..., [2, 1, 0]], a[..., 3]


def build(photo, n):
    img = np.asarray(Image.open(photo).convert('RGB').resize((W, H), Image.LANCZOS), np.float32) / 255
    cols, rows = grid_for(n)
    ps = pieces(cols, rows)
    cx, cy = W / 2, H / 2
    order = sorted(range(len(ps)), key=lambda i: math.hypot((ps[i][0] - cx) / W, (ps[i][1] - cy) / H * .8))
    masks = [mask(ps[i][2]) for i in order]
    polys = [ps[i][2] for i in order]
    return img, masks, polys, [ps[i][:2] for i in order]


def frame(img, masks, polys, cents, k, fly=None):
    """k pieces placed. fly=(u) shows piece k flying in from the button at progress u."""
    dark = np.array([5, 6, 12], np.float32) / 255
    hint = gaussian_filter(img, (14, 14, 0)) * .16 + dark * .84
    out = hint.copy()
    slots_rgb, slots_a = outline(polys, 1.4, (1, .85, .5, .18))
    out = out * (1 - slots_a[..., None]) + slots_rgb
    placed = np.zeros((H, W), np.float32)
    for m in masks[:k]: placed = np.maximum(placed, m)
    out = out * (1 - placed[..., None]) + img * placed[..., None]
    n = len(masks)
    if k < n:
        # seams between placed pieces + soft gold rim on the newest piece
        sr, sa = outline(polys[:k], 1.6, (0, 0, 0, .45))
        out = out * (1 - sa[..., None]) + sr
        if k:
            rr, ra = outline([polys[k - 1]], 3, (1, .86, .52, .9))
            out = out * (1 - ra[..., None]) + rr
            g = gaussian_filter(ra, 10)[..., None] * np.array([1, .8, .4])
            out = 1 - (1 - out) * (1 - np.clip(g * 1.6, 0, 1))
    else:
        glow = gaussian_filter(np.clip(img - .5, 0, 1), (20, 20, 0))
        out = 1 - (1 - out) * (1 - glow * .9)
    if fly is not None and k < n:
        u = fly; m = masks[k]; tx, ty = cents[k]
        bx, by = W / 2, H * .78
        sx, sy = bx + (tx - bx) * u, by + (ty - by) * u; sc = .35 + .65 * u + .12 * math.sin(math.pi * u)
        ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
        from scipy.ndimage import map_coordinates
        X = (xs - sx) / sc + tx; Y = (ys - sy) / sc + ty
        mm = map_coordinates(m, [Y, X], order=1, cval=0)
        src = np.stack([map_coordinates(img[..., c], [Y, X], order=1) for c in range(3)], -1)
        shadow = gaussian_filter(np.roll(np.roll(mm, 14, 0), 6, 1), 10) * .6
        out = out * (1 - shadow[..., None])
        out = out * (1 - mm[..., None]) + src * mm[..., None]
        rim = np.clip(gaussian_filter(mm, 2) - mm * .9, 0, 1) * 3
        out = 1 - (1 - out) * (1 - np.clip(rim[..., None] * np.array([1, .85, .5]), 0, 1))
    return np.clip(out, 0, 1)


def button(arr, count, total, label):
    im = Image.fromarray((arr * 255 + .5).astype(np.uint8)).convert('RGBA')
    ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    F = '/usr/share/fonts/opentype/inter/'
    cx, cy, r = W / 2, H * .78, 130
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(10, 12, 20, 150), outline=(255, 255, 255, 150), width=4)
    f = ImageFont.truetype(F + 'Inter-SemiBold.otf', 70); t = str(count); w = d.textlength(t, font=f); d.text((cx - w / 2, cy - 52), t, font=f, fill=(255, 255, 255, 240))
    f = ImageFont.truetype(F + 'Inter-Medium.otf', 30); t = f'of {total}'; w = d.textlength(t, font=f); d.text((cx - w / 2, cy + 28), t, font=f, fill=(255, 255, 255, 170))
    f = ImageFont.truetype(F + 'Inter-SemiBold.otf', 42); w = d.textlength(label, font=f); d.text((cx - w / 2, cy - r - 80), label, font=f, fill=(255, 255, 255, 225))
    return Image.alpha_composite(im, ov).convert('RGB')


if __name__ == '__main__':
    photo, n, label, outp = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
    img, masks, polys, cents = build(photo, n)
    steps = [(1, None), (max(2, n // 4), .55), (n // 2, None), (int(n * .8), None), (n, None)]
    tw, th = 300, 533
    sheet = Image.new('RGB', (len(steps) * (tw + 12) + 12, th + 24), (10, 10, 12))
    for i, (k, fl) in enumerate(steps):
        fr = frame(img, masks, polys, cents, k, fl)
        im = button(fr, k + (1 if fl is not None else 0), n, label)
        if i == len(steps) - 1: im.save(outp.replace('.jpg', '-final.jpg'), quality=92)
        if fl is not None: im.save(outp.replace('.jpg', '-flying.jpg'), quality=92)
        sheet.paste(im.resize((tw, th), Image.LANCZOS), (12 + i * (tw + 12), 12))
    sheet.save(outp, quality=90)
