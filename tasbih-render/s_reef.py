"""Under the sea (Pexels 17598840): sunlight at the surface, the reef rises, beams and bubbles."""
import sys
from scene import *
img = load(sys.argv[1] if len(sys.argv) > 1 else '17598840.jpg')
L = lumof(img)
reef = sm(Y1 > 1480, 25) * sm(np.clip((.35 - L) / .1, 0, 1) + (Y1 > 1650), 3)
reef = np.clip(reef, 0, 1)
surface = sm(Y1 < 620, 40)
sc = Scene(img, [
    dict(mask=reef, fx='rise', taps=[7, 8, 9, 10, 11, 12], parts=('x', [0, 180, 360, 540, 720, 900, 1080], [2, 3, 1, 4, 0, 5]), dist=140),
    dict(mask=surface, fx='radial', taps=[1, 2, 3], at=(450, 0), reach=1500, soft=250, flow=(2.5, 1.5)),
    dict(mask=1, fx='drop', taps=[4, 5, 6], span=(500, 2000), soft=250),
], extras=[
    rays(list(range(13, 21)), (450, -60), [1.15, 1.35, .95, 1.6, 1.05, 1.8, .8, 1.5], col=(.85, 1, 1), k=.3, width=.035),
    motes_x(list(range(21, 27)), (sm(Y1 > 1300, 2) > .5) * (Y1 < 1700), col=(.85, .97, 1), rise=60, n=14),
    ripple_wave(img, [27, 28], surface, amp=5),
    shimmer([29, 30], reef, col=(.8, 1, 1), k=.35, freq=.05),
], col=(.8, 1, 1), label='SubhanAllah')
if __name__ == '__main__':
    render_scene(sc, sys.argv[2] if len(sys.argv) > 2 else 'reef.mp4', [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None)
