# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (1)

- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coins | co-path | tap  | 6x | 0 | 67 | 2300 | 667 / 141 | ok |
| coins | co-start-bubble | tap  | 6x | 0 | None | 0 |  / 468 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,742.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{229f14b u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 6x | 0 | None | 0 |  / 334 | ok |
| coins | co-popover-start | tap  | 6x | 0 | None | 933 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 6x | 0 | 0 | 0 | 1142 / 147 | ok |
| coins | co-live | tap  | 6x | 0 | 0 | 1067 | 1847 / 56 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-22 08:15:12.435, startTime: 12-22 08:15:12.441, endTime: 12-22 08:15:12.582, durationMs: 147, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:17:48.224, startTime: 12-22 08:17:48.225, endTime: 12-22 08:17:48.331, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:18:52.708, startTime: 12-22 08:18:52.709, endTime: 12-22 08:18:52.813, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
