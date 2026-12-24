#!/usr/bin/env bash
# On the emulator: for each moment a sheet of the four people to look at, then the speed with the four on screen at once
# and with one alone, each frame's own work done 1, 6 and 12 times over (a phone that many times slower).
APK=$1; OUT=$2; mkdir -p "$OUT"
adb wait-for-device; adb shell wm size 1080x2400; adb shell wm density 480
adb install -r "$APK"; adb shell svc power stayon true; sleep 15; adb logcat -c
go() { adb shell am force-stop app.rigtest; adb shell am start -W -n app.rigtest/.Main "$@" >/dev/null; }
done_=0
wait_run() { for i in $(seq 60); do sleep 2; [ "$(adb logcat -d -s RIG:I | grep -c ownMid)" -ge $(( done_ + 1 )) ] && break; done; done_=$(adb logcat -d -s RIG:I | grep -c ownMid); }
for m in five ten right wrong complete; do
  four="$m-man,$m-woman,$m-boy,$m-girl"
  go --es rigs "$four" --ez still true; sleep 6; adb exec-out screencap -p > "$OUT/still-$m.png"
  for n in 1 6 12; do go --es rigs "$four" --ei times $n --ei secs 8; wait_run; done
done
# (one alone, as a lesson shows it: the heaviest drawing of each moment)
for r in five-girl ten-woman right-woman wrong-girl complete-woman; do for n in 1 6 12; do go --es rigs "$r" --ei times $n --ei secs 8; wait_run; done; done
adb logcat -d -s RIG:V | grep -o '{.*}' | tee "$OUT/speed.txt"
adb logcat -d -v time AndroidRuntime:E DEBUG:F '*:S' > "$OUT/crashes.txt"; cat "$OUT/crashes.txt"
timeout 15 adb emu kill >/dev/null 2>&1; sleep 4; pkill -9 -f qemu-system; exit 0
