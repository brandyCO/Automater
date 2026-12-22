# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (23)

- **fatiha fat-0**: blank 6 frames, first at +95033 ms; slow switch 1900 ms
- **fatiha fat-4**: blank 6 frames, first at +62200 ms; slow switch 5367 ms
- **fatiha fat-8**: blank 87 frames, first at +90033 ms; slow switch 22333 ms
- **lesson player-start**: slow switch 1267 ms
- **lesson lesson-coach-0-continue**: slow first reaction 2700 ms; nothing changed on screen
- **lesson lesson-coach-1-continue**: slow first reaction 2767 ms; nothing changed on screen
- **lesson lesson-coach-2-continue**: slow first reaction 2633 ms; nothing changed on screen
- **lesson lesson-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)
- **lesson long-open**: nothing changed on screen
- **lesson long-2-option**: nothing changed on screen
- **lesson long-4-option**: nothing changed on screen
- **lesson long-6-option**: recording unreadable
- **lesson long-8-option**: recording unreadable
- **lesson long-10-option**: recording unreadable
- **lesson long-12-option**: recording unreadable
- **lesson long-14-option**: recording unreadable
- **lesson long-16-option**: nothing changed on screen
- **lesson long-18-scroll-hadith**: nothing changed on screen
- **lesson long-18-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson long-18-scroll-options**: nothing changed on screen
- **lesson long-18-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| fatiha | fat-0 | walk  | 6x | 0 | 1900 | 5567 |  /  | ⚠ blank 6 frames, first at +95033 ms; slow switch 1900 ms |
| fatiha | fat-4 | walk  | 6x | 0 | 5367 | 5367 |  /  | ⚠ blank 6 frames, first at +62200 ms; slow switch 5367 ms |
| fatiha | fat-8 | walk  | 6x | 0 | 22333 | 1067 |  /  | ⚠ blank 87 frames, first at +90033 ms; slow switch 22333 ms |
| lesson | player-start | hook qa:play | 6x | 0 | 1267 | 1267 | 29084 / 18388 | ⚠ slow switch 1267 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 100 | 15698 /  | ok |
| lesson | path-open-playing | tap  | 6x | 0 | None | 700 | 1649 / 1 | ok |
| lesson | lesson-coach-0-continue | tap  | 6x | 2700 | None | 0 | 2527 /  | ⚠ slow first reaction 2700 ms; nothing changed on screen |
| lesson | lesson-coach-1-continue | tap  | 6x | 2767 | None | 0 | 2623 /  | ⚠ slow first reaction 2767 ms; nothing changed on screen |
| lesson | lesson-coach-2-continue | tap  | 6x | 2633 | None | 0 | 2182 /  | ⚠ slow first reaction 2633 ms; nothing changed on screen |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 2366 /  | ok |
| lesson | lesson-open | tap  | 6x | None | None | 0 | 1481 /  | ok |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,743.5 -> #/learn/c/arbain/h1/0 |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 799 / 170 | ok |
| lesson | lesson-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
| lesson | long-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-1-intro-continue | tap  | 6x | 0 | 100 | 4533 |  /  | ok |
| lesson | long-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-3-green-button | tap  | 6x | 0 | 0 | 500 |  /  | ok |
| lesson | long-4-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-6-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-7-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-8-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-9-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-10-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-11-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | long-12-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-13-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-14-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-15-green-button | tap  | 6x | 0 | None | 367 |  /  | ok |
| lesson | long-16-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-17-green-button | tap  | 6x | 0 | None | 467 |  /  | ok |
| lesson | long-18-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-18-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | long-18-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-18-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | long-19-option | tap  | 6x | 0 | None | 733 |  /  | ok |
| lesson | long-20-green-button | tap  | 6x | 0 | 100 | 400 |  /  | ok |
| lesson | long-21-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-21-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-21-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-21-report-send | tap  | 6x | 0 | 0 | 1267 |  /  | ok |
| lesson | long-21-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-22-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-23-sheet-continue | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| lesson | long-24-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-25-option | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| lesson | long-26-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| lesson | long-27-option | tap  | 6x | 0 | None | 900 |  /  | ok |
| lesson | long-28-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lesson/lesson-open: [error] Object
lesson/lesson-open: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 78px: 2:10 · Alafasy ▾
cut 78px: 2:11 · Alafasy ▾
cut 78px: 2:12 · Alafasy ▾
cut 78px: 2:13 · Alafasy ▾
cut 78px: 2:14 · Alafasy ▾
cut 78px: 2:15 · Alafasy ▾
cut 78px: 2:16 · Alafasy ▾
cut 78px: 2:17 · Alafasy ▾
cut 78px: 2:18 · Alafasy ▾
cut 78px: 2:19 · Alafasy ▾
cut 78px: 2:20 · Alafasy ▾
cut 78px: 2:21 · Alafasy ▾
cut 78px: 2:22 · Alafasy ▾
cut 78px: 2:23 · Alafasy ▾
cut 78px: 2:24 · Alafasy ▾
cut 78px: 2:25 · Alafasy ▾
cut 78px: 2:26 · Alafasy ▾
cut 78px: 2:27 · Alafasy ▾
cut 78px: 2:28 · Alafasy ▾
cut 78px: 2:29 · Alafasy ▾
cut 78px: 2:30 · Alafasy ▾
cut 78px: 2:31 · Alafasy ▾
cut 78px: 2:32 · Alafasy ▾
cut 78px: 2:33 · Alafasy ▾
cut 78px: 2:34 · Alafasy ▾
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-22 08:07:27.534, startTime: 12-22 08:07:27.543, endTime: 12-22 08:07:27.644, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:07:40.127, startTime: 12-22 08:07:40.131, endTime: 12-22 08:07:40.238, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:07:44.915, startTime: 12-22 08:07:44.917, endTime: 12-22 08:07:45.023, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:07:52.438, startTime: 12-22 08:07:52.438, endTime: 12-22 08:07:52.640, durationMs: 203, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:08:02.306, startTime: 12-22 08:08:02.309, endTime: 12-22 08:08:02.411, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:08:11.664, startTime: 12-22 08:08:11.664, endTime: 12-22 08:08:11.767, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:08:25.027, startTime: 12-22 08:08:25.027, endTime: 12-22 08:08:25.163, durationMs: 136, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:08:25.183, startTime: 12-22 08:08:25.184, endTime: 12-22 08:08:25.260, durationMs: 77, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:08:25.260, startTime: 12-22 08:08:25.260, endTime: 12-22 08:08:25.460, durationMs: 200, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:09:04.474, startTime: 12-22 08:09:04.474, endTime: 12-22 08:09:04.582, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:09:13.513, startTime: 12-22 08:09:13.516, endTime: 12-22 08:09:13.618, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:09:33.898, startTime: 12-22 08:09:33.899, endTime: 12-22 08:09:34.002, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:09:46.291, startTime: 12-22 08:09:46.298, endTime: 12-22 08:09:46.401, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:10:09.252, startTime: 12-22 08:10:09.254, endTime: 12-22 08:10:09.355, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:10:13.376, startTime: 12-22 08:10:13.376, endTime: 12-22 08:10:13.477, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:10:13.557, startTime: 12-22 08:10:13.558, endTime: 12-22 08:10:13.660, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:10:21.700, startTime: 12-22 08:10:21.700, endTime: 12-22 08:10:21.802, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:10:30.446, startTime: 12-22 08:10:30.447, endTime: 12-22 08:10:30.549, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:10:57.545, startTime: 12-22 08:10:57.553, endTime: 12-22 08:10:57.654, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:11:13.064, startTime: 12-22 08:11:13.065, endTime: 12-22 08:11:13.166, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:11:25.773, startTime: 12-22 08:11:25.774, endTime: 12-22 08:11:25.875, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:11:30.379, startTime: 12-22 08:11:30.380, endTime: 12-22 08:11:30.480, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:11:30.727, startTime: 12-22 08:11:30.728, endTime: 12-22 08:11:30.828, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:11:32.858, startTime: 12-22 08:11:32.861, endTime: 12-22 08:11:32.961, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:11:33.241, startTime: 12-22 08:11:33.241, endTime: 12-22 08:11:33.341, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:13:11.096, startTime: 12-22 08:13:11.097, endTime: 12-22 08:13:11.206, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:16:58.927, startTime: 12-22 08:16:58.930, endTime: 12-22 08:16:59.045, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:17:45.652, startTime: 12-22 08:17:45.652, endTime: 12-22 08:17:45.755, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:18:36.141, startTime: 12-22 08:18:36.145, endTime: 12-22 08:18:36.246, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:19:25.793, startTime: 12-22 08:19:25.793, endTime: 12-22 08:19:25.894, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:22:06.237, startTime: 12-22 08:22:06.238, endTime: 12-22 08:22:06.340, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:24:16.457, startTime: 12-22 08:24:16.457, endTime: 12-22 08:24:16.558, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:26:28.138, startTime: 12-22 08:26:28.138, endTime: 12-22 08:26:28.239, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:26:53.471, startTime: 12-22 08:26:53.472, endTime: 12-22 08:26:53.574, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:27:19.951, startTime: 12-22 08:27:19.952, endTime: 12-22 08:27:20.059, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:27:49.313, startTime: 12-22 08:27:49.314, endTime: 12-22 08:27:49.418, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:28:19.400, startTime: 12-22 08:28:19.400, endTime: 12-22 08:28:19.502, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:28:47.453, startTime: 12-22 08:28:47.454, endTime: 12-22 08:28:47.556, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:29:16.591, startTime: 12-22 08:29:16.592, endTime: 12-22 08:29:16.693, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 08:31:43.305, startTime: 12-22 08:31:43.315, endTime: 12-22 08:31:43.418, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
