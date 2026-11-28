"""Evening: northern lights over a lit cabin (Pexels 8956014)."""
import sys
from scene import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '8956014.jpg')
L = lumof(img)
ground = poly_mask([(0, 1285), (530, 1252), (600, 1330), (690, 1485), (860, 1488), (1080, 1478), (1080, 1920), (0, 1920)], 3)
cabin = ground * sm(Y1 < 1800, 6) * sm(X1 < 860, 6)
win = [poly_mask(p, 3) for p in ([(150, 1495), (282, 1495), (282, 1640), (150, 1640)], [(548, 1515), (602, 1515), (602, 1645), (548, 1645)], [(636, 1500), (850, 1500), (850, 1730), (636, 1730)])]
snow = ground * sm(Y1 >= 1730, 10)
aur = np.clip((gaussian_filter(L, 3) - .1) / .35, 0, 1) * (1 - ground)
sc = Scene(img, [
    dict(mask=1 - ground, fx='radial', taps=[1], at=(540, 0), reach=2400, soft=400, dur=1.4),
    dict(mask=cabin, fx='rise', taps=[13, 14], parts=('x', [0, 335, 1080]), dist=160),
    dict(mask=ground, fx='grow', taps=[18, 19], span=(1950, 1450)),
], extras=[
    unlit(list(range(2, 13)), aur, dim=.12, at=(0, 1350), reach=2600, soft=350),
    ripple_wave(img, list(range(2, 13)), aur * (1 - ground), amp=7),
    unlit([15, 16, 17], win, dim=.08, flash=.9),
    lights([15, 16, 17], win),
    snowfall(list(range(20, 26)), n_per=45),
    curtain(list(range(26, 31)), aur),
], col=(.75, 1, .8), label='Evening adhkar')

if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'aurora.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
