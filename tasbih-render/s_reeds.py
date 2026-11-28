"""A misty lake at dawn with reeds (Pexels 30352742): mist, far trees, water, reeds grow one clump at a time."""
import sys
from scene import *
img = load(sys.argv[1] if len(sys.argv) > 1 else '30352742.jpg')
L = lumof(img)
reeds = sm((gaussian_filter(L, 1) < .42) & (Y1 > 1240), 1.5)
reeds = np.clip(reeds + sm(Y1 > 1700, 12), 0, 1)
trees = sm((gaussian_filter(L, 2) < .62) & (Y1 > 900) & (Y1 < 1110), 3)
water = sm(Y1 > 1100, 8)
sc = Scene(img, [
    dict(mask=reeds, fx='grow', taps=list(range(11, 23)), parts=('x', [0, 90, 180, 270, 360, 450, 540, 630, 720, 810, 900, 990, 1080], [6, 5, 7, 4, 8, 3, 9, 2, 10, 1, 11, 0]), span=(1960, 1150), sway=1.8, sway_f=1.2),
    dict(mask=trees, fx='fade', taps=[5, 6], parts=('x', [0, 540, 1080]), dur=1.4),
    dict(mask=water, fx='drop', taps=[7, 8, 9, 10], span=(1080, 2000), soft=150, flow=(1.5, .5)),
    dict(mask=1, fx='radial', taps=[1, 2, 3, 4], at=(540, 900), reach=1500, soft=400),
], extras=[
    shimmer(list(range(23, 28)), water * (1 - reeds), col=(1, 1, 1), k=.4, n=500),
    rays([28, 29, 30], (540, -200), [1.57, 1.35, 1.8], col=(1, .97, .9), k=.18, width=.08),
], col=(.95, .97, 1), label='Astaghfirullah')
if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'reeds.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
