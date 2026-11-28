"""A house at dusk among tall trees (Pexels 5490173): night sky, trees rise, the windows light one by one, fireflies."""
import sys
from scene import *
img = load(sys.argv[1] if len(sys.argv) > 1 else '5490173.jpg')
L = lumof(img); r, g, b = img[..., 0], img[..., 1], img[..., 2]
house = poly_mask([(30, 1270), (180, 1215), (420, 1230), (600, 1250), (700, 1220), (820, 1250), (1000, 1340), (1020, 1520), (30, 1520)], 6)
lawn = sm(Y1 > 1470, 15) * (1 - house)
skyish = (b > r + .05) & (L > .12)
trees = np.clip(sm((~skyish) & (Y1 > 600) & (Y1 < 1480), 2) - house - lawn, 0, 1)
cloud = sm(Y1 < 1000, 10) * np.clip((L - .18) / .12, 0, 1) * (1 - trees)
warm = sm((r > b + .15) & (L > .35), 1.5) * sm(house > .3, 4)
wins = strips(warm, 'x', [0, 130, 260, 390, 520, 650, 780, 910, 1080], [4, 3, 5, 2, 6, 1, 7, 0])
sc = Scene(img, [
    dict(mask=house, fx='rise', taps=[13, 14], parts=('x', [0, 540, 1080]), dist=80),
    dict(mask=lawn, fx='grow', taps=[11, 12], span=(1960, 1400)),
    dict(mask=trees, fx='rise', taps=[7, 8, 9, 10], parts=('x', [0, 270, 540, 810, 1080], [1, 2, 0, 3]), dist=220, sway=1.2),
    dict(mask=cloud, fx='slideL', taps=[4, 5, 6], parts=('y', [0, 450, 750, 1100]), dist=-260),
    dict(mask=1, fx='drop', taps=[1, 2, 3], span=(-300, 1500), soft=400),
], extras=[
    unlit(list(range(15, 23)), wins, dim=.12, flash=.5),
    lights(list(range(15, 23)), wins, col=(1, .72, .4)),
    shimmer([23, 24], sm(Y1 < 700, 10), col=(.9, .95, 1), k=.5, n=160),
    motes_x(list(range(25, 31)), (lawn > .5) | ((trees > .5) & (Y1 > 1100)), col=(1, .95, .55), rise=8, n=10),
], col=(1, .85, .6), label='Evening adhkar')
if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'dusk.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
