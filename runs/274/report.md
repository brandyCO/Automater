# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-option**: recording unreadable
- **finish fin-4-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-18-option**: nothing changed on screen
- **finish fin-22-option**: recording unreadable
- **finish fin-23-option**: recording unreadable
- **finish fin-24-option**: recording unreadable
- **finish fin-28-check**: recording unreadable
- **finish fin-34-scroll-hadith**: nothing changed on screen
- **finish fin-34-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 1 px, hadith moved 0 px, options moved 0 px
- **finish fin-34-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved -21 px
- **finish fin-45-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/understand/u1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-4-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-8-sheet-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-9-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-10-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-11-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-12-any-green | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-14-check | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-15-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-17-green-button | tap  | 6x | 0 | None | 467 |  /  | ok |
| finish | fin-18-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-19-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-20-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-21-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-22-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-23-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-24-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-28-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-30-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-31-sheet-continue | tap  | 6x | 0 | 100 | 100 |  /  | ok |
| finish | fin-32-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-33-green-button | tap  | 6x | 0 | 333 | 667 |  /  | ok |
| finish | fin-34-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-34-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 1 px, hadith moved 0 px, options moved 0 px |
| finish | fin-34-scroll-options | swipe  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-34-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved -21 px |
| finish | fin-35-sheet-continue | tap  | 6x | 0 | 200 | 0 |  /  | ok |
| finish | fin-36-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-37-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-38-sheet-continue | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| finish | fin-39-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-40-option | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| finish | fin-41-green-button | tap  | 6x | 0 | 300 | 433 |  /  | ok |
| finish | fin-42-any-green | tap  | 6x | 0 | None | 667 |  /  | ok |
| finish | fin-43-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-44-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-45-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-46-green-button | tap  | 6x | 0 | 100 | 333 |  /  | ok |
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
createTime: 12-14 23:20:11.359, startTime: 12-14 23:20:11.362, endTime: 12-14 23:20:11.488, durationMs: 128, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:20:37.538, startTime: 12-14 23:20:37.539, endTime: 12-14 23:20:37.641, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:21:01.365, startTime: 12-14 23:21:01.365, endTime: 12-14 23:21:01.467, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:21:12.949, startTime: 12-14 23:21:12.949, endTime: 12-14 23:21:13.050, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:21:25.697, startTime: 12-14 23:21:25.700, endTime: 12-14 23:21:25.812, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:21:37.368, startTime: 12-14 23:21:37.370, endTime: 12-14 23:21:37.473, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:21:49.205, startTime: 12-14 23:21:49.206, endTime: 12-14 23:21:49.307, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:22:01.316, startTime: 12-14 23:22:01.317, endTime: 12-14 23:22:01.418, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:22:13.465, startTime: 12-14 23:22:13.465, endTime: 12-14 23:22:13.566, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:22:26.198, startTime: 12-14 23:22:26.199, endTime: 12-14 23:22:26.302, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:22:37.423, startTime: 12-14 23:22:37.423, endTime: 12-14 23:22:37.524, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:22:49.362, startTime: 12-14 23:22:49.362, endTime: 12-14 23:22:49.467, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:23:44.751, startTime: 12-14 23:23:44.751, endTime: 12-14 23:23:44.853, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:23:56.590, startTime: 12-14 23:23:56.591, endTime: 12-14 23:23:56.694, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:24:09.090, startTime: 12-14 23:24:09.091, endTime: 12-14 23:24:09.194, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:25:54.847, startTime: 12-14 23:25:54.848, endTime: 12-14 23:25:54.950, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:26:06.321, startTime: 12-14 23:26:06.321, endTime: 12-14 23:26:06.422, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:26:18.348, startTime: 12-14 23:26:18.362, endTime: 12-14 23:26:18.526, durationMs: 177, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:27:25.523, startTime: 12-14 23:27:25.524, endTime: 12-14 23:27:25.630, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:27:37.611, startTime: 12-14 23:27:37.612, endTime: 12-14 23:27:37.797, durationMs: 186, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:28:29.885, startTime: 12-14 23:28:29.886, endTime: 12-14 23:28:30.029, durationMs: 144, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:28:41.433, startTime: 12-14 23:28:41.433, endTime: 12-14 23:28:41.534, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:28:53.485, startTime: 12-14 23:28:53.486, endTime: 12-14 23:28:53.586, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:34:38.966, startTime: 12-14 23:34:38.972, endTime: 12-14 23:34:39.073, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:34:50.339, startTime: 12-14 23:34:50.339, endTime: 12-14 23:34:50.440, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:35:02.387, startTime: 12-14 23:35:02.388, endTime: 12-14 23:35:02.492, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:35:56.895, startTime: 12-14 23:35:56.895, endTime: 12-14 23:35:56.996, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:36:08.956, startTime: 12-14 23:36:08.957, endTime: 12-14 23:36:09.058, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:37:02.334, startTime: 12-14 23:37:02.334, endTime: 12-14 23:37:02.436, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:37:14.160, startTime: 12-14 23:37:14.160, endTime: 12-14 23:37:14.261, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:37:26.254, startTime: 12-14 23:37:26.254, endTime: 12-14 23:37:26.357, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 23:39:36.886, startTime: 12-14 23:39:36.887, endTime: 12-14 23:39:36.987, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
