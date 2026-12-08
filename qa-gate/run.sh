#!/usr/bin/env bash
# Emulator side of the QA gate (.github/workflows/qa-gate.yml): installs the test app, then qa.mjs drives it.
APK=$1; OUT=$2
mkdir -p "$OUT"
adb wait-for-device
adb shell wm size 1080x2400
adb shell wm density 480   # 360 dp wide, like the owner's phone
adb install -r "$APK"
adb shell pm grant com.brandyco.ayahstudio android.permission.POST_NOTIFICATIONS || true  # the media card needs it on Android 13
adb shell settings put global hide_error_dialogs 1
sleep 30
# host + guest memory every 5 s (the emulator died in runs 9-12 once the signed-in app was up)
( while true; do echo "== $(date +%T)"; free -m | sed -n 2p; ps -eo rss,comm --sort=-rss | head -3; adb shell dumpsys meminfo com.brandyco.ayahstudio 2>/dev/null | grep -E 'TOTAL PSS|TOTAL RSS|Graphics|GL mtrack|EGL mtrack' | head -4; sleep 5; done > "$OUT/mem.txt" 2>&1 ) &
node qa/qa-gate/qa.mjs "$OUT" || echo "qa.mjs exited with $?"
adb devices >> "$OUT/mem.txt" 2>&1
# The emulator's own process crashed (runs 19, 22: at a chest opening): stop what is left of it, or the runner waits ~45 min
timeout 10 adb get-state >/dev/null 2>&1 || echo "emulator gone: stopping its processes" >> "$OUT/mem.txt"
# 7 Dec: with swangle the runner's own "emu kill" can wait 40+ min for the emulator to exit: everything is pulled by now, stop it here.
timeout 15 adb emu kill >/dev/null 2>&1 || true
sleep 5; pkill -9 -f qemu-system || true; pkill -9 -f netsimd || true; pkill -9 -f 'sdk/emulator/' || true
adb kill-server >/dev/null 2>&1 || true
exit 0
