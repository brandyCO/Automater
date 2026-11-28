"""Lavender fields at dusk (Pexels 29042030): sky glows, rows roll out, bushes bloom toward you."""
import sys
from scene import *
img = load(sys.argv[1] if len(sys.argv) > 1 else '29042030.jpg')
trees = poly_mask([(440, 815), (450, 770), (560, 762), (650, 775), (655, 815)], 3)
sky = sm(Y1 < 800, 3)
far = sm((Y1 >= 800) & (Y1 < 1190), 12)
sc = Scene(img, [
    dict(mask=trees, fx='bloom', taps=[8], dur=1.0),
    dict(mask=sky, fx='grow', taps=[1, 2, 3, 4], span=(820, -200), soft=260),
    dict(mask=far, fx='sweepR', taps=[5, 6, 7]),
    dict(mask=1, fx='rise', taps=list(range(9, 17)), parts=('x', [0, 135, 270, 405, 540, 675, 810, 945, 1080], [3, 4, 2, 5, 1, 6, 0, 7]), dist=90, sway=1.6, sway_f=1.3),
], extras=[
    rays([17, 18, 19], (540, 800), [-1.57, -1.3, -1.84], col=(1, .85, .7), k=.25, width=.06),
    motes_x(list(range(20, 26)), (sm(Y1 > 1200, 2) > .5), col=(1, .9, .95), rise=20),
    shimmer(list(range(26, 31)), sm(Y1 > 1180, 10), col=(.9, .7, 1), k=.3, freq=.06),
], col=(1, .85, 1), label='Morning adhkar')
if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'lavender.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
