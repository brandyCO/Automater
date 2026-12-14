# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **finish fin-open**: blank 2 frames, first at +67 ms
- **finish fin-2-option**: recording unreadable
- **finish fin-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-5-scroll-options**: recording unreadable
- **finish fin-5-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-9-option**: dark flash at -100 ms
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-20-option**: nothing changed on screen
- **finish fin-36-option**: nothing changed on screen
- **finish fin-43-option**: nothing changed on screen
- **finish fin-44-green-button**: blank 7 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 833 |  / 178 | ⚠ blank 2 frames, first at +67 ms |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 367 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-4-any-green | tap  | 6x | 0 | None | 467 |  /  | ok |
| finish | fin-5-scroll-hadith | swipe  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-5-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-6-option | tap  | 6x | 0 | None | 1133 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | 200 | 433 |  / 1363 | ok |
| finish | fin-8-sheet-continue | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-9-option | tap  | 6x | 0 | 0 | 0 |  /  | ⚠ dark flash at -100 ms |
| finish | fin-10-option | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-12-option | tap  | 6x | 0 | None | 767 |  /  | ok |
| finish | fin-13-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-14-sheet-continue | tap  | 6x | 0 | 0 | 467 |  /  | ok |
| finish | fin-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-16-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-17-sheet-continue | tap  | 6x | 0 | 100 | 467 |  /  | ok |
| finish | fin-18-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-19-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-20-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-21-green-button | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-22-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-23-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-24-sheet-continue | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-25-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-26-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-27-sheet-continue | tap  | 6x | 0 | 267 | 467 |  /  | ok |
| finish | fin-28-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-29-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-30-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-31-option | tap  | 6x | 0 | None | 967 |  /  | ok |
| finish | fin-32-green-button | tap  | 6x | 0 | None | 233 |  / 1009 | ok |
| finish | fin-33-sheet-continue | tap  | 6x | 0 | 0 | 200 |  /  | ok |
| finish | fin-34-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-35-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-36-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-37-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-38-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-39-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-40-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-41-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-42-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-43-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-44-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 7 frames, first at +0 ms |
| finish | fin-45-any-green | tap  | 6x | 0 | None | 600 |  /  | ok |
| finish | fin-46-option | tap  | 6x | 0 | None | 733 |  /  | ok |
| finish | fin-47-green-button | tap  | 6x | 0 | 67 | 300 |  / 1115 | ok |
| finish | fin-48-sheet-continue | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| finish | fin-49-option | tap  | 6x | 0 | None | 800 |  /  | ok |
| finish | fin-50-green-button | tap  | 6x | 0 | None | 67 |  / 1049 | ok |
| finish | fin-51-sheet-continue | tap  | 6x | 0 | 0 | 333 |  /  | ok |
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
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-14 07:38:35.864, startTime: 12-14 07:38:35.870, endTime: 12-14 07:38:35.990, durationMs: 126, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:38:57.416, startTime: 12-14 07:38:57.417, endTime: 12-14 07:38:57.520, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:39:08.129, startTime: 12-14 07:39:08.130, endTime: 12-14 07:39:08.246, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:39:41.367, startTime: 12-14 07:39:41.368, endTime: 12-14 07:39:41.472, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:39:53.517, startTime: 12-14 07:39:53.518, endTime: 12-14 07:39:53.679, durationMs: 162, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:39:54.822, startTime: 12-14 07:39:54.823, endTime: 12-14 07:39:54.924, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:39:55.004, startTime: 12-14 07:39:55.005, endTime: 12-14 07:39:55.109, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:40:06.166, startTime: 12-14 07:40:06.167, endTime: 12-14 07:40:06.268, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:40:16.859, startTime: 12-14 07:40:16.859, endTime: 12-14 07:40:16.961, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:40:56.976, startTime: 12-14 07:40:56.976, endTime: 12-14 07:40:57.077, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:08.083, startTime: 12-14 07:41:08.084, endTime: 12-14 07:41:08.184, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:19.454, startTime: 12-14 07:41:19.454, endTime: 12-14 07:41:19.557, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:34.727, startTime: 12-14 07:41:34.727, endTime: 12-14 07:41:34.828, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:45.314, startTime: 12-14 07:41:45.315, endTime: 12-14 07:41:45.418, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:55.988, startTime: 12-14 07:41:56.029, endTime: 12-14 07:41:56.166, durationMs: 178, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:06.580, startTime: 12-14 07:42:06.581, endTime: 12-14 07:42:06.685, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:17.180, startTime: 12-14 07:42:17.180, endTime: 12-14 07:42:17.281, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:28.066, startTime: 12-14 07:42:28.067, endTime: 12-14 07:42:28.180, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:43:35.530, startTime: 12-14 07:43:35.532, endTime: 12-14 07:43:35.647, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:43:46.772, startTime: 12-14 07:43:46.773, endTime: 12-14 07:43:46.875, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:43:58.201, startTime: 12-14 07:43:58.202, endTime: 12-14 07:43:58.338, durationMs: 136, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:44:58.383, startTime: 12-14 07:44:58.385, endTime: 12-14 07:44:58.500, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:45:09.103, startTime: 12-14 07:45:09.103, endTime: 12-14 07:45:09.204, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:45:19.938, startTime: 12-14 07:45:19.939, endTime: 12-14 07:45:20.047, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:46:11.171, startTime: 12-14 07:46:11.171, endTime: 12-14 07:46:11.272, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:46:21.855, startTime: 12-14 07:46:21.856, endTime: 12-14 07:46:21.960, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:46:32.549, startTime: 12-14 07:46:32.549, endTime: 12-14 07:46:32.650, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:47:18.673, startTime: 12-14 07:47:18.674, endTime: 12-14 07:47:18.776, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:47:30.260, startTime: 12-14 07:47:30.261, endTime: 12-14 07:47:30.364, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:47:42.035, startTime: 12-14 07:47:42.076, endTime: 12-14 07:47:42.237, durationMs: 201, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:47:42.940, startTime: 12-14 07:47:42.942, endTime: 12-14 07:47:43.046, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:47:54.297, startTime: 12-14 07:47:54.297, endTime: 12-14 07:47:54.398, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:48:04.534, startTime: 12-14 07:48:04.534, endTime: 12-14 07:48:04.636, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:48:14.959, startTime: 12-14 07:48:14.960, endTime: 12-14 07:48:15.061, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:49:14.603, startTime: 12-14 07:49:14.604, endTime: 12-14 07:49:14.708, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:49:24.820, startTime: 12-14 07:49:24.821, endTime: 12-14 07:49:24.921, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:49:35.213, startTime: 12-14 07:49:35.214, endTime: 12-14 07:49:35.314, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:50:16.806, startTime: 12-14 07:50:16.807, endTime: 12-14 07:50:16.913, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:50:27.825, startTime: 12-14 07:50:27.826, endTime: 12-14 07:50:27.926, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:52:04.946, startTime: 12-14 07:52:04.947, endTime: 12-14 07:52:05.056, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
