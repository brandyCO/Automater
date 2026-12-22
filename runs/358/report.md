# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **coins co-path**: slow switch 1767 ms
- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn
- **coins co-live**: blank 6 frames, first at +0 ms; dark flash at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coins | co-path | tap  | 6x | 0 | 1767 | 2133 | 746 / 123 | ⚠ slow switch 1767 ms |
| coins | co-start-bubble | tap  | 6x | 0 | None | 0 |  / 724 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,738.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{6092526 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 6x | 0 | None | 67 |  / 174 | ok |
| coins | co-popover-start | tap  | 6x | 0 | None | 767 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 6x | 0 | None | 0 | 1455 / 1 | ok |
| coins | co-live | tap  | 6x | 0 | 0 | 733 | 1392 / 74 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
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
createTime: 12-22 08:13:17.919, startTime: 12-22 08:13:17.931, endTime: 12-22 08:13:18.077, durationMs: 158, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:14:07.794, startTime: 12-22 08:14:07.796, endTime: 12-22 08:14:07.905, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:14:41.595, startTime: 12-22 08:14:41.595, endTime: 12-22 08:14:41.727, durationMs: 133, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
