# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **coldlesson cl-1-learn**: blank 145 frames, first at +8167 ms; slow first reaction 4200 ms; slow switch 13000 ms
- **coldlesson cl-1-lesson-opens**: FAIL, fresh start -> Learn -> START at once -> #/learn (strip sheets/cl-1-open.jpg)
- **coldlesson cl-2-learn**: blank 66 frames, first at +5500 ms; slow first reaction 5500 ms; slow switch 7700 ms
- **coldlesson cl-2-open**: slow first reaction 3133 ms; slow switch 3133 ms
- **finish fin-open**: blank 11 frames, first at +0 ms
- **finish fin-2-option**: recording unreadable
- **finish fin-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-5-scroll-options**: nothing changed on screen
- **finish fin-5-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-17-option**: nothing changed on screen
- **finish fin-21-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coldlesson | cl-1-learn | tap  | 6x | 4200 | 13000 | 4567 | 7029 / 6448 | ⚠ blank 145 frames, first at +8167 ms; slow first reaction 4200 ms; slow switch 13000 ms |
| coldlesson | cl-1-open | tap  | 6x | 0 | 0 | 3800 |  / 3749 | ok |
| coldlesson | cl-1-lesson-opens | check | | | | | | ⚠ FAIL: fresh start -> Learn -> START at once -> #/learn (strip sheets/cl-1-open.jpg) |
| coldlesson | cl-2-learn | tap  | 6x | 5500 | 7700 | 5500 | 2850 / 2320 | ⚠ blank 66 frames, first at +5500 ms; slow first reaction 5500 ms; slow switch 7700 ms |
| coldlesson | cl-2-open | tap  | 6x | 3133 | 3133 | 3233 |  / 1759 | ⚠ slow first reaction 3133 ms; slow switch 3133 ms |
| coldlesson | cl-2-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/a1/0 (strip sheets/cl-2-open.jpg) |
| finish | fin-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 700 |  / 888 | ⚠ blank 11 frames, first at +0 ms |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| finish | fin-4-any-green | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-5-scroll-hadith | swipe  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-5-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-5-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-6-option | tap  | 6x | 0 | None | 1233 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 433 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-8-sheet-continue | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-9-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 467 |  /  | ok |
| finish | fin-12-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-13-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-14-sheet-continue | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| finish | fin-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-16-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-17-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-19-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-20-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-21-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-22-green-button | tap  | 6x | 0 | 267 | 0 |  /  | ok |
| finish | fin-23-option | tap  | 6x | 0 | None | 1267 |  /  | ok |
| finish | fin-24-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-25-sheet-continue | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| finish | fin-26-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-27-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (24 in dumpsys vibrator_manager)

```
createTime: 12-13 01:52:43.955, startTime: 12-13 01:52:43.960, endTime: 12-13 01:52:44.109, durationMs: 154, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:54:16.089, startTime: 12-13 01:54:16.092, endTime: 12-13 01:54:16.194, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:54:53.983, startTime: 12-13 01:54:53.984, endTime: 12-13 01:54:54.085, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:55:19.707, startTime: 12-13 01:55:19.708, endTime: 12-13 01:55:19.809, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:55:32.243, startTime: 12-13 01:55:32.243, endTime: 12-13 01:55:32.348, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:56:13.021, startTime: 12-13 01:56:13.022, endTime: 12-13 01:56:13.125, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:56:27.675, startTime: 12-13 01:56:27.676, endTime: 12-13 01:56:27.777, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:56:42.078, startTime: 12-13 01:56:42.078, endTime: 12-13 01:56:42.186, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:56:54.204, startTime: 12-13 01:56:54.205, endTime: 12-13 01:56:54.306, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:57:58.870, startTime: 12-13 01:57:58.871, endTime: 12-13 01:57:58.972, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:58:12.653, startTime: 12-13 01:58:12.654, endTime: 12-13 01:58:12.755, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:58:27.507, startTime: 12-13 01:58:27.510, endTime: 12-13 01:58:27.684, durationMs: 177, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:58:41.175, startTime: 12-13 01:58:41.176, endTime: 12-13 01:58:41.277, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:58:53.570, startTime: 12-13 01:58:53.571, endTime: 12-13 01:58:53.680, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:59:06.894, startTime: 12-13 01:59:06.895, endTime: 12-13 01:59:07.015, durationMs: 120, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:02:54.126, startTime: 12-13 02:02:54.126, endTime: 12-13 02:02:54.242, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:03:06.075, startTime: 12-13 02:03:06.076, endTime: 12-13 02:03:06.176, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:03:18.568, startTime: 12-13 02:03:18.568, endTime: 12-13 02:03:18.669, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:06:15.444, startTime: 12-13 02:06:15.530, endTime: 12-13 02:06:15.632, durationMs: 188, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:06:28.424, startTime: 12-13 02:06:28.424, endTime: 12-13 02:06:28.591, durationMs: 167, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:06:42.628, startTime: 12-13 02:06:42.629, endTime: 12-13 02:06:42.730, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:08:45.596, startTime: 12-13 02:08:45.597, endTime: 12-13 02:08:45.698, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:08:57.742, startTime: 12-13 02:08:57.742, endTime: 12-13 02:08:57.843, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:09:10.723, startTime: 12-13 02:09:10.725, endTime: 12-13 02:09:10.834, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
