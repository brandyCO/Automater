# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (18)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-scroll-hadith**: nothing changed on screen
- **finish fin-2-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-2-scroll-options**: nothing changed on screen
- **finish fin-2-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-9-option**: nothing changed on screen
- **finish fin-11-option**: nothing changed on screen
- **finish fin-13-option**: recording unreadable
- **finish fin-15-option**: recording unreadable
- **finish fin-17-option**: recording unreadable
- **finish fin-19-option**: nothing changed on screen
- **finish fin-21-option**: nothing changed on screen
- **finish fin-23-option**: slow first reaction 667 ms
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-27-option**: nothing changed on screen
- **finish fin-40-option**: slow first reaction 933 ms
- **finish fin-51-option**: slow first reaction 1033 ms
- **finish fin-path-after**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 667 |  /  | ok |
| finish | fin-2-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-2-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-2-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-2-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-3-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-4-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-5-sheet-continue | tap  | 6x | 0 | 100 | 400 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-8-panel-continue | tap  | 6x | 0 | 100 | 600 |  /  | ok |
| finish | fin-9-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-10-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-11-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-12-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-13-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-14-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-15-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-16-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-17-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-21-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-22-green-button | tap  | 6x | 0 | None | 700 |  /  | ok |
| finish | fin-23-option | tap  | 6x | 667 | None | 667 |  /  | ⚠ slow first reaction 667 ms |
| finish | fin-24-green-button | tap  | 6x | 0 | None | 433 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-25-sheet-continue | tap  | 6x | 0 | 167 | 667 |  /  | ok |
| finish | fin-26-any-green | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-27-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-28-green-button | tap  | 6x | 0 | None | 567 |  /  | ok |
| finish | fin-29-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-30-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-31-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-32-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-33-green-button | tap  | 6x | 0 | None | 267 |  / 1333 | ok |
| finish | fin-34-sheet-continue | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| finish | fin-37-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-38-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-39-panel-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-40-option | tap  | 6x | 933 | None | 933 |  /  | ⚠ slow first reaction 933 ms |
| finish | fin-41-green-button | tap  | 6x | 0 | None | 100 |  / 863 | ok |
| finish | fin-42-sheet-continue | tap  | 6x | 0 | 0 | 500 |  /  | ok |
| finish | fin-44-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-45-green-button | tap  | 6x | 0 | None | 200 |  / 1076 | ok |
| finish | fin-46-sheet-continue | tap  | 6x | 0 | 0 | 133 |  /  | ok |
| finish | fin-47-any-green | tap  | 6x | 0 | None | 533 |  /  | ok |
| finish | fin-48-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-49-green-button | tap  | 6x | 0 | None | 0 |  / 891 | ok |
| finish | fin-50-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-51-option | tap  | 6x | 1033 | None | 1033 |  /  | ⚠ slow first reaction 1033 ms |
| finish | fin-52-green-button | tap  | 6x | 0 | None | 300 |  / 865 | ok |
| finish | fin-53-sheet-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-54-sheet-continue | tap  | 6x | 0 | 0 | 1367 | 1636 / 905 | ok |
| finish | fin-path-after | route #/learn | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-path-after-lesson | check | | | | | | ok: course path after the lesson: 23 words read; no course-path failure |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |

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
cut 114px: Deeds are by intentions
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (49 in dumpsys vibrator_manager)

```
createTime: 12-24 11:46:21.453, startTime: 12-24 11:46:21.475, endTime: 12-24 11:46:21.676, durationMs: 223, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:49:07.041, startTime: 12-24 11:49:07.060, endTime: 12-24 11:49:07.166, durationMs: 125, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:50:59.231, startTime: 12-24 11:50:59.231, endTime: 12-24 11:50:59.368, durationMs: 138, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:51:59.467, startTime: 12-24 11:51:59.469, endTime: 12-24 11:51:59.574, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:54:15.407, startTime: 12-24 11:54:15.408, endTime: 12-24 11:54:15.519, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:54:40.550, startTime: 12-24 11:54:40.551, endTime: 12-24 11:54:40.653, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:55:05.637, startTime: 12-24 11:55:05.637, endTime: 12-24 11:55:05.739, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:55:31.537, startTime: 12-24 11:55:31.538, endTime: 12-24 11:55:31.641, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:55:57.974, startTime: 12-24 11:55:57.974, endTime: 12-24 11:55:58.076, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:56:23.259, startTime: 12-24 11:56:23.259, endTime: 12-24 11:56:23.367, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:56:51.028, startTime: 12-24 11:56:51.029, endTime: 12-24 11:56:51.134, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:59:27.935, startTime: 12-24 11:59:27.936, endTime: 12-24 11:59:28.037, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:00:55.808, startTime: 12-24 12:00:55.809, endTime: 12-24 12:00:55.910, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:02:36.480, startTime: 12-24 12:02:36.481, endTime: 12-24 12:02:36.581, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:03:58.487, startTime: 12-24 12:03:58.488, endTime: 12-24 12:03:58.590, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:04:11.108, startTime: 12-24 12:04:11.109, endTime: 12-24 12:04:11.285, durationMs: 177, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:06:14.919, startTime: 12-24 12:06:14.922, endTime: 12-24 12:06:15.024, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:07:02.630, startTime: 12-24 12:07:02.630, endTime: 12-24 12:07:02.735, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:09:05.128, startTime: 12-24 12:09:05.131, endTime: 12-24 12:09:05.232, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:09:52.796, startTime: 12-24 12:09:52.798, endTime: 12-24 12:09:52.900, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:10:27.387, startTime: 12-24 12:10:27.387, endTime: 12-24 12:10:27.549, durationMs: 162, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:10:29.058, startTime: 12-24 12:10:29.059, endTime: 12-24 12:10:29.160, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:10:29.431, startTime: 12-24 12:10:29.432, endTime: 12-24 12:10:29.537, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:11:20.693, startTime: 12-24 12:11:20.694, endTime: 12-24 12:11:20.796, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:13:06.005, startTime: 12-24 12:13:06.008, endTime: 12-24 12:13:06.109, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:13:47.646, startTime: 12-24 12:13:47.647, endTime: 12-24 12:13:47.764, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:14:30.788, startTime: 12-24 12:14:30.791, endTime: 12-24 12:14:30.893, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:15:16.247, startTime: 12-24 12:15:16.249, endTime: 12-24 12:15:16.353, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:16:04.737, startTime: 12-24 12:16:04.738, endTime: 12-24 12:16:04.900, durationMs: 163, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:16:05.699, startTime: 12-24 12:16:05.701, endTime: 12-24 12:16:05.803, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:16:05.969, startTime: 12-24 12:16:05.969, endTime: 12-24 12:16:06.072, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:17:04.634, startTime: 12-24 12:17:04.635, endTime: 12-24 12:17:04.736, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:18:25.680, startTime: 12-24 12:18:25.680, endTime: 12-24 12:18:25.783, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:19:31.291, startTime: 12-24 12:19:31.291, endTime: 12-24 12:19:31.452, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:19:32.350, startTime: 12-24 12:19:32.350, endTime: 12-24 12:19:32.452, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:19:32.563, startTime: 12-24 12:19:32.564, endTime: 12-24 12:19:32.665, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:20:29.347, startTime: 12-24 12:20:29.349, endTime: 12-24 12:20:29.493, durationMs: 146, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:21:15.020, startTime: 12-24 12:21:15.021, endTime: 12-24 12:21:15.217, durationMs: 198, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:22:06.665, startTime: 12-24 12:22:06.666, endTime: 12-24 12:22:06.787, durationMs: 122, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:22:54.476, startTime: 12-24 12:22:54.480, endTime: 12-24 12:22:54.640, durationMs: 164, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
