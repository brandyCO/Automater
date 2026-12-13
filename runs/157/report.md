# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (47)

- **finish fin-open**: blank 56 frames, first at +1000 ms
- **finish fin-2-option**: recording unreadable
- **finish fin-5-scroll-hadith**: nothing changed on screen
- **finish fin-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-5-scroll-options**: nothing changed on screen
- **finish fin-23-option**: nothing changed on screen
- **finish fin-35-option**: recording unreadable
- **finish fin-36-check**: recording unreadable
- **finish fin-37-option**: recording unreadable
- **finish fin-38-check**: recording unreadable
- **finish fin-39-option**: recording unreadable
- **finish fin-40-check**: recording unreadable
- **finish fin-41-option**: recording unreadable
- **finish fin-42-check**: recording unreadable
- **finish fin-43-option**: recording unreadable
- **finish fin-44-check**: recording unreadable
- **finish fin-45-option**: recording unreadable
- **finish fin-46-check**: recording unreadable
- **finish fin-47-option**: recording unreadable
- **finish fin-48-check**: recording unreadable
- **finish fin-49-option**: recording unreadable
- **finish fin-50-check**: recording unreadable
- **finish fin-51-option**: recording unreadable
- **finish fin-52-check**: recording unreadable
- **finish fin-53-option**: recording unreadable
- **finish fin-54-check**: recording unreadable
- **finish fin-55-option**: recording unreadable
- **finish fin-56-check**: recording unreadable
- **finish fin-57-option**: recording unreadable
- **finish fin-58-check**: recording unreadable
- **finish fin-59-option**: recording unreadable
- **finish fin-60-check**: recording unreadable
- **finish fin-61-option**: recording unreadable
- **finish fin-62-check**: nothing changed on screen
- **finish fin-63-option**: recording unreadable
- **finish fin-64-check**: nothing changed on screen
- **finish fin-65-option**: nothing changed on screen
- **finish fin-66-check**: recording unreadable
- **finish fin-67-option**: recording unreadable
- **finish fin-68-check**: recording unreadable
- **finish fin-69-option**: recording unreadable
- **finish fin-70-check**: nothing changed on screen
- **finish fin-71-option**: recording unreadable
- **finish fin-72-check**: recording unreadable
- **finish fin-73-option**: recording unreadable
- **finish fin-74-check**: recording unreadable
- **finish fin-75-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 3200 |  / 1187 | ⚠ blank 56 frames, first at +1000 ms |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| finish | fin-4-any-green | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-5-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-5-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-5-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| finish | fin-6-option | tap  | 6x | 0 | None | 833 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | 300 | 467 |  / 1375 | ok |
| finish | fin-8-sheet-continue | tap  | 6x | 0 | 0 | 400 |  /  | ok |
| finish | fin-9-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-12-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-13-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ok: options above the "Well done" sheet moved 0 px |
| finish | fin-14-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-15-option | tap  | 6x | 0 | None | 833 |  /  | ok |
| finish | fin-16-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-17-sheet-continue | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| finish | fin-18-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-19-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-20-sheet-continue | tap  | 6x | 0 | 167 | 233 |  /  | ok |
| finish | fin-21-option | tap  | 6x | 0 | None | 933 |  /  | ok |
| finish | fin-22-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-23-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-24-green-button | tap  | 6x | 0 | 0 | 400 |  /  | ok |
| finish | fin-25-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-26-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-27-sheet-continue | tap  | 6x | 0 | 0 | 67 |  /  | ok |
| finish | fin-28-option | tap  | 6x | 0 | None | 767 |  /  | ok |
| finish | fin-29-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-30-sheet-continue | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| finish | fin-31-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-32-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-33-sheet-continue | tap  | 6x | 0 | 200 | 1500 |  /  | ok |
| finish | fin-35-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-36-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-37-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-38-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-39-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-40-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-41-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-42-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-43-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-44-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-45-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-46-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-47-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-48-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-49-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-50-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-51-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-52-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-53-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-54-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-55-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-56-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-57-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-58-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-59-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-60-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-61-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-62-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-63-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-64-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-65-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-66-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-67-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-68-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-69-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-70-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-71-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-72-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-73-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-74-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-75-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (31 in dumpsys vibrator_manager)

```
createTime: 12-13 02:38:18.790, startTime: 12-13 02:38:18.796, endTime: 12-13 02:38:18.914, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:38:41.545, startTime: 12-13 02:38:41.546, endTime: 12-13 02:38:41.649, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:38:52.396, startTime: 12-13 02:38:52.397, endTime: 12-13 02:38:52.498, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:39:24.641, startTime: 12-13 02:39:24.642, endTime: 12-13 02:39:24.748, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:39:36.297, startTime: 12-13 02:39:36.298, endTime: 12-13 02:39:36.463, durationMs: 166, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:39:37.174, startTime: 12-13 02:39:37.176, endTime: 12-13 02:39:37.278, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:39:37.306, startTime: 12-13 02:39:37.312, endTime: 12-13 02:39:37.413, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:39:49.161, startTime: 12-13 02:39:49.162, endTime: 12-13 02:39:49.264, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:39:59.865, startTime: 12-13 02:39:59.866, endTime: 12-13 02:39:59.971, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:40:36.494, startTime: 12-13 02:40:36.495, endTime: 12-13 02:40:36.596, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:40:47.432, startTime: 12-13 02:40:47.433, endTime: 12-13 02:40:47.534, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:40:58.797, startTime: 12-13 02:40:58.799, endTime: 12-13 02:40:58.901, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:41:10.525, startTime: 12-13 02:41:10.525, endTime: 12-13 02:41:10.667, durationMs: 143, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:41:22.158, startTime: 12-13 02:41:22.158, endTime: 12-13 02:41:22.269, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:41:34.509, startTime: 12-13 02:41:34.510, endTime: 12-13 02:41:34.612, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:41:46.316, startTime: 12-13 02:41:46.317, endTime: 12-13 02:41:46.418, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:41:57.591, startTime: 12-13 02:41:57.592, endTime: 12-13 02:41:57.693, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:42:08.867, startTime: 12-13 02:42:08.867, endTime: 12-13 02:42:08.969, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:42:42.207, startTime: 12-13 02:42:42.211, endTime: 12-13 02:42:42.313, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:42:53.586, startTime: 12-13 02:42:53.587, endTime: 12-13 02:42:53.689, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:43:05.412, startTime: 12-13 02:43:05.413, endTime: 12-13 02:43:05.517, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:44:39.796, startTime: 12-13 02:44:39.799, endTime: 12-13 02:44:39.902, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:44:50.669, startTime: 12-13 02:44:50.670, endTime: 12-13 02:44:50.771, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:45:02.380, startTime: 12-13 02:45:02.381, endTime: 12-13 02:45:02.482, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:45:41.646, startTime: 12-13 02:45:41.647, endTime: 12-13 02:45:41.748, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:45:53.056, startTime: 12-13 02:45:53.057, endTime: 12-13 02:45:53.160, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:46:04.902, startTime: 12-13 02:46:04.903, endTime: 12-13 02:46:05.018, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:46:49.333, startTime: 12-13 02:46:49.334, endTime: 12-13 02:46:49.434, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:47:00.482, startTime: 12-13 02:47:00.483, endTime: 12-13 02:47:00.583, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:47:11.536, startTime: 12-13 02:47:11.537, endTime: 12-13 02:47:11.638, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:47:56.692, startTime: 12-13 02:47:56.693, endTime: 12-13 02:47:56.794, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
