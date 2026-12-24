#!/usr/bin/env bash
# Emulator side of class-qa.yml: installs the test app, then drive.mjs drives it.
APK=$1; OUT=$2; mkdir -p "$OUT"
adb wait-for-device
adb shell wm size 1080x2400; adb shell wm density 480   # 360 dp wide, like the owner's phone
adb install -r "$APK"
adb shell pm grant com.brandyco.ayahstudio android.permission.POST_NOTIFICATIONS || true
adb shell pm grant com.brandyco.ayahstudio android.permission.RECORD_AUDIO || true
adb shell pm verify-app-links --set-state-manual 1 com.brandyco.ayahstudio all 2>/dev/null || adb shell pm set-app-links --package com.brandyco.ayahstudio 2 all || true
adb root; sleep 5; adb wait-for-device   # the clock can be moved (the notices that come after two hours)
adb reverse tcp:8787 tcp:8787
sleep 20
node qa/class-qa/drive.mjs "$OUT" || echo "drive.mjs exited with $?"
timeout 15 adb emu kill >/dev/null 2>&1 || true
sleep 5; pkill -9 -f qemu-system || true; pkill -9 -f netsimd || true
adb kill-server >/dev/null 2>&1 || true
exit 0
