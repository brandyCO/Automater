# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **finish fin-open**: recording unreadable
- **finish fin-2-option**: nothing changed on screen
- **finish fin-4-option**: recording unreadable
- **finish fin-8-option**: nothing changed on screen
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-19-option**: nothing changed on screen
- **finish fin-23-option**: recording unreadable
- **finish fin-24-option**: nothing changed on screen
- **finish fin-25-option**: nothing changed on screen
- **finish fin-26-option**: recording unreadable
- **finish fin-27-option**: nothing changed on screen
- **finish fin-28-option**: recording unreadable
- **finish fin-32-check**: recording unreadable
- **finish fin-38-scroll-hadith**: nothing changed on screen
- **finish fin-38-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved 0 px, options moved 0 px
- **finish fin-38-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved -21 px
- **finish fin-42-option**: recording unreadable
- **finish fin-43-option**: recording unreadable
- **finish fin-44-option**: nothing changed on screen
- **finish fin-50-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/understand/u1/0 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-4-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-8-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-9-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-12-sheet-continue | tap  | 6x | 0 | 33 | 0 |  /  | ok |
| finish | fin-13-any-green | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-14-picture | tap  | 6x | 0 | None | 933 |  /  | ok |
| finish | fin-15-check | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-16-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-22-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-23-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-24-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-25-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-26-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-27-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-28-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-32-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-33-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-34-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-35-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-36-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-37-green-button | tap  | 6x | 0 | 267 | 567 |  /  | ok |
| finish | fin-38-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-38-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved 0 px, options moved 0 px |
| finish | fin-38-scroll-options | swipe  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-38-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved -21 px |
| finish | fin-39-sheet-continue | tap  | 6x | 0 | 0 | 667 |  /  | ok |
| finish | fin-40-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-41-green-button | tap  | 6x | 0 | 300 | 300 |  /  | ok |
| finish | fin-42-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-43-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-44-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-46-green-button | tap  | 6x | 0 | None | 367 |  /  | ok |
| finish | fin-47-any-green | tap  | 6x | 0 | None | 533 |  /  | ok |
| finish | fin-48-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-49-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-50-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-51-green-button | tap  | 6x | 0 | 67 | 267 |  /  | ok |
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

## Vibrations asked for by the app (28 in dumpsys vibrator_manager)

```
createTime: 12-15 12:11:43.237, startTime: 12-15 12:11:43.240, endTime: 12-15 12:11:43.358, durationMs: 121, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:12:06.315, startTime: 12-15 12:12:06.316, endTime: 12-15 12:12:06.417, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:12:28.370, startTime: 12-15 12:12:28.371, endTime: 12-15 12:12:28.502, durationMs: 131, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:12:38.649, startTime: 12-15 12:12:38.649, endTime: 12-15 12:12:38.751, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:12:49.630, startTime: 12-15 12:12:49.631, endTime: 12-15 12:12:49.737, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:13:10.869, startTime: 12-15 12:13:10.870, endTime: 12-15 12:13:10.974, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:13:21.925, startTime: 12-15 12:13:21.926, endTime: 12-15 12:13:22.027, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:13:33.196, startTime: 12-15 12:13:33.198, endTime: 12-15 12:13:33.306, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:13:44.366, startTime: 12-15 12:13:44.366, endTime: 12-15 12:13:44.467, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:13:55.564, startTime: 12-15 12:13:55.564, endTime: 12-15 12:13:55.665, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:14:06.208, startTime: 12-15 12:14:06.209, endTime: 12-15 12:14:06.310, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:14:16.673, startTime: 12-15 12:14:16.673, endTime: 12-15 12:14:16.775, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:15:13.922, startTime: 12-15 12:15:13.924, endTime: 12-15 12:15:14.052, durationMs: 129, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:15:25.268, startTime: 12-15 12:15:25.269, endTime: 12-15 12:15:25.371, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:15:36.002, startTime: 12-15 12:15:36.003, endTime: 12-15 12:15:36.105, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:17:06.999, startTime: 12-15 12:17:07.000, endTime: 12-15 12:17:07.103, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:17:17.892, startTime: 12-15 12:17:17.892, endTime: 12-15 12:17:17.999, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:17:29.285, startTime: 12-15 12:17:29.285, endTime: 12-15 12:17:29.448, durationMs: 164, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:19:01.591, startTime: 12-15 12:19:01.591, endTime: 12-15 12:19:01.700, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:19:12.474, startTime: 12-15 12:19:12.474, endTime: 12-15 12:19:12.589, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:19:52.509, startTime: 12-15 12:19:52.516, endTime: 12-15 12:19:52.630, durationMs: 121, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:20:03.091, startTime: 12-15 12:20:03.092, endTime: 12-15 12:20:03.192, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:20:13.830, startTime: 12-15 12:20:13.831, endTime: 12-15 12:20:13.935, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:23:54.637, startTime: 12-15 12:23:54.638, endTime: 12-15 12:23:54.741, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:25:03.402, startTime: 12-15 12:25:03.403, endTime: 12-15 12:25:03.503, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:25:14.438, startTime: 12-15 12:25:14.439, endTime: 12-15 12:25:14.556, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:25:25.772, startTime: 12-15 12:25:25.772, endTime: 12-15 12:25:25.873, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 12:27:34.500, startTime: 12-15 12:27:34.501, endTime: 12-15 12:27:34.601, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
