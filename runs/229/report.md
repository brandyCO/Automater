# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (18)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-option**: nothing changed on screen
- **finish fin-3-green-button**: slow first reaction 900 ms; slow switch 900 ms
- **finish fin-5-green-button**: slow first reaction 1167 ms; slow switch 1167 ms
- **finish fin-6-option**: recording unreadable
- **finish fin-8-option**: slow first reaction 1233 ms
- **finish fin-12-check**: recording unreadable
- **finish fin-13-option**: slow first reaction 1300 ms
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-19-scroll-hadith**: nothing changed on screen
- **finish fin-19-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved 0 px
- **finish fin-19-scroll-options**: nothing changed on screen
- **finish fin-20-option**: nothing changed on screen
- **finish fin-31-option**: nothing changed on screen
- **finish fin-32-green-button**: blank 2 frames, first at +0 ms; dark flash at +0 ms
- **finish fin-33-option**: nothing changed on screen
- **finish fin-35-option**: nothing changed on screen
- **finish fin-37-option**: recording unreadable

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | 100 | 100 |  /  | ok |
| finish | fin-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-3-green-button | tap  | 6x | 900 | 900 | 1433 |  /  | ⚠ slow first reaction 900 ms; slow switch 900 ms |
| finish | fin-4-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-5-green-button | tap  | 6x | 1167 | 1167 | 1533 |  /  | ⚠ slow first reaction 1167 ms; slow switch 1167 ms |
| finish | fin-6-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 567 |  /  | ok |
| finish | fin-8-option | tap  | 6x | 1233 | None | 1233 |  /  | ⚠ slow first reaction 1233 ms |
| finish | fin-9-intro-continue | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-10-intro-continue | tap  | 6x | 0 | 400 | 400 |  /  | ok |
| finish | fin-11-intro-continue | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-12-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-13-option | tap  | 6x | 1300 | None | 1300 |  /  | ⚠ slow first reaction 1300 ms |
| finish | fin-14-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-15-sheet-continue | tap  | 6x | 0 | 0 | 500 |  /  | ok |
| finish | fin-16-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-19-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-19-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved 0 px |
| finish | fin-19-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-19-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| finish | fin-20-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-21-green-button | tap  | 6x | 100 | None | 567 |  /  | ok |
| finish | fin-22-intro-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-23-any-green | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-24-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-25-option | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| finish | fin-26-green-button | tap  | 6x | 0 | None | 433 |  /  | ok |
| finish | fin-27-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-29-option | tap  | 6x | 0 | None | 1300 |  /  | ok |
| finish | fin-30-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-31-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-32-green-button | tap  | 6x | 0 | 0 | 600 |  /  | ⚠ blank 2 frames, first at +0 ms; dark flash at +0 ms |
| finish | fin-33-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-34-green-button | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| finish | fin-35-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-36-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-37-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-38-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-39-intro-continue | tap  | 6x | 0 | 0 | 2167 | 3260 / 831 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (27 in dumpsys vibrator_manager)

```
createTime: 12-14 12:53:47.177, startTime: 12-14 12:53:47.180, endTime: 12-14 12:53:47.393, durationMs: 216, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 12:56:03.073, startTime: 12-14 12:56:03.078, endTime: 12-14 12:56:03.184, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 12:58:34.041, startTime: 12-14 12:58:34.042, endTime: 12-14 12:58:34.151, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:01:00.365, startTime: 12-14 13:01:00.366, endTime: 12-14 13:01:00.469, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:01:26.297, startTime: 12-14 13:01:26.298, endTime: 12-14 13:01:26.399, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:01:40.277, startTime: 12-14 13:01:40.278, endTime: 12-14 13:01:40.387, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:01:54.309, startTime: 12-14 13:01:54.310, endTime: 12-14 13:01:54.411, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:02:08.343, startTime: 12-14 13:02:08.344, endTime: 12-14 13:02:08.446, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:02:20.514, startTime: 12-14 13:02:20.515, endTime: 12-14 13:02:20.616, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:02:46.570, startTime: 12-14 13:02:46.570, endTime: 12-14 13:02:46.674, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:03:01.215, startTime: 12-14 13:03:01.216, endTime: 12-14 13:03:01.345, durationMs: 130, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:03:16.111, startTime: 12-14 13:03:16.112, endTime: 12-14 13:03:16.213, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:03:28.856, startTime: 12-14 13:03:28.857, endTime: 12-14 13:03:28.959, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:03:40.813, startTime: 12-14 13:03:40.814, endTime: 12-14 13:03:40.915, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:03:53.717, startTime: 12-14 13:03:53.720, endTime: 12-14 13:03:53.823, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:09:41.038, startTime: 12-14 13:09:41.039, endTime: 12-14 13:09:41.141, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:09:53.073, startTime: 12-14 13:09:53.074, endTime: 12-14 13:09:53.178, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:10:05.154, startTime: 12-14 13:10:05.154, endTime: 12-14 13:10:05.257, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:10:17.255, startTime: 12-14 13:10:17.255, endTime: 12-14 13:10:17.357, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:11:15.091, startTime: 12-14 13:11:15.092, endTime: 12-14 13:11:15.192, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:11:27.351, startTime: 12-14 13:11:27.351, endTime: 12-14 13:11:27.456, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:11:45.794, startTime: 12-14 13:11:45.795, endTime: 12-14 13:11:45.907, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:15:03.459, startTime: 12-14 13:15:03.460, endTime: 12-14 13:15:03.561, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:17:13.957, startTime: 12-14 13:17:13.989, endTime: 12-14 13:17:14.091, durationMs: 134, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:17:36.580, startTime: 12-14 13:17:36.581, endTime: 12-14 13:17:36.681, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:17:57.867, startTime: 12-14 13:17:57.867, endTime: 12-14 13:17:57.970, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:18:10.085, startTime: 12-14 13:18:10.086, endTime: 12-14 13:18:10.187, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
