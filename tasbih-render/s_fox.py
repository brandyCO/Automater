"""A fox resting in the snow (Pexels 10879199): snowy forest appears, the fox settles in, snow keeps falling."""
import sys
from scene import *
img = load(sys.argv[1] if len(sys.argv) > 1 else '10879199.jpg')
fox = poly_mask([(285, 555), (385, 640), (560, 640), (705, 575), (730, 690), (830, 800), (940, 900), (1005, 1050), (995, 1210), (900, 1325), (600, 1345), (380, 1335), (215, 1275), (195, 1100), (225, 905), (290, 780), (300, 650)], 6)
ground = sm(Y1 > 1050, 30) * (1 - fox)
sc = Scene(img, [
    dict(mask=fox, fx='bloom', taps=[9, 10, 11], parts=('x', [150, 480, 760, 1080], [1, 0, 2]), dur=1.0, fill=True, fill_tap=5),
    dict(mask=ground, fx='grow', taps=[5, 6, 7, 8], span=(1960, 900), soft=140),
    dict(mask=1, fx='radial', taps=[1, 2, 3, 4], at=(540, -100), reach=2100, soft=300),
], extras=[
    snowfall(list(range(12, 28)), n_per=22),
    shimmer([28, 29, 30], ground, k=.45, freq=.11),
], col=(.9, .95, 1), label='SubhanAllah')
if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'fox.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
