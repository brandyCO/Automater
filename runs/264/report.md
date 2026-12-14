# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-option**: nothing changed on screen
- **finish fin-4-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-11-option**: recording unreadable
- **finish fin-19-option**: nothing changed on screen
- **finish fin-31-option**: nothing changed on screen
- **finish fin-35-option**: nothing changed on screen
- **finish fin-43-option**: nothing changed on screen
- **finish fin-45-option**: recording unreadable
- **finish fin-46-green-button**: blank 4 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/understand/u1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-4-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-8-sheet-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-9-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-10-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-11-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-12-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-13-any-green | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-15-check | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-16-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-22-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-23-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-26-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-27-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-28-sheet-continue | tap  | 6x | 0 | 167 | 0 |  /  | ok |
| finish | fin-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-30-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-31-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-32-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-33-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-34-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-35-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-36-green-button | tap  | 6x | 0 | 0 | 667 |  /  | ok |
| finish | fin-37-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-38-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-39-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-40-any-green | tap  | 6x | 0 | None | 467 |  /  | ok |
| finish | fin-41-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-42-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-43-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-44-green-button | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-45-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-46-green-button | tap  | 6x | 0 | None | 0 |  /  | ⚠ blank 4 frames, first at +0 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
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

## Vibrations asked for by the app (34 in dumpsys vibrator_manager)

```
createTime: 12-14 21:46:41.472, startTime: 12-14 21:46:41.474, endTime: 12-14 21:46:41.619, durationMs: 147, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:47:07.222, startTime: 12-14 21:47:07.223, endTime: 12-14 21:47:07.324, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:47:31.199, startTime: 12-14 21:47:31.200, endTime: 12-14 21:47:31.301, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:47:42.638, startTime: 12-14 21:47:42.638, endTime: 12-14 21:47:42.739, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:47:54.646, startTime: 12-14 21:47:54.652, endTime: 12-14 21:47:54.756, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:48:06.354, startTime: 12-14 21:48:06.355, endTime: 12-14 21:48:06.463, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:48:18.270, startTime: 12-14 21:48:18.271, endTime: 12-14 21:48:18.376, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:48:30.708, startTime: 12-14 21:48:30.709, endTime: 12-14 21:48:30.810, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:48:52.700, startTime: 12-14 21:48:52.701, endTime: 12-14 21:48:52.803, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:49:04.631, startTime: 12-14 21:49:04.631, endTime: 12-14 21:49:04.734, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:49:15.944, startTime: 12-14 21:49:15.945, endTime: 12-14 21:49:16.047, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:49:27.537, startTime: 12-14 21:49:27.540, endTime: 12-14 21:49:27.732, durationMs: 196, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:50:29.352, startTime: 12-14 21:50:29.356, endTime: 12-14 21:50:29.457, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:50:40.983, startTime: 12-14 21:50:40.984, endTime: 12-14 21:50:41.085, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:50:52.873, startTime: 12-14 21:50:52.875, endTime: 12-14 21:50:52.976, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:52:23.386, startTime: 12-14 21:52:23.390, endTime: 12-14 21:52:23.495, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:52:35.193, startTime: 12-14 21:52:35.194, endTime: 12-14 21:52:35.297, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:52:47.305, startTime: 12-14 21:52:47.306, endTime: 12-14 21:52:47.407, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:53:38.591, startTime: 12-14 21:53:38.592, endTime: 12-14 21:53:38.693, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:53:58.523, startTime: 12-14 21:53:58.524, endTime: 12-14 21:53:58.625, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:54:10.237, startTime: 12-14 21:54:10.238, endTime: 12-14 21:54:10.346, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:55:03.371, startTime: 12-14 21:55:03.453, endTime: 12-14 21:55:03.591, durationMs: 219, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:55:14.836, startTime: 12-14 21:55:14.836, endTime: 12-14 21:55:14.940, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:55:26.397, startTime: 12-14 21:55:26.398, endTime: 12-14 21:55:26.503, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:57:45.248, startTime: 12-14 21:57:45.248, endTime: 12-14 21:57:45.417, durationMs: 170, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:57:56.937, startTime: 12-14 21:57:56.938, endTime: 12-14 21:57:57.050, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:58:09.739, startTime: 12-14 21:58:09.742, endTime: 12-14 21:58:09.846, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:59:58.361, startTime: 12-14 21:59:58.364, endTime: 12-14 21:59:58.466, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 22:00:10.332, startTime: 12-14 22:00:10.333, endTime: 12-14 22:00:10.434, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 22:01:27.255, startTime: 12-14 22:01:27.255, endTime: 12-14 22:01:27.359, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 22:01:38.859, startTime: 12-14 22:01:38.859, endTime: 12-14 22:01:38.961, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 22:01:50.632, startTime: 12-14 22:01:50.633, endTime: 12-14 22:01:50.733, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 22:03:55.648, startTime: 12-14 22:03:55.649, endTime: 12-14 22:03:55.753, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 22:04:17.692, startTime: 12-14 22:04:17.692, endTime: 12-14 22:04:17.801, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
