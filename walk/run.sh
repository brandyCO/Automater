#!/usr/bin/env bash
# Emulator side of the walkthrough (.github/workflows/walk.yml): installs the test app, then walk.mjs drives and records it.
APK=$1; OUT=$2
mkdir -p "$OUT"
adb wait-for-device
adb shell wm size 1080x2400
adb shell wm density 480
adb install -r "$APK"
adb shell pm grant com.brandyco.ayahstudio android.permission.POST_NOTIFICATIONS || true
adb shell settings put global hide_error_dialogs 1
sleep 30
node w/walk/walk.mjs "$OUT" || echo "walk.mjs exited with $?"
timeout 15 adb emu kill >/dev/null 2>&1 || true
sleep 5; pkill -9 -f qemu-system || true; pkill -9 -f netsimd || true; pkill -9 -f 'sdk/emulator/' || true
adb kill-server >/dev/null 2>&1 || true
exit 0
