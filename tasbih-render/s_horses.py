"""Horses grazing at sunset (Pexels 1366913): the sun sets the sky alight, the tree and horses appear, grass sways."""
import sys
from scene import *
img = load(sys.argv[1] if len(sys.argv) > 1 else '1366913.jpg')
L = lumof(img)
SUN = (525, 1295)
tree = poly_mask([(0, 880), (120, 860), (260, 880), (380, 950), (470, 1060), (480, 1300), (420, 1450), (0, 1460)], 10)
horses = [poly_mask(p, 6) for p in (
    [(60, 1330), (200, 1310), (380, 1330), (470, 1420), (480, 1560), (420, 1650), (90, 1640), (40, 1480)],
    [(560, 1320), (760, 1300), (850, 1330), (880, 1500), (820, 1640), (560, 1640), (540, 1450)],
    [(860, 1340), (1000, 1360), (1080, 1380), (1080, 1640), (880, 1640)])]
grass = sm(Y1 > 1480, 30)
sky = sm(Y1 < 1400, 20)
treem = tree * np.clip((.38 - gaussian_filter(L, 2)) / .12, 0, 1)
hsoft = [sm(h, 18) for h in horses]
sc = Scene(img, [
    dict(mask=treem, fx='rise', taps=[9, 10, 11], parts=('y', [850, 1050, 1250, 1500], [2, 1, 0]), dist=120, sway=1.5),
    dict(mask=sky, fx='radial', taps=[1, 2, 3, 4, 5], at=SUN, reach=2000, soft=250),
    dict(mask=sm(Y1 > 1300, 20), fx='grow', taps=[12, 13, 14, 15, 16], span=(1960, 1250), sway=2, sway_f=1.6),
    dict(mask=1, fx='sweepR', taps=[6, 7, 8]),
], extras=[
    unlit([17, 19, 21], hsoft, dim=.35, flash=.25),
    rays([18, 20, 22, 23, 24, 25, 26], SUN, [-2.2, -1.6, -2.7, -1.2, -2.0, -2.45, -1.4], col=(1, .85, .55), k=.14, width=.09),
    motes_x(list(range(27, 31)), (grass > .5) * (Y1 < 1800), col=(1, .85, .5), rise=15),
], col=(1, .85, .6), label='Alhamdulillah')
if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'horses.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
