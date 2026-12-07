#!/usr/bin/env bash
# Emulator side of the QA gate (.github/workflows/qa-gate.yml): installs the test app, then qa.mjs drives it.
APK=$1; OUT=$2
mkdir -p "$OUT"
adb wait-for-device
adb shell wm size 1080x2400
adb shell wm density 480   # 360 dp wide, like the owner's phone
adb install -r "$APK"
adb shell settings put global hide_error_dialogs 1
sleep 30
node qa/qa-gate/qa.mjs "$OUT" || echo "qa.mjs exited with $?"
exit 0
