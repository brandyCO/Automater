# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **coins co-path**: blank 170 frames, first at +4400 ms; slow first reaction 4400 ms; slow switch 10067 ms
- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn
- **coins co-goals**: slow first reaction 1000 ms; slow switch 1000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coins | co-path | tap  | 12x | 4400 | 10067 | 4400 | 9367 / 6571 | ⚠ blank 170 frames, first at +4400 ms; slow first reaction 4400 ms; slow switch 10067 ms |
| coins | co-start-bubble | tap  | 12x | 0 | None | 0 |  / 413 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,740.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{a684335 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 12x | 0 | None | 0 |  / 564 | ok |
| coins | co-popover-start | tap  | 12x | 0 | None | 1100 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 12x | 1000 | 1000 | 1000 | 1885 / 1 | ⚠ slow first reaction 1000 ms; slow switch 1000 ms |
| coins | co-live | tap  | 12x | 0 | 0 | 1833 | 2678 / 33 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
createTime: 12-22 08:41:25.822, startTime: 12-22 08:41:25.854, endTime: 12-22 08:41:26.060, durationMs: 238, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:43:28.135, startTime: 12-22 08:43:28.136, endTime: 12-22 08:43:28.239, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:44:29.773, startTime: 12-22 08:44:29.774, endTime: 12-22 08:44:29.948, durationMs: 175, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
