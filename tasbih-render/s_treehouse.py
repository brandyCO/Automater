"""Tree house in a giant forest (Pexels 6272212): the forest wakes, the house appears, lanterns light one by one."""
import sys
from scene import *

img = load(sys.argv[1] if len(sys.argv) > 1 else '6272212.jpg')
L = lumof(img)
r, g, b = img[..., 0], img[..., 1], img[..., 2]
green = sm((g > r + .03) & (g > b) & (L > .16), 2) * sm((Y1 > 230) & (Y1 < 1080) & (X1 > 230), 10)
house = poly_mask([(100, 600), (1080, 600), (1080, 1400), (100, 1400)], 8)
bridge = poly_mask([(230, 1380), (690, 1380), (760, 1920), (160, 1920)], 6)
left = sm(X1 < 230, 10)
fore = sm((X1 > 690) & (Y1 > 1250), 10)
warm = sm((r > g + .12) & (L > .42), 1.5)
lamps = strips(warm, 'x', [0, 250, 450, 620, 820, 1080], [2, 1, 3, 0, 4])
sc = Scene(img, [
    dict(mask=green, fx='bloom', taps=[14, 15, 16, 17], parts=('x', [230, 450, 650, 850, 1080], [1, 2, 0, 3]), sway=2.5, sway_w=1),
    dict(mask=house, fx='rise', taps=[4, 5, 6], parts=('x', [100, 420, 720, 1080], [1, 0, 2]), dist=180),
    dict(mask=bridge, fx='drop', taps=[7, 8, 9], span=(1370, 1990), soft=60),
    dict(mask=left, fx='slideR', taps=[10, 11], parts=('y', [0, 1000, 1920]), dist=-180),
    dict(mask=fore, fx='grow', taps=[12, 13], span=(1960, 1230), sway=1.5),
    dict(mask=1, fx='radial', taps=[1, 2, 3], at=(180, 0), reach=2300, soft=300),
], extras=[
    unlit([18, 19, 20, 21, 22], lamps, dim=.25, flash=.8),
    lights([18, 19, 20, 21, 22], lamps, col=(1, .7, .35)),
    rays([23, 24, 25, 26], (170, -40), [1.0, 1.25, .8, 1.45], k=.5, width=.05),
    motes_x([27, 28, 29, 30], sm((Y1 > 300) & (Y1 < 1500), 2) > .5, col=(1, .9, .6)),
], col=(1, .9, .65), label='Alhamdulillah')

if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'treehouse.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
