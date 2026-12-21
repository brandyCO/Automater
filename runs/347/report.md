# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **finish fin-open**: nothing changed on screen
- **finish fin-5-option**: nothing changed on screen
- **finish fin-7-option**: slow first reaction 1467 ms
- **finish fin-11-check**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-18-scroll-hadith**: nothing changed on screen
- **finish fin-18-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 1 px, hadith moved ? px, options moved ? px
- **finish fin-18-scroll-options**: nothing changed on screen
- **finish fin-18-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-19-option**: nothing changed on screen
- **finish fin-20-green-button**: slow first reaction 900 ms
- **finish fin-30-option**: nothing changed on screen
- **finish fin-31-green-button**: blank 3 frames, first at +0 ms
- **finish fin-32-option**: nothing changed on screen
- **finish fin-34-option**: recording unreadable
- **finish fin-36-option**: recording unreadable
- **finish fin-37-green-button**: blank 58 frames, first at +0 ms; slow switch 4567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | 133 | 4100 |  /  | ok |
| finish | fin-2-option | tap  | 6x | 0 | None | 700 |  /  | ok |
| finish | fin-3-green-button | tap  | 6x | 0 | 0 | 600 |  /  | ok |
| finish | fin-4-any-green | tap  | 6x | 0 | None | 833 |  /  | ok |
| finish | fin-5-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-6-green-button | tap  | 6x | 0 | None | 600 |  /  | ok |
| finish | fin-7-option | tap  | 6x | 1467 | None | 1467 |  /  | ⚠ slow first reaction 1467 ms |
| finish | fin-8-intro-continue | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-9-intro-continue | tap  | 6x | 0 | 133 | 500 |  /  | ok |
| finish | fin-10-intro-continue | tap  | 6x | 0 | None | 667 |  /  | ok |
| finish | fin-11-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-12-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-13-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-14-sheet-continue | tap  | 6x | 0 | 0 | 567 |  /  | ok |
| finish | fin-15-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-17-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-18-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-18-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 1 px, hadith moved ? px, options moved ? px |
| finish | fin-18-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-18-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-green-button | tap  | 6x | 900 | None | 900 |  /  | ⚠ slow first reaction 900 ms |
| finish | fin-21-intro-continue | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-22-any-green | tap  | 6x | 0 | None | 633 |  /  | ok |
| finish | fin-23-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-24-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-25-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-26-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-28-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-29-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-30-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-31-green-button | tap  | 6x | 0 | 0 | 4967 |  /  | ⚠ blank 3 frames, first at +0 ms |
| finish | fin-32-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-33-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-34-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-35-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-36-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-37-green-button | tap  | 6x | 0 | 4567 | 4567 |  / 2492 | ⚠ blank 58 frames, first at +0 ms; slow switch 4567 ms |
| finish | fin-38-intro-continue | tap  | 6x | 0 | 267 | 767 |  /  | ok |
| finish | fin-39-intro-continue | tap  | 6x | 0 | 0 | 0 | 1738 / 897 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (30 in dumpsys vibrator_manager)

```
createTime: 12-21 07:21:06.197, startTime: 12-21 07:21:06.201, endTime: 12-21 07:21:06.316, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:24:29.552, startTime: 12-21 07:24:29.553, endTime: 12-21 07:24:29.654, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:28:01.628, startTime: 12-21 07:28:01.630, endTime: 12-21 07:28:01.734, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:28:30.376, startTime: 12-21 07:28:30.377, endTime: 12-21 07:28:30.478, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:28:44.914, startTime: 12-21 07:28:44.915, endTime: 12-21 07:28:45.016, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:29:01.090, startTime: 12-21 07:29:01.091, endTime: 12-21 07:29:01.220, durationMs: 129, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:29:16.329, startTime: 12-21 07:29:16.330, endTime: 12-21 07:29:16.431, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:29:29.817, startTime: 12-21 07:29:29.818, endTime: 12-21 07:29:29.925, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:29:57.406, startTime: 12-21 07:29:57.407, endTime: 12-21 07:29:57.508, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:30:13.634, startTime: 12-21 07:30:13.676, endTime: 12-21 07:30:13.780, durationMs: 146, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:30:29.280, startTime: 12-21 07:30:29.281, endTime: 12-21 07:30:29.386, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:30:42.409, startTime: 12-21 07:30:42.410, endTime: 12-21 07:30:42.511, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:30:54.538, startTime: 12-21 07:30:54.539, endTime: 12-21 07:30:54.644, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:31:07.411, startTime: 12-21 07:31:07.412, endTime: 12-21 07:31:07.515, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:38:24.625, startTime: 12-21 07:38:24.627, endTime: 12-21 07:38:24.741, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:38:37.617, startTime: 12-21 07:38:37.617, endTime: 12-21 07:38:37.721, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:38:50.397, startTime: 12-21 07:38:50.398, endTime: 12-21 07:38:50.499, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:39:04.309, startTime: 12-21 07:39:04.309, endTime: 12-21 07:39:04.413, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:40:22.662, startTime: 12-21 07:40:22.662, endTime: 12-21 07:40:22.763, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:40:35.008, startTime: 12-21 07:40:35.009, endTime: 12-21 07:40:35.110, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:40:54.680, startTime: 12-21 07:40:54.681, endTime: 12-21 07:40:54.783, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:45:04.962, startTime: 12-21 07:45:04.963, endTime: 12-21 07:45:05.067, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:48:00.169, startTime: 12-21 07:48:00.173, endTime: 12-21 07:48:00.274, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:48:23.843, startTime: 12-21 07:48:23.843, endTime: 12-21 07:48:23.948, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:48:48.015, startTime: 12-21 07:48:48.015, endTime: 12-21 07:48:48.119, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:48:51.480, startTime: 12-21 07:48:51.481, endTime: 12-21 07:48:51.582, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:48:51.810, startTime: 12-21 07:48:51.827, endTime: 12-21 07:48:51.927, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:48:52.995, startTime: 12-21 07:48:52.996, endTime: 12-21 07:48:53.119, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:48:53.341, startTime: 12-21 07:48:53.341, endTime: 12-21 07:48:53.442, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:49:53.611, startTime: 12-21 07:49:53.612, endTime: 12-21 07:49:53.713, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
