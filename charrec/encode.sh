#!/usr/bin/env bash
# Each moment's frames -> a 60 fps video, a 1/4-speed copy (to see the smears and the turn) and a contact sheet.
OUT=$1
[ -d "$OUT/frames" ] || exit 0
for d in "$OUT"/frames/*/; do
  n=$(basename "$d")
  ls "$d"/f*.png >/dev/null 2>&1 || continue
  ffmpeg -loglevel error -y -framerate 60 -i "$d/f%04d.png" -vf "scale=720:-2,format=yuv420p" -c:v libx264 -crf 17 -preset slow -movflags +faststart "$OUT/$n.mp4"
  ffmpeg -loglevel error -y -framerate 15 -i "$d/f%04d.png" -vf "scale=720:-2,fps=60,format=yuv420p" -c:v libx264 -crf 17 -preset slow -movflags +faststart "$OUT/$n-quarter-speed.mp4"
  python3 - "$d" "$OUT/$n-sheet.jpg" <<'PY'
import sys, glob
from PIL import Image
fs = sorted(glob.glob(sys.argv[1] + '/f*.png'))
sel = fs[::max(4, -(-len(fs) // 40))][:40]
if sel:
    ims = [Image.open(f).convert('RGB').resize((216, 480)) for f in sel]
    cols = 10; rows = (len(ims) + cols - 1) // cols
    out = Image.new('RGB', (216 * cols, 480 * rows), (20, 20, 20))
    for i, im in enumerate(ims): out.paste(im, ((i % cols) * 216, (i // cols) * 480))
    out.save(sys.argv[2], quality=82)
PY
done
ls -la "$OUT"/*.mp4 2>/dev/null
