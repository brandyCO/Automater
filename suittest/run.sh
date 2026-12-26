#!/usr/bin/env bash
# On the emulator: frames to compare with the web, two still screenshots, then the speed with one and three costumes, each
# frame's own work done 1, 6 and 12 times over.  suittest/run.sh APK OUT
APK=$1; OUT=$2; mkdir -p "$OUT"; T=${FRAMES:-0.5,1.5,3,4.5,6,8,10,12,14}
[ -f "$(dirname "$0")/only.env" ] && . "$(dirname "$0")/only.env"
adb wait-for-device; adb shell wm size 1080x2400; adb shell wm density 480; API=$(adb shell getprop ro.build.version.sdk | tr -d '\r'); eval "C=\${COUNTS_$API:-}"; C=${C:-${COUNTS:-1 3}}
adb install -r "$APK"; adb shell svc power stayon true; sleep 15; adb logcat -c
go() { adb shell am force-stop app.suittest; adb shell am start -W -n app.suittest/.Main "$@" >/dev/null; }
wait_for() { for i in $(seq 90); do sleep 2; [ "$(adb logcat -d -s SUIT:I | grep -c "$1")" -ge "$2" ] && return 0; done; return 1; }
# (a batch: for each costume in batch.txt, "name times": its frames, then one at full width at 1x and 12x)
if [ -f "$(dirname "$0")/batch.txt" ]; then
  f=0; k=0; mapfile -t LIST < "$(dirname "$0")/batch.txt"
  # (the whole list read first: something in adb read lines from under a while-read loop; SHARD of NSHARD takes every NSHARD-th)
  for i in "${!LIST[@]}"; do
    read -r name times again win <<< "${LIST[$i]}"; [ "$again" = "-" ] && again=""; W=(); [ -n "$win" ] && W=(--es win "$win"); [ -z "$name" ] && continue; [ $((i % ${NSHARD:-1})) -ne "${SHARD:-0}" ] && continue
    echo "costume $i $name (shard ${SHARD:-0} of ${NSHARD:-1})"
    adb shell rm -rf /sdcard/Android/data/app.suittest/files/frames
    go --es suit "$name" --es frames "$times" --ef px 1.15; f=$((f + 1)); wait_for '"frames"' $f
    adb pull /sdcard/Android/data/app.suittest/files/frames "$OUT/frames-$name" >/dev/null
    for n in 1 12; do go --es suit "$name" --ei count 1 --ei times $n --ei secs 8 "${W[@]}"; k=$((k + 1)); wait_for ownMid $k; done
    # (a third field: play its first that-many seconds twice with the same painter)
    if [ -n "$again" ]; then go --es suit "$name" --ei count 1 --ei times 1 --ei secs 8 --ei again "$again"; k=$((k + 1)); wait_for ownMid $k; fi
  done
  adb logcat -d -s SUIT:V | grep -o '{.*}' | tee "$OUT/speed.txt"
  adb logcat -d -v time AndroidRuntime:E DEBUG:F SUIT:E '*:S' > "$OUT/crashes.txt"; cat "$OUT/crashes.txt"
  timeout 15 adb emu kill >/dev/null 2>&1; sleep 4; pkill -9 -f qemu-system; exit 0
fi
if [ -z "$ONLY3" ]; then
go --es frames "$T" --ef px 1.15; wait_for '"frames"' 1; adb pull /sdcard/Android/data/app.suittest/files/frames "$OUT/frames" >/dev/null
for t in 8 16; do go --ef hold $t; sleep 6; adb exec-out screencap -p > "$OUT/hold-$t.png"; done
fi
k=0; for c in $C; do for n in 1 6 12; do
  go --ei count $c --ei times $n --ei secs 8; k=$((k + 1)); wait_for ownMid $k
done; done
# (the heaviest costume so far, the Kurdish girl, alone)
[ -z "$ONLY3" ] && for n in 1 6 12; do go --es suit kurdishGirl2 --ei count 1 --ei times $n --ei secs 8; k=$((k + 1)); wait_for ownMid $k; done
adb logcat -d -s SUIT:V | grep -o '{.*}' | tee "$OUT/speed.txt"
adb logcat -d -v time AndroidRuntime:E DEBUG:F SUIT:E '*:S' > "$OUT/crashes.txt"; cat "$OUT/crashes.txt"
timeout 15 adb emu kill >/dev/null 2>&1; sleep 4; pkill -9 -f qemu-system; exit 0
