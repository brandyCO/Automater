#!/usr/bin/env bash
# On the emulator: a sheet of nine moments of each costume to look at, then the speed of the Kurdish man, of the boy with his
# goat, of the fennec, the palm and the elephant, and of four at once, with each frame's own work done 1, 6 and 12 times over (Android 8: once,
# its Picture refuses the pictures a phone's chip holds).
APK=$1; OUT=$2; mkdir -p "$OUT"
adb wait-for-device; adb shell wm size 1080x2400; adb shell wm density 480
adb install -r "$APK"; adb shell svc power stayon true; sleep 15; adb logcat -c
go() { adb shell am force-stop app.rigtest; adb shell am start -W -n app.rigtest/.Main "$@" >/dev/null; }
IDS=$(cd "$(dirname "$0")/assets" && ls *.suit | sed 's/.suit$//')
for id in $IDS; do go --es who $id --ez still true; sleep 5; adb exec-out screencap -p > "$OUT/$id.png"; done
done_=0
TIMES='1 6 12'; [ "$(adb shell getprop ro.build.version.sdk | tr -d '\r')" -lt 28 ] && TIMES=1
for who in kurdish3 kurdishBoy3 fennecR palm3 elephantD kurdish3,kurdishDress3,horse4,camel3; do for n in $TIMES; do
  go --es who $who --ei times $n --ei secs 15
  for i in $(seq 60); do sleep 2; adb logcat -d -s AndroidRuntime:E | grep -q FATAL && break 3; [ -z "$(adb shell pidof app.rigtest)" ] && break; [ "$(adb logcat -d -s RIG:I | grep -c ownMid)" -gt "$done_" ] && break; done
  done_=$(adb logcat -d -s RIG:I | grep -c ownMid)
done; done
adb logcat -d -s RIG:V | grep -o '{.*}' | tee "$OUT/speed.txt"
{ adb logcat -d -v time RIG:E AndroidRuntime:E DEBUG:F '*:S'; adb logcat -d -v time | grep -iE '(lowmemorykiller|ActivityManager|am_kill|am_proc_died).*rigtest.*(kill|died|lmk)|lowmemorykiller.*rigtest' | grep -v 'force stop\|from pid'; } > "$OUT/crashes.txt"; cat "$OUT/crashes.txt"
timeout 15 adb emu kill >/dev/null 2>&1; sleep 4; pkill -9 -f qemu-system; exit 0
