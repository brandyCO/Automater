#!/usr/bin/env bash
# Publishes a QA gate run: the recordings as release qa-N (one mp4 per step), the report, contact sheets, screenshots
# (as jpg) and logs on branch qa-results under runs/N.
OUT=$1; N=$2; SHA=$3
[ -d "$OUT" ] || exit 0
mkdir -p "$OUT/jpg"
for f in "$OUT"/shots/*.png; do [ -e "$f" ] && ffmpeg -loglevel error -y -i "$f" -vf scale=540:-2 -q:v 4 "$OUT/jpg/$(basename "${f%.png}").jpg"; done
if ls "$OUT"/clips/*.mp4 >/dev/null 2>&1; then
  gh release create "qa-$N" --repo "$GITHUB_REPOSITORY" --target "$GITHUB_SHA" --title "QA gate $N (app $SHA)" --notes "Step recordings of QA gate run $N on ayah-studio $SHA" "$OUT"/clips/*.mp4 || echo "release failed"
fi
R=https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}
cd /tmp
if ! git clone -q --depth 1 --branch qa-results "$R" res 2>/dev/null; then
  rm -rf res; mkdir res; cd res; git init -q; git checkout -q --orphan qa-results; git remote add origin "$R"; cd ..
fi
cd res
D=runs/$N; mkdir -p "$D"
cp -r "$GITHUB_WORKSPACE/$OUT/sheets" "$D/" 2>/dev/null
cp -r "$GITHUB_WORKSPACE/$OUT/cards" "$D/" 2>/dev/null || true
cp -r "$GITHUB_WORKSPACE/$OUT/store" "$D/" 2>/dev/null || true
cp "$GITHUB_WORKSPACE/$OUT"/*.cpuprofile "$D/" 2>/dev/null || true
cp -r "$GITHUB_WORKSPACE/$OUT/jpg" "$D/shots"; cp -r "$GITHUB_WORKSPACE/$OUT/ocr" "$D/" 2>/dev/null; rm -f "$D"/ocr/*.png
for f in report.md steps.json log.txt errors.txt crashes.txt logcat.txt logcat-full.txt geometry.json mem.txt dmesg.txt anr.txt vibrations.txt welcome.json reader-bars.json popups.json perf.json page-errors.txt native-lines.txt bar-probe.txt goals-prof.txt lightmode.txt start-prof.txt scheme.txt alarms.txt bgcpu.txt fontsig.txt; do
  s="$GITHUB_WORKSPACE/$OUT/$f"; [ -e "$s" ] || continue
  # GitHub refuses files over 100 MB (run 19 lost every result to a 781 MB log): keep the last 20 MB of a big one
  if [ "$(stat -c %s "$s")" -gt 40000000 ]; then tail -c 20000000 "$s" > "$D/$f"; else cp "$s" "$D/"; fi
done
echo "app $SHA" > "$D/APP_COMMIT"
git config user.name "qa-gate"; git config user.email "qa-gate@users.noreply.github.com"
git add -A && git commit -qm "QA gate run $N (app $SHA)"
for i in 1 2 3 4; do git push -q origin HEAD:qa-results && break; git pull -q --rebase origin qa-results; sleep 3; done
