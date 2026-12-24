#!/usr/bin/env bash
# On the emulator: a sheet of still moments to look at, then the speed with one and three characters, with each frame's own
# work done 1, 6 and 12 times over.
APK=$1; OUT=$2; mkdir -p "$OUT"
adb wait-for-device; adb shell wm size 1080x2400; adb shell wm density 480
adb install -r "$APK"; adb shell svc power stayon true; sleep 15; adb logcat -c
go() { adb shell am force-stop app.rigtest; adb shell am start -W -n app.rigtest/.Main "$@" >/dev/null; }
go --ez still true; sleep 8; adb exec-out screencap -p > "$OUT/still.png"
for c in 1 3; do for n in 1 6 12; do
  go --ei count $c --ei times $n --ei secs 8
  for i in $(seq 60); do sleep 2; [ "$(adb logcat -d -s RIG:I | grep -c ownMid)" -ge $(( ${done_:-0} + 1 )) ] && break; done
  done_=$(adb logcat -d -s RIG:I | grep -c ownMid); [ $c$n = 11 ] && adb exec-out screencap -p > "$OUT/live.png"
done; done
adb logcat -d -s RIG:V | grep -o '{.*}' | tee "$OUT/speed.txt"
adb logcat -d -v time AndroidRuntime:E DEBUG:F '*:S' > "$OUT/crashes.txt"; cat "$OUT/crashes.txt"
timeout 15 adb emu kill >/dev/null 2>&1; sleep 4; pkill -9 -f qemu-system; exit 0
