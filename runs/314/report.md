# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-option**: recording unreadable
- **finish fin-4-option**: recording unreadable
- **finish fin-8-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-14-picture**: slow first reaction 567 ms
- **finish fin-19-option**: nothing changed on screen
- **finish fin-31-scroll-hadith**: nothing changed on screen
- **finish fin-31-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved 0 px, options moved 0 px
- **finish fin-31-options-scroll-alone**: FAIL, swipe in the options: question/bar moved 0 px, hadith moved -21 px
- **finish fin-32-option**: nothing changed on screen
- **finish fin-43-sheet-continue**: slow first reaction 333 ms
- **finish fin-44-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/understand/u1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 600 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-4-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-8-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-9-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-12-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-13-any-green | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-14-picture | tap  | 6x | 567 | None | 567 |  /  | ⚠ slow first reaction 567 ms |
| finish | fin-15-check | tap  | 6x | 0 | None | 367 |  /  | ok |
| finish | fin-16-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-22-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-23-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-26-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-27-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-28-sheet-continue | tap  | 6x | 0 | 100 | 0 |  /  | ok |
| finish | fin-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-30-green-button | tap  | 6x | 0 | 167 | 400 |  /  | ok |
| finish | fin-31-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-31-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved 0 px, options moved 0 px |
| finish | fin-31-scroll-options | swipe  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-31-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved 0 px, hadith moved -21 px |
| finish | fin-32-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-33-green-button | tap  | 6x | 0 | 0 | 533 |  /  | ok |
| finish | fin-35-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-36-sheet-continue | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| finish | fin-37-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-38-option | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| finish | fin-39-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-40-any-green | tap  | 6x | 0 | None | 467 |  /  | ok |
| finish | fin-41-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-42-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-43-sheet-continue | tap  | 6x | 333 | 500 | 600 |  /  | ⚠ slow first reaction 333 ms |
| finish | fin-44-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-45-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-46-any-green | tap  | 6x | 0 | None | 0 |  / 1034 | ok |
| finish | fin-47-intro-continue | tap  | 6x | 0 | 0 | 0 | 1435 / 1061 | ok |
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

## Vibrations asked for by the app (35 in dumpsys vibrator_manager)

```
createTime: 12-15 19:01:10.435, startTime: 12-15 19:01:10.440, endTime: 12-15 19:01:10.552, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:01:32.185, startTime: 12-15 19:01:32.186, endTime: 12-15 19:01:32.293, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:01:52.924, startTime: 12-15 19:01:52.925, endTime: 12-15 19:01:53.026, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:02:03.031, startTime: 12-15 19:02:03.031, endTime: 12-15 19:02:03.139, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:02:13.355, startTime: 12-15 19:02:13.356, endTime: 12-15 19:02:13.458, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:02:33.056, startTime: 12-15 19:02:33.057, endTime: 12-15 19:02:33.158, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:02:43.431, startTime: 12-15 19:02:43.431, endTime: 12-15 19:02:43.536, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:02:54.023, startTime: 12-15 19:02:54.023, endTime: 12-15 19:02:54.126, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:03:04.454, startTime: 12-15 19:03:04.454, endTime: 12-15 19:03:04.555, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:03:14.789, startTime: 12-15 19:03:14.790, endTime: 12-15 19:03:14.891, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:03:24.566, startTime: 12-15 19:03:24.566, endTime: 12-15 19:03:24.667, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:03:34.398, startTime: 12-15 19:03:34.398, endTime: 12-15 19:03:34.503, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:04:14.269, startTime: 12-15 19:04:14.274, endTime: 12-15 19:04:14.375, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:04:24.528, startTime: 12-15 19:04:24.529, endTime: 12-15 19:04:24.632, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:04:35.083, startTime: 12-15 19:04:35.083, endTime: 12-15 19:04:35.187, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:05:33.408, startTime: 12-15 19:05:33.411, endTime: 12-15 19:05:33.513, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:05:43.714, startTime: 12-15 19:05:43.715, endTime: 12-15 19:05:43.816, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:05:54.019, startTime: 12-15 19:05:54.030, endTime: 12-15 19:05:54.141, durationMs: 121, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:06:22.832, startTime: 12-15 19:06:22.834, endTime: 12-15 19:06:23.012, durationMs: 180, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:06:40.865, startTime: 12-15 19:06:40.865, endTime: 12-15 19:06:40.980, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:06:51.327, startTime: 12-15 19:06:51.328, endTime: 12-15 19:06:51.430, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:07:22.983, startTime: 12-15 19:07:22.984, endTime: 12-15 19:07:23.086, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:07:33.755, startTime: 12-15 19:07:33.755, endTime: 12-15 19:07:33.856, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:07:44.442, startTime: 12-15 19:07:44.443, endTime: 12-15 19:07:44.548, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:11:47.902, startTime: 12-15 19:11:47.903, endTime: 12-15 19:11:48.004, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:12:02.050, startTime: 12-15 19:12:02.055, endTime: 12-15 19:12:02.155, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:12:43.768, startTime: 12-15 19:12:43.770, endTime: 12-15 19:12:43.872, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:12:54.524, startTime: 12-15 19:12:54.525, endTime: 12-15 19:12:54.625, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:13:39.471, startTime: 12-15 19:13:39.472, endTime: 12-15 19:13:39.573, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:13:49.681, startTime: 12-15 19:13:49.681, endTime: 12-15 19:13:49.783, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:13:59.940, startTime: 12-15 19:13:59.940, endTime: 12-15 19:14:00.044, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:14:45.322, startTime: 12-15 19:14:45.323, endTime: 12-15 19:14:45.425, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:15:04.965, startTime: 12-15 19:15:04.965, endTime: 12-15 19:15:05.066, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:15:15.191, startTime: 12-15 19:15:15.191, endTime: 12-15 19:15:15.293, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 19:15:26.654, startTime: 12-15 19:15:26.654, endTime: 12-15 19:15:26.758, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
