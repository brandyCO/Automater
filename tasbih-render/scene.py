"""Declarative scene runner: a picture is a list of elements (mask + motion + taps) and living extras.
Elements are listed in priority order and turned into an exact partition, so the last frame is the photo."""
import math
import numpy as np
from scipy.ndimage import gaussian_filter
from kit import *

D = W / 1080
X1, Y1 = XX / D, YY / D
sm = lambda m, s=3: gaussian_filter(np.asarray(m, np.float32), s)


def _lay(sc, out, src, a):
    if getattr(sc, '_base', None) is None: return lay(out, src, a)
    return out + (src - sc._base) * np.clip(a, 0, 1)[..., None]


def lumof(img): return img @ np.array([.3, .55, .15], np.float32)


def ridge_mask(img, test, y0, y1, below=True, blur=1.5):
    """Per column, the first row in [y0, y1) (design coords) where test(img) is true; mask below it."""
    t = gaussian_filter(test.astype(np.float32), 1.5) > .5
    r = np.full(W, S(y1), np.float32)
    for x in range(W):
        idx = np.where(t[int(S(y0)):int(S(y1)), x])[0]
        if len(idx): r[x] = idx[0] + S(y0)
    r = gaussian_filter(r, 1.5)
    return sm(YY >= r[None, :] if below else YY < r[None, :], blur)


def strips(m, axis, cuts, order=None):
    c = X1 if axis == 'x' else Y1
    parts = [m * sm((c >= a) & (c < b), 20) for a, b in zip(cuts[:-1], cuts[1:])]
    tot = sum(parts) + 1e-6; parts = [p * m / tot for p in parts]
    return [parts[i] for i in order] if order else parts


class Scene:
    def __init__(self, img, elements, extras=(), n=33, col=(1, .9, .7), label=''):
        self.img, self.tl, self.col, self.label = img, Timeline(n), col, label
        rest = np.ones((H, W), np.float32); self.els = []
        for e in elements:
            a = np.clip(e['mask'], 0, 1) * rest; rest = rest - a
            e = dict(e); e['m'] = a
            if e.get('fill') == 'dark':
                e['fillimg'] = img * .14
            elif e.get('fill'):
                keep = np.clip(1 - sm(a, 6) * 3, 0, 1)
                wn = np.clip(gaussian_filter(keep, 30) * 3, 0, 1)[..., None]
                e['fillimg'] = nblur(img, keep, 30) * wn + nblur(img, keep, 160) * (1 - wn)
            parts = e.get('parts')
            if parts:  # split this element into per-tap parts
                e['pm'] = strips(a, *parts) if isinstance(parts, tuple) else [a * p for p in parts]
            self.els.append(e)
        self.els[-1]['m'] = self.els[-1]['m'] + rest  # whatever is left belongs to the last element
        self.extras = extras

    def prog(self, taps, t, dur=.8, f=ease_out):
        return sum(f(self.tl.since(i, t) / dur) for i in taps) / len(taps)

    def frame(self, t):
        img, out = self.img, np.broadcast_to(DARK, (H, W, 3)).copy()
        for e in self.els:
            if e.get('fill'):
                s0 = self.tl.since(e.get('fill_tap', 1), t)
                if s0 > 0: out = _lay(self, out, e['fillimg'], e['m'] * ease_out(s0 / 1.0))
        for e in self.els:
            fx, taps = e['fx'], e['taps']
            self._base = e['fillimg'] if e.get('fill') and self.tl.since(e.get('fill_tap', 1), t) > 0 else None
            src = img
            if e.get('sway'):
                src = warp(img, np.sin(t * e.get('sway_f', 1) + X1 * .01 + Y1 * .004) * e['sway'] * D * e.get('sway_w', 1), 0)
            if e.get('flow'):
                fx_, fy_ = e['flow']
                src = warp(src, np.sin(Y1 * .05 + t * 1.5) * fx_ * D, np.sin(X1 * .04 + t * 1.2) * fy_ * D)
            if 'pm' in e:  # one part per tap, each with the element's motion
                for i, m in zip(taps, e['pm']):
                    s = self.tl.since(i, t)
                    if s > 0: out = self._one(out, src, m, fx, s, e)
                continue
            p = self.prog(taps, t, e.get('dur', .8), ease_io if fx in ('grow', 'drop', 'sweepL', 'sweepR', 'radial') else ease_out)
            if p <= 0: continue
            m = e['m']
            if fx == 'grow':
                y0, y1 = e.get('span', (1920, 0)); front = y0 + (y1 - y0) * p
                out = _lay(self, out, src, m * np.clip((Y1 - front) / e.get('soft', 80), 0, 1))
            elif fx == 'drop':
                y0, y1 = e.get('span', (0, 1920)); front = y0 + (y1 - y0) * p
                out = _lay(self, out, src, m * np.clip((front - Y1) / e.get('soft', 80), 0, 1))
            elif fx in ('sweepL', 'sweepR'):
                front = (p * 1300 - 110) if fx == 'sweepR' else (1190 - p * 1300)
                d = (front - X1) if fx == 'sweepR' else (X1 - front)
                out = _lay(self, out, src, m * np.clip(d / e.get('soft', 160), 0, 1))
            elif fx == 'radial':
                cx, cy = e['at']; d = np.hypot(X1 - cx, (Y1 - cy) * e.get('sq', 1))
                out = _lay(self, out, src, m * np.clip((p * e.get('reach', 2000) - d) / e.get('soft', 150), 0, 1))
            else:
                out = self._one(out, src, m, fx, self.tl.since(taps[0], t), e, p)
        for x in self.extras:
            out = x(self, out, t)
        return finale(out, t, self.tl, self.col)

    def _one(self, out, src, m, fx, s, e, p=None):
        if fx == 'rise':
            u = ease_back(s / e.get('dur', 1.1), 1.1); dy = (1 - u) * S(e.get('dist', 200))
            a = ease_out(s / .5)
            if abs(dy) < .05: return _lay(self, out, src, m * a)
            return _lay(self, out, warp(src, 0, -dy), warp(m, 0, -dy) * a)
        if fx == 'fall':
            u = ease_back(s / e.get('dur', 1.0), 1.0); dy = (1 - u) * S(e.get('dist', 120))
            a = ease_out(s / .5)
            if abs(dy) < .05: return _lay(self, out, src, m * a)
            return _lay(self, out, warp(src, 0, dy), warp(m, 0, dy) * a)
        if fx in ('slideL', 'slideR'):
            sg = 1 if fx == 'slideR' else -1
            dx = sg * (1 - ease_out(s / e.get('dur', 1.4))) * S(e.get('dist', 200))
            if abs(dx) < .05: return _lay(self, out, src, m * ease_out(s / .7))
            return _lay(self, out, warp(src, -dx, 0), warp(m, -dx, 0) * ease_out(s / .7))
        if fx == 'bloom':  # scale up from its own centre
            ys, xs = np.nonzero(m > .3)
            if len(xs) == 0: return out
            cx, cy = xs.mean(), ys.mean(); u = ease_back(s / e.get('dur', .9), 1.4); sc = .55 + .45 * u
            if abs(1 - sc) < .002: return _lay(self, out, src, m * ease_out(s / .4))
            dx = (XX - cx) * (1 / sc - 1); dy = (YY - cy) * (1 / sc - 1)
            return _lay(self, out, warp(src, dx, dy), warp(m, dx, dy) * ease_out(s / .4))
        if fx == 'ignite':  # light up: fade in with a warm flash
            a = ease_out(s / .5); fl = math.exp(-((s - .15) / .15) ** 2) * e.get('flash', .8)
            out = _lay(self, out, src, m * a)
            return screen(out, np.array(e.get('fcol', (1, .85, .5))), gaussian_filter(m, 10)[..., None] * fl)
        return _lay(self, out, src, m * ease_out(s / e.get('dur', .9)))  # 'fade'


# ---------- living extras (each is f(scene, out, t) -> out) ----------
def snowfall(taps, n_per=40, seed=1, area=None):
    rng = np.random.default_rng(seed)
    flakes = [(rng.uniform(0, W), rng.uniform(-H, H), rng.uniform(.6, 2.2), rng.uniform(25, 70), rng.uniform(0, 6)) for _ in range(n_per * len(taps))]
    def f(sc, out, t):
        k = sum(min(1, max(0, sc.tl.since(i, t) / .6)) for i in taps)
        if k <= 0: return out
        canvas = np.zeros((H, W), np.float32); N = int(n_per * k)
        for j, (x, y, r, v, ph) in enumerate(flakes[:N]):
            yy = (y + t * v) % (H + 40) - 20; xx = (x + math.sin(t * .7 + ph) * 12) % W
            if 0 <= yy < H: canvas[int(yy), int(xx)] += r
        g = gaussian_filter(canvas, .9) * 2.2 + gaussian_filter(canvas, 2.2) * .5
        return screen(out, np.ones(3), np.clip(g, 0, .9)[..., None])
    return f


def lights(taps, mask, col=(1, .78, .45), seed=2):
    """Warm windows/lanterns: each tap lights one group, with a soft halo and a gentle flicker."""
    def f(sc, out, t):
        for k, i in enumerate(taps):
            s = sc.tl.since(i, t)
            if s <= 0: continue
            m = mask[k] if isinstance(mask, list) else mask
            fl = .9 + .1 * math.sin(t * 7 + k * 2) * math.sin(t * 3.1 + k)
            a = ease_out(s / .4) * fl
            halo = np.clip(gaussian_filter(m, 14) * 2.2, 0, 1) * (.5 + .6 * math.exp(-((s - .15) / .15) ** 2))
            out = screen(out, np.array(col), (halo * a)[..., None])
        return out
    return f


def motes_x(taps, region, col=(1, .92, .7), n=18, seed=5, rise=12, k=1.4):
    def f(sc, out, t):
        for j, i in enumerate(taps):
            if sc.tl.since(i, t) > 0:
                out = screen(out, 1, motes(t, n, seed + j, region, sc.tl.taps[i - 1], col=col, rise=rise, size=(3, 6)) * k)
        return out
    return f


def rays(taps, at, angles, col=(1, .93, .75), k=.35, width=.04):
    cx, cy = at
    d = np.hypot(X1 - cx, Y1 - cy); ang = np.arctan2(Y1 - cy, X1 - cx)
    def f(sc, out, t):
        for j, i in enumerate(taps):
            s = sc.tl.since(i, t)
            if s <= 0: continue
            reach = ease_out(s / 1.2) * 2200
            sh = np.exp(-((ang - angles[j % len(angles)]) / width) ** 2) * np.clip((reach - d) / 250, 0, 1) * np.exp(-d / 1500)
            out = screen(out, np.array(col), (gaussian_filter(sh, 5) * k * (.9 + .1 * math.sin(t + j)))[..., None])
        return out
    return f


def shimmer(taps, mask, col=(1, 1, 1), k=.25, freq=None, n=900, seed=7):
    """Glints that twinkle on and off across a region (frost, water, petals); each tap adds more."""
    rng = np.random.default_rng(seed)
    ys, xs = np.nonzero(mask > .4)
    pick = rng.choice(len(xs), min(n, len(xs)), replace=False) if len(xs) else []
    pts = [(ys[j], xs[j], rng.uniform(0, 6.3), rng.uniform(1.5, 4)) for j in pick]
    def f(sc, out, t):
        p = sc.prog(taps, t, 1.0)
        if p <= 0: return out
        cv = np.zeros((H, W), np.float32); N = int(len(pts) * p)
        for y, x, ph, sp in pts[:N]:
            v = math.sin(t * sp + ph)
            if v > .4: cv[y, x] += (v - .4) * 2.5
        g = gaussian_filter(cv, .9) * 4 + gaussian_filter(cv, 3) * 2
        return screen(out, np.array(col), (np.clip(g, 0, 1) * k * 2)[..., None])
    return f


def ripple_wave(img, taps, mask, amp=6):
    """Horizontal waves dancing through a region (aurora curtains, heat shimmer, water)."""
    def f(sc, out, t):
        p = sc.prog(taps, t, 1.0)
        if p <= 0: return out
        dx = np.sin(Y1 * .012 + t * .9) * amp * D * p + np.sin(Y1 * .03 - t * 1.4) * amp * .4 * D * p
        w = warp(img, dx, 0); m = mask * p
        return out * (1 - m[..., None]) + w * m[..., None]
    return f


def render_scene(sc, outp, stills=None):
    render(sc.frame, sc.tl, sc.label, outp, stills=stills)


def unlit(taps, mask, dim=.15, at=None, reach=2200, soft=250, tint=None, flash=0):
    """Keep a region dark until its taps light it: per-tap parts (list of masks) or one front spreading from `at`."""
    def f(sc, out, t):
        img = sc.img
        dark = img * dim if tint is None else (lumof(img)[..., None] * np.array(tint) * dim)
        if isinstance(mask, list):
            off = np.zeros((H, W), np.float32)
            for i, m in zip(taps, mask):
                s = sc.tl.since(i, t); a = ease_out(s / .35) if s > 0 else 0
                off += m * (1 - a)
                if s > 0 and flash: out = screen(out, np.array((1, .85, .55)), gaussian_filter(m, 12)[..., None] * flash * math.exp(-((s - .12) / .14) ** 2))
        else:
            p = sc.prog(taps, t, 1.0, ease_io)
            if at is None: off = mask * (1 - p)
            else:
                d = np.hypot(X1 - at[0], Y1 - at[1]); off = mask * (1 - np.clip((p * reach - d) / soft, 0, 1))
        return np.maximum(out - (img - dark) * off[..., None], np.minimum(out, DARK))
    return f


def curtain(taps, mask, col=(.7, 1, .75), k=.4):
    """Bright folds drifting sideways through a glowing region (aurora curtains); each tap adds one fold."""
    def f(sc, out, t):
        acc = np.zeros((H, W), np.float32)
        for j, i in enumerate(taps):
            s = sc.tl.since(i, t)
            if s <= 0: continue
            ph = j * 1.7
            x0 = (t * 60 + j * 260) % 1500 - 200
            band = np.exp(-((X1 + np.sin(Y1 * .004 + t * .6 + ph) * 120 - x0) / 70) ** 2)
            acc += band * ease_out(s / .6) * (1 + 1.5 * math.exp(-((s - .15) / .15) ** 2))
        if not acc.any(): return out
        return screen(out, np.array(col), (np.clip(acc, 0, 2) * mask * k)[..., None])
    return f
