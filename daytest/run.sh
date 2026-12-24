#!/usr/bin/env bash
# Emulator side of the everyday stills' route test (.github/workflows/daytest.yml): installs the app, then android.mjs.
APK=$1; OUT=$2; BUNDLE=$3
mkdir -p "$OUT"
adb wait-for-device
adb shell wm size 1080x2400
adb shell wm density 480   # 360 dp wide, like the owner's phone
adb install -r "$APK"
adb shell settings put global hide_error_dialogs 1
adb shell svc power stayon true
adb logcat -G 16M || true   # room for the whole run (GL error spam rolled the default buffer over)
adb logcat -c || true
sleep 15
node rig/daytest/android.mjs "$OUT" "$BUNDLE" || echo "android.mjs exited with $?"
# the whole run, without the GPU's repeated shared-image complaints (kept as a count)
adb logcat -d -v time AndroidRuntime:E DEBUG:F libc:F chromium:E cr_AwContents:W AyahStudio:* ActivityManager:W *:S > /tmp/lc.txt 2>/dev/null || true
grep -vE "shared_image_manager|gles2_cmd_decoder" /tmp/lc.txt > "$OUT/logcat.txt"; echo "shared-image GL complaints left out: $(grep -cE 'shared_image_manager|gles2_cmd_decoder' /tmp/lc.txt)" >> "$OUT/logcat.txt"
adb logcat -d -b crash -v time > "$OUT/crash-buffer.txt" 2>/dev/null || true
timeout 15 adb emu kill >/dev/null 2>&1 || true
sleep 5; pkill -9 -f qemu-system || true; pkill -9 -f netsimd || true; pkill -9 -f 'sdk/emulator/' || true
adb kill-server >/dev/null 2>&1 || true
exit 0
