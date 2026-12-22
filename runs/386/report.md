# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-option**: nothing changed on screen
- **finish fin-6-option**: recording unreadable
- **finish fin-8-scroll-hadith**: nothing changed on screen
- **finish fin-8-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-8-scroll-options**: recording unreadable
- **finish fin-8-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-9-option**: slow first reaction 1233 ms
- **finish fin-15-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-20-sheet-continue**: blank 5 frames, first at +1133 ms; slow first reaction 667 ms
- **finish fin-21-intro-continue**: blank 3 frames, first at -100 ms
- **finish fin-27-option**: recording unreadable
- **finish fin-28-green-button**: blank 6 frames, first at +0 ms
- **finish fin-30-option**: slow first reaction 1300 ms
- **finish fin-33-option**: nothing changed on screen
- **finish fin-35-option**: recording unreadable
- **finish fin-37-option**: recording unreadable
- **finish fin-38-green-button**: blank 54 frames, first at +0 ms; slow switch 4233 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  / 5230 | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | 467 | 567 |  /  | ok |
| finish | fin-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-3-green-button | tap  | 6x | 0 | 0 | 400 |  /  | ok |
| finish | fin-4-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-6-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 533 |  /  | ok |
| finish | fin-8-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-8-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-8-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-8-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-9-option | tap  | 6x | 1233 | None | 1233 |  /  | ⚠ slow first reaction 1233 ms |
| finish | fin-10-green-button | tap  | 6x | 0 | 100 | 400 |  / 1805 | ok |
| finish | fin-11-sheet-continue | tap  | 6x | 0 | 0 | 233 |  /  | ok |
| finish | fin-12-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-14-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-15-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-16-green-button | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-17-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-19-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-20-sheet-continue | tap  | 6x | 667 | None | 667 |  /  | ⚠ blank 5 frames, first at +1133 ms; slow first reaction 667 ms |
| finish | fin-21-intro-continue | tap  | 6x | 0 | None | 333 |  /  | ⚠ blank 3 frames, first at -100 ms |
| finish | fin-22-any-green | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-23-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-25-option | tap  | 6x | 0 | None | 1200 |  /  | ok |
| finish | fin-26-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-27-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-28-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 6 frames, first at +0 ms |
| finish | fin-29-any-green | tap  | 6x | 0 | None | 567 |  /  | ok |
| finish | fin-30-option | tap  | 6x | 1300 | None | 1300 |  /  | ⚠ slow first reaction 1300 ms |
| finish | fin-31-green-button | tap  | 6x | 0 | 233 | 500 |  / 1155 | ok |
| finish | fin-32-sheet-continue | tap  | 6x | 0 | 0 | 600 |  /  | ok |
| finish | fin-33-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-34-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-35-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-36-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-37-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-38-green-button | tap  | 6x | 0 | 4233 | 4233 |  / 2678 | ⚠ blank 54 frames, first at +0 ms; slow switch 4233 ms |
| finish | fin-39-intro-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-40-intro-continue | tap  | 6x | 0 | 0 | 0 | 2658 / 867 | ok |
| finish | fin-boost-pill | check | | | | | | ok: Lesson complete: 10:56 Lesson complete! Hadith 1 2x Maghrib boost +5 Light VA0 Lesson complete! Hadith 1 2x Maghrib boost +5 Light |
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

## Vibrations asked for by the app (35 in dumpsys vibrator_manager)

```
createTime: 12-22 10:38:00.200, startTime: 12-22 10:38:00.203, endTime: 12-22 10:38:00.317, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:40:16.323, startTime: 12-22 10:40:16.345, endTime: 12-22 10:40:16.474, durationMs: 150, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:42:44.198, startTime: 12-22 10:42:44.198, endTime: 12-22 10:42:44.299, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:45:19.608, startTime: 12-22 10:45:19.639, endTime: 12-22 10:45:19.757, durationMs: 149, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:45:44.957, startTime: 12-22 10:45:44.957, endTime: 12-22 10:45:45.065, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:46:26.525, startTime: 12-22 10:46:26.526, endTime: 12-22 10:46:26.631, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:46:41.456, startTime: 12-22 10:46:41.457, endTime: 12-22 10:46:41.618, durationMs: 162, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:46:42.309, startTime: 12-22 10:46:42.313, endTime: 12-22 10:46:42.424, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:46:42.719, startTime: 12-22 10:46:42.719, endTime: 12-22 10:46:42.864, durationMs: 146, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:46:57.597, startTime: 12-22 10:46:57.598, endTime: 12-22 10:46:57.699, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:47:10.551, startTime: 12-22 10:47:10.551, endTime: 12-22 10:47:10.653, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:47:23.736, startTime: 12-22 10:47:23.737, endTime: 12-22 10:47:23.840, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:47:38.656, startTime: 12-22 10:47:38.657, endTime: 12-22 10:47:38.781, durationMs: 125, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:48:05.118, startTime: 12-22 10:48:05.118, endTime: 12-22 10:48:05.219, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:48:17.693, startTime: 12-22 10:48:17.695, endTime: 12-22 10:48:17.811, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:48:28.942, startTime: 12-22 10:48:28.942, endTime: 12-22 10:48:29.044, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:48:42.001, startTime: 12-22 10:48:42.001, endTime: 12-22 10:48:42.102, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:50:21.123, startTime: 12-22 10:50:21.124, endTime: 12-22 10:50:21.229, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:50:32.990, startTime: 12-22 10:50:32.991, endTime: 12-22 10:50:33.122, durationMs: 132, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:50:45.144, startTime: 12-22 10:50:45.145, endTime: 12-22 10:50:45.246, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:50:57.357, startTime: 12-22 10:50:57.357, endTime: 12-22 10:50:57.458, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:51:15.178, startTime: 12-22 10:51:15.178, endTime: 12-22 10:51:15.282, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:51:52.852, startTime: 12-22 10:51:52.853, endTime: 12-22 10:51:52.956, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:52:05.793, startTime: 12-22 10:52:05.794, endTime: 12-22 10:52:05.896, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:52:19.349, startTime: 12-22 10:52:19.351, endTime: 12-22 10:52:19.458, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:52:33.485, startTime: 12-22 10:52:33.485, endTime: 12-22 10:52:33.645, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:52:34.573, startTime: 12-22 10:52:34.578, endTime: 12-22 10:52:34.679, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:52:34.752, startTime: 12-22 10:52:34.754, endTime: 12-22 10:52:34.857, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:52:50.489, startTime: 12-22 10:52:50.490, endTime: 12-22 10:52:50.592, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:55:50.534, startTime: 12-22 10:55:50.538, endTime: 12-22 10:55:50.642, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:56:13.162, startTime: 12-22 10:56:13.163, endTime: 12-22 10:56:13.265, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:56:36.106, startTime: 12-22 10:56:36.106, endTime: 12-22 10:56:36.208, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:56:39.949, startTime: 12-22 10:56:39.951, endTime: 12-22 10:56:40.081, durationMs: 132, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:56:41.599, startTime: 12-22 10:56:41.601, endTime: 12-22 10:56:41.704, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:57:54.226, startTime: 12-22 10:57:54.227, endTime: 12-22 10:57:54.328, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
