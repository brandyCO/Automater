#!/bin/bash
# Runs inside the emulator: installs the test APK, runs the harakat test on reciter samples, measures smoothness.
set -x
OUT=out; mkdir -p $OUT
adb shell getconf PAGE_SIZE
adb push app.apk /data/local/tmp/app.apk
adb shell pm install -r -g /data/local/tmp/app.apk || { echo INSTALL FAILED; exit 1; }
echo INSTALL OK
adb shell settings put global window_animation_scale 1
PKG=com.brandyco.ayahstudio; ACT=$PKG/.HarakatTestActivity
adb logcat -c
run() { # ref, timeout seconds
  adb shell am force-stop $PKG; sleep 2
  adb logcat -c
  adb shell am start -n $ACT --es auto sample --es ref "$1"
  sleep 4; adb exec-out screencap -p > $OUT/start-${1/:/_}.png
  adb shell dumpsys gfxinfo $PKG reset > /dev/null
  t=0
  while [ $t -lt $2 ]; do
    if adb logcat -d -s HarakatTest:I | grep -q "result right"; then break; fi
    # scroll the screen while the model works, to see whether the screen stays smooth
    adb shell input swipe 540 1600 540 900 300; sleep 1; adb shell input swipe 540 900 540 1600 300
    sleep 8; t=$((t+10))
    [ $((t % 60)) = 0 ] && adb exec-out screencap -p > $OUT/mid-${1/:/_}-$t.png
  done
  adb exec-out screencap -p > $OUT/done-${1/:/_}.png
  adb logcat -d -s HarakatTest:* AndroidRuntime:E > $OUT/log-${1/:/_}.txt
  adb shell dumpsys gfxinfo $PKG > $OUT/gfx-${1/:/_}.txt
  grep -E "Total frames|Janky|percentile" $OUT/gfx-${1/:/_}.txt
  cat $OUT/log-${1/:/_}.txt | tail -5
}
run 1:2 1500
adb shell dumpsys meminfo $PKG | head -30 > $OUT/meminfo.txt
true
