"""QA gate: measures every recorded step (qa-gate/qa.mjs) and writes OUT/report.md plus a contact sheet per step.

For a tap: the finger (show taps) is found at the tap point; then the first change on the rest of the screen (react),
the first big change (switch: the new screen or sheet) and when the screen stops changing (settle). Every step:
frames that are almost one colour (blank) or suddenly dark (black flash) between the action and the end.
Usage: python3 analyze.py OUT
"""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw

OUT = sys.argv[1]
W, H, FPS = 180, 400, 30
S = W / 1080  # device px -> analysis px
os.makedirs(f'{OUT}/sheets', exist_ok=True)


def frames(path):
    try:
        raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-vf', f'fps={FPS},scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                             capture_output=True, timeout=300).stdout
    except Exception:
        return None
    n = len(raw) // (W * H * 3)
    return np.frombuffer(raw[: n * W * H * 3], np.uint8).reshape(n, H, W, 3) if n else None


def one_colour(f):
    a = f[int(H * 0.06): int(H * 0.88)].reshape(-1, 3) >> 3
    k = (a[:, 0].astype(np.int32) << 10) | (a[:, 1].astype(np.int32) << 5) | a[:, 2]
    return np.bincount(k).max() / len(k)


def lum(f):
    return float(f[int(H * 0.06): int(H * 0.88)].mean())


def changed(a, b, mask=None):
    d = np.abs(a.astype(np.int16) - b.astype(np.int16)).max(axis=2) > 30
    if mask is not None:
        d = d & mask
        return d.sum() / max(1, mask.sum())
    return d.mean()


def ms(i):
    return round(i * 1000 / FPS)


def analyse(st):
    clip = f"{OUT}/clips/{st['name']}.mp4"
    if not os.path.exists(clip):
        return {'note': 'no recording'}
    fr = frames(clip)
    if fr is None or len(fr) < 10:
        return {'note': 'recording unreadable'}
    n = len(fr)
    out = {'frames': n}
    start = int(1.2 * FPS)
    mask = np.ones((H, W), bool)
    t = None
    if st.get('kind') == 'tap' and 'x' in st:
        cx, cy, r = int(st['x'] * S), int(st['y'] * S), 9
        y0, y1, x0, x1 = max(0, cy - r), min(H, cy + r), max(0, cx - r), min(W, cx + r)
        mask[max(0, cy - 2 * r): cy + 2 * r, max(0, cx - 2 * r): cx + 2 * r] = False
        base = fr[min(start, n - 1), y0:y1, x0:x1].astype(np.int16).mean()
        for i in range(start, n):
            if fr[i, y0:y1, x0:x1].astype(np.int16).mean() - base > 10 or changed(fr[i, y0:y1, x0:x1], fr[i - 1, y0:y1, x0:x1]) > 0.35:
                t = i
                break
        out['finger'] = t is not None
    if t is None:  # no finger seen (or not a tap): the first change after the action
        for i in range(start, n):
            if changed(fr[i], fr[i - 1]) > 0.02:
                t = i
                break
    if t is None:
        out['note'] = 'nothing changed on screen'
        t = min(start + 10, n - 1)
    ref = fr[max(0, t - 1)]
    react = sw = None
    for i in range(t, n):
        c = changed(fr[i], ref, mask)
        if react is None and c > 0.02:
            react = i
        if c > 0.25:
            sw = i
            break
    settle = t
    for i in range(t + 1, min(n, t + 6 * FPS)):
        if changed(fr[i], fr[i - 1], mask) > 0.04:
            settle = i
    out.update(reactMs=None if react is None else ms(react - t), switchMs=None if sw is None else ms(sw - t), settleMs=ms(settle - t))
    blanks, darks = [], []
    lums = [lum(f) for f in fr]
    for i in range(max(1, t - 3), n):
        if one_colour(fr[i]) > 0.93:
            blanks.append(ms(i - t))
        if i + 1 < n and lums[i] < 14 and lums[i - 1] > lums[i] + 12 and max(lums[i + 1:i + 9] or [0]) > lums[i] + 12:
            darks.append(ms(i - t))
    if blanks:
        out['blank'] = f"{len(blanks)} frames, first at {blanks[0]:+d} ms"
    if darks:
        out['dark'] = f"dark flash at {darks[0]:+d} ms"
    # contact sheet
    if st.get('kind') == 'launch':
        idx = [min(n - 1, int(k * FPS / 2)) for k in range(1, 23)]
        labels = [f"{k / 2:.1f}s" for k in range(1, 23)]
    else:
        offs = [-100, 0, 50, 100, 150, 200, 300, 400, 600, 800, 1200, 2000, 3000]
        idx = [min(n - 1, max(0, t + round(o * FPS / 1000))) for o in offs] + [n - 1]
        labels = [f"{o:+d}" for o in offs] + ['end']
    cols = 7
    rows = (len(idx) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * W, rows * (H + 16)), (30, 30, 30))
    dr = ImageDraw.Draw(sheet)
    for k, (i, lab) in enumerate(zip(idx, labels)):
        x, y = (k % cols) * W, (k // cols) * (H + 16)
        sheet.paste(Image.fromarray(fr[i]), (x, y + 16))
        dr.text((x + 4, y + 2), f"{lab} ms" if lab not in ('end',) and 's' not in lab else lab, fill=(255, 230, 80))
    sheet.save(f"{OUT}/sheets/{st['name']}.jpg", quality=80)
    return out


steps = json.load(open(f'{OUT}/steps.json'))
rows, flags = [], []
for st in steps:
    if st.get('kind') == 'check':
        rows.append(f"| {st['phase']} | {st['name']} | check | | | | | | {'ok' if st['ok'] else '⚠ FAIL'}: {st['note']} |")
        if not st['ok']:
            flags.append(f"- **{st['phase']} {st['name']}**: FAIL, {st['note']}")
        continue
    if st.get('kind') == 'missing':
        rows.append(f"| {st['phase']} | {st['name']} | not found on screen: {', '.join(st['want'])} | | | | | | ⚠ |")
        flags.append(f"- {st['phase']} {st['name']}: could not find {st['want']} on screen")
        continue
    a = analyse(st)
    st['a'] = a
    f = []
    if not st.get('alive', True):
        f.append('CRASH / app closed')
    if a.get('blank'):
        f.append('blank ' + a['blank'])
    if a.get('dark'):
        f.append(a['dark'])
    if st.get('kind') == 'tap' and a.get('reactMs') is not None and a['reactMs'] > 150:
        f.append(f"slow first reaction {a['reactMs']} ms")
    if a.get('switchMs') is not None and a['switchMs'] > 500:
        f.append(f"slow switch {a['switchMs']} ms")
    if a.get('note'):
        f.append(a['note'])
    rows.append(f"| {st['phase']} | {st['name']} | {st.get('kind')} {st.get('text', st.get('route', st.get('hook', st.get('key', ''))))} | {st.get('rate', '')}x | "
                f"{a.get('reactMs', '')} | {a.get('switchMs', '')} | {a.get('settleMs', '')} | {st.get('uiMs') or ''} / {st.get('showMs') or ''} | {'⚠ ' + '; '.join(f) if f else 'ok'} |")
    if f:
        flags.append(f"- **{st['phase']} {st['name']}**: {'; '.join(f)}")
json.dump(steps, open(f'{OUT}/steps.json', 'w'), indent=1)
extra = ''
for name in ('crashes.txt', 'errors.txt'):
    p = f'{OUT}/{name}'
    if os.path.exists(p) and os.path.getsize(p):
        extra += f"\n## {name}\n\n```\n{open(p, encoding='utf-8', errors='replace').read()[:6000]}\n```\n"
cut = [l for l in open(f'{OUT}/logcat.txt', encoding='utf-8', errors='replace')] if os.path.exists(f'{OUT}/logcat.txt') else []
cut = [l.strip() for l in cut if 'NativeUiCheck' in l]
if cut:
    extra += "\n## Text cut by the kit (logcat NativeUiCheck)\n\n```\n" + '\n'.join(sorted(set(c.split(': ', 1)[-1] for c in cut))[:80]) + "\n```\n"
vp = f'{OUT}/vibrations.txt'
if os.path.exists(vp):
    vib = [l.strip() for l in open(vp, encoding='utf-8', errors='replace') if 'ayahstudio' in l]
    extra += f"\n## Vibrations asked for by the app ({len(vib)} in dumpsys vibrator_manager)\n\n```\n" + '\n'.join(vib[:40]) + "\n```\n"
open(f'{OUT}/report.md', 'w').write(
    "# QA gate run\n\nTimes from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU "
    "slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops "
    "changing; ui/show = the app's own time to hand a screen to the phone.\n\n"
    f"## Flags ({len(flags)})\n\n" + ('\n'.join(flags) or 'None.') +
    "\n\n## Every step\n\n| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |\n|---|---|---|---|---|---|---|---|---|\n" +
    '\n'.join(rows) + '\n' + extra)
print(open(f'{OUT}/report.md').read()[:4000])
