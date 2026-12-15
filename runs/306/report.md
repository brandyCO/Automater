# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-option**: recording unreadable
- **finish fin-4-option**: recording unreadable
- **finish fin-8-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-14-picture**: slow first reaction 1367 ms
- **finish fin-19-option**: nothing changed on screen
- **finish fin-31-scroll-hadith**: nothing changed on screen
- **finish fin-31-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved 0 px, options moved 0 px
- **finish fin-31-options-scroll-alone**: FAIL, swipe in the options: question/bar moved 0 px, hadith moved -21 px
- **finish fin-32-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/understand/u1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 633 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-4-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-8-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-9-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-12-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-13-any-green | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-14-picture | tap  | 6x | 1367 | None | 1367 |  /  | ⚠ slow first reaction 1367 ms |
| finish | fin-15-check | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-16-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-22-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-23-sheet-continue | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| finish | fin-26-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-27-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-28-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-30-green-button | tap  | 6x | 0 | 267 | 367 |  /  | ok |
| finish | fin-31-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-31-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved 0 px, options moved 0 px |
| finish | fin-31-scroll-options | swipe  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-31-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved 0 px, hadith moved -21 px |
| finish | fin-32-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-33-green-button | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| finish | fin-34-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-35-green-button | tap  | 6x | 0 | 367 | 367 |  /  | ok |
| finish | fin-36-sheet-continue | tap  | 6x | 0 | 0 | 567 |  /  | ok |
| finish | fin-37-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-38-option | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| finish | fin-39-green-button | tap  | 6x | 0 | 333 | 333 |  /  | ok |
| finish | fin-40-any-green | tap  | 6x | 0 | None | 433 |  /  | ok |
| finish | fin-41-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-42-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-43-sheet-continue | tap  | 6x | 0 | 133 | 500 |  /  | ok |
| finish | fin-44-any-green | tap  | 6x | 0 | 0 | 667 |  /  | ok |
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

## Vibrations asked for by the app (32 in dumpsys vibrator_manager)

```
createTime: 12-15 14:21:09.076, startTime: 12-15 14:21:09.087, endTime: 12-15 14:21:09.260, durationMs: 184, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:21:37.003, startTime: 12-15 14:21:37.003, endTime: 12-15 14:21:37.105, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:22:00.301, startTime: 12-15 14:22:00.302, endTime: 12-15 14:22:00.405, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:22:11.806, startTime: 12-15 14:22:11.806, endTime: 12-15 14:22:11.908, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:22:24.744, startTime: 12-15 14:22:24.745, endTime: 12-15 14:22:24.885, durationMs: 142, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:22:47.333, startTime: 12-15 14:22:47.334, endTime: 12-15 14:22:47.436, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:22:59.616, startTime: 12-15 14:22:59.616, endTime: 12-15 14:22:59.720, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:23:12.173, startTime: 12-15 14:23:12.176, endTime: 12-15 14:23:12.278, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:23:24.638, startTime: 12-15 14:23:24.639, endTime: 12-15 14:23:24.740, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:23:36.775, startTime: 12-15 14:23:36.776, endTime: 12-15 14:23:36.877, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:23:48.383, startTime: 12-15 14:23:48.384, endTime: 12-15 14:23:48.485, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:24:00.459, startTime: 12-15 14:24:00.461, endTime: 12-15 14:24:00.563, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:25:05.897, startTime: 12-15 14:25:05.898, endTime: 12-15 14:25:05.999, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:25:17.989, startTime: 12-15 14:25:17.990, endTime: 12-15 14:25:18.094, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:25:30.484, startTime: 12-15 14:25:30.486, endTime: 12-15 14:25:30.587, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:27:36.382, startTime: 12-15 14:27:36.383, endTime: 12-15 14:27:36.485, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:27:48.224, startTime: 12-15 14:27:48.225, endTime: 12-15 14:27:48.326, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:28:00.214, startTime: 12-15 14:28:00.220, endTime: 12-15 14:28:00.321, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:29:16.002, startTime: 12-15 14:29:16.003, endTime: 12-15 14:29:16.122, durationMs: 120, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:29:36.748, startTime: 12-15 14:29:36.749, endTime: 12-15 14:29:36.851, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:29:48.776, startTime: 12-15 14:29:48.796, endTime: 12-15 14:29:48.897, durationMs: 122, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:30:37.096, startTime: 12-15 14:30:37.104, endTime: 12-15 14:30:37.213, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:30:48.851, startTime: 12-15 14:30:48.852, endTime: 12-15 14:30:48.953, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:31:00.970, startTime: 12-15 14:31:00.970, endTime: 12-15 14:31:01.076, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:38:05.646, startTime: 12-15 14:38:05.647, endTime: 12-15 14:38:05.753, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:38:41.681, startTime: 12-15 14:38:41.682, endTime: 12-15 14:38:41.785, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:38:54.180, startTime: 12-15 14:38:54.180, endTime: 12-15 14:38:54.281, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:40:05.211, startTime: 12-15 14:40:05.211, endTime: 12-15 14:40:05.314, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:40:17.317, startTime: 12-15 14:40:17.318, endTime: 12-15 14:40:17.420, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:40:29.058, startTime: 12-15 14:40:29.059, endTime: 12-15 14:40:29.160, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:41:39.100, startTime: 12-15 14:41:39.101, endTime: 12-15 14:41:39.203, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 14:41:51.072, startTime: 12-15 14:41:51.075, endTime: 12-15 14:41:51.178, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
