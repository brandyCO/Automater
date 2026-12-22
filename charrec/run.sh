#!/usr/bin/env bash
# Emulator side of the character recordings (.github/workflows/charrec.yml): installs the app, then rec.mjs records.
APK=$1; OUT=$2
mkdir -p "$OUT"
adb wait-for-device
adb shell wm size 1080x2400
adb shell wm density 480   # 360 dp wide, like the owner's phone
adb install -r "$APK"
adb shell pm grant com.brandyco.ayahstudio android.permission.POST_NOTIFICATIONS || true
adb shell settings put global hide_error_dialogs 1
adb shell appops set com.brandyco.ayahstudio SCHEDULE_EXACT_ALARM allow || true
adb shell svc power stayon true
sleep 20
node rig/charrec/rec.mjs "$OUT" || echo "rec.mjs exited with $?"
adb logcat -d -v time AndroidRuntime:E DEBUG:F *:S > "$OUT/crashes.txt" 2>/dev/null || true
# the runner's own "emu kill" can wait a long time: stop the emulator here (everything is pulled by now)
timeout 15 adb emu kill >/dev/null 2>&1 || true
sleep 5; pkill -9 -f qemu-system || true; pkill -9 -f netsimd || true; pkill -9 -f 'sdk/emulator/' || true
adb kill-server >/dev/null 2>&1 || true
exit 0
