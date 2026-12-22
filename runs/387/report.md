# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **finish fin-open**: recording unreadable
- **finish fin-2-option**: nothing changed on screen
- **finish fin-5-green-button**: slow first reaction 733 ms
- **finish fin-6-option**: recording unreadable
- **finish fin-8-scroll-hadith**: nothing changed on screen
- **finish fin-8-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-8-scroll-options**: recording unreadable
- **finish fin-8-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-9-option**: slow first reaction 700 ms
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-19-option**: nothing changed on screen
- **finish fin-20-sheet-continue**: slow first reaction 233 ms; slow switch 667 ms
- **finish fin-30-option**: nothing changed on screen
- **finish fin-31-green-button**: blank 3 frames, first at +0 ms
- **finish fin-34-option**: recording unreadable
- **finish fin-36-option**: recording unreadable

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/h1/0 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-1-intro-continue | tap  | 6x | 0 | 200 | 2633 |  /  | ok |
| finish | fin-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-3-green-button | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| finish | fin-4-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-5-green-button | tap  | 6x | 733 | None | 1067 |  /  | ⚠ slow first reaction 733 ms |
| finish | fin-6-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-8-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-8-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-8-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-8-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-9-option | tap  | 6x | 700 | None | 700 |  /  | ⚠ slow first reaction 700 ms |
| finish | fin-10-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-11-sheet-continue | tap  | 6x | 0 | 267 | 267 |  /  | ok |
| finish | fin-12-intro-continue | tap  | 6x | 0 | None | 433 |  /  | ok |
| finish | fin-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-14-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-15-sheet-continue | tap  | 6x | 0 | 0 | 400 |  /  | ok |
| finish | fin-16-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-sheet-continue | tap  | 6x | 233 | 667 | 433 |  /  | ⚠ slow first reaction 233 ms; slow switch 667 ms |
| finish | fin-21-intro-continue | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-22-any-green | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-23-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-24-option | tap  | 6x | 0 | 0 | 133 |  /  | ok |
| finish | fin-25-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-26-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-28-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-29-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-30-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-31-green-button | tap  | 6x | 0 | 0 | 400 |  /  | ⚠ blank 3 frames, first at +0 ms |
| finish | fin-32-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-33-green-button | tap  | 6x | 0 | 0 | 200 |  /  | ok |
| finish | fin-34-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-35-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-36-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-37-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-38-intro-continue | tap  | 6x | 0 | 0 | 1633 | 2076 / 772 | ok |
| finish | fin-no-boost-pill | check | | | | | | ok: Lesson complete: 11:52 % Lesson complete! Hadith 1 +10 Light 11:52 % VA0 Lesson complete! Hadith 1 +10 Light |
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

## Vibrations asked for by the app (27 in dumpsys vibrator_manager)

```
createTime: 12-22 11:38:58.287, startTime: 12-22 11:38:58.291, endTime: 12-22 11:38:58.451, durationMs: 165, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:40:42.589, startTime: 12-22 11:40:42.589, endTime: 12-22 11:40:42.693, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:41:53.146, startTime: 12-22 11:41:53.147, endTime: 12-22 11:41:53.374, durationMs: 227, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:43:07.794, startTime: 12-22 11:43:07.794, endTime: 12-22 11:43:07.983, durationMs: 189, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:43:29.329, startTime: 12-22 11:43:29.329, endTime: 12-22 11:43:29.435, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:44:03.081, startTime: 12-22 11:44:03.082, endTime: 12-22 11:44:03.185, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:44:14.766, startTime: 12-22 11:44:14.766, endTime: 12-22 11:44:14.869, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:44:26.778, startTime: 12-22 11:44:26.778, endTime: 12-22 11:44:26.880, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:44:37.969, startTime: 12-22 11:44:37.970, endTime: 12-22 11:44:38.070, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:44:49.493, startTime: 12-22 11:44:49.493, endTime: 12-22 11:44:49.594, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:45:01.924, startTime: 12-22 11:45:01.924, endTime: 12-22 11:45:02.028, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:45:13.589, startTime: 12-22 11:45:13.589, endTime: 12-22 11:45:13.692, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:45:24.855, startTime: 12-22 11:45:24.855, endTime: 12-22 11:45:24.959, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:45:35.401, startTime: 12-22 11:45:35.402, endTime: 12-22 11:45:35.505, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:45:46.345, startTime: 12-22 11:45:46.346, endTime: 12-22 11:45:46.457, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:47:07.837, startTime: 12-22 11:47:07.838, endTime: 12-22 11:47:07.939, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:47:18.764, startTime: 12-22 11:47:18.764, endTime: 12-22 11:47:18.865, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:47:29.848, startTime: 12-22 11:47:29.849, endTime: 12-22 11:47:29.950, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:47:41.042, startTime: 12-22 11:47:41.043, endTime: 12-22 11:47:41.147, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:48:37.224, startTime: 12-22 11:48:37.225, endTime: 12-22 11:48:37.328, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:48:48.071, startTime: 12-22 11:48:48.072, endTime: 12-22 11:48:48.174, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:49:03.573, startTime: 12-22 11:49:03.574, endTime: 12-22 11:49:03.676, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:51:15.651, startTime: 12-22 11:51:15.654, endTime: 12-22 11:51:15.757, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:52:41.711, startTime: 12-22 11:52:41.715, endTime: 12-22 11:52:41.822, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:53:02.153, startTime: 12-22 11:53:02.153, endTime: 12-22 11:53:02.254, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:53:22.688, startTime: 12-22 11:53:22.689, endTime: 12-22 11:53:22.790, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 11:53:33.717, startTime: 12-22 11:53:33.717, endTime: 12-22 11:53:33.821, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
