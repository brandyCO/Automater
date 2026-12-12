# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **lesson player-start**: slow switch 3267 ms
- **lesson path-open-playing**: slow first reaction 367 ms
- **lesson lesson-coach-1-continue**: slow first reaction 2500 ms; nothing changed on screen
- **lesson lesson-open**: blank 46 frames, first at +367 ms; slow first reaction 367 ms
- **lesson lesson-3-option**: recording unreadable
- **lesson lesson-answers-stay**: FAIL, options above the "Well done!" sheet moved 11 px
- **lesson lesson-13-option**: nothing changed on screen
- **lesson long-open**: blank 8 frames, first at +567 ms
- **lesson long-2-option**: recording unreadable
- **lesson long-5-scroll-hadith**: nothing changed on screen
- **lesson long-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-5-scroll-options**: nothing changed on screen
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-16-option**: nothing changed on screen
- **lesson long-20-option**: nothing changed on screen
- **lesson long-24-option**: nothing changed on screen
- **lesson long-26-option**: slow first reaction 1000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 3267 | 4467 |  / 3127 | ⚠ slow switch 3267 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 4600 |  / 7741 | ok |
| lesson | path-open-playing | tap  | 6x | 367 | None | 700 | 1061 / 176 | ⚠ slow first reaction 367 ms |
| lesson | lesson-coach-0-continue | tap  | 6x | 0 | None | 0 | 1824 /  | ok |
| lesson | lesson-coach-1-continue | tap  | 6x | 2500 | None | 0 | 1906 /  | ⚠ slow first reaction 2500 ms; nothing changed on screen |
| lesson | lesson-coach-2-continue | tap  | 6x | 0 | None | 0 | 2029 /  | ok |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 2674 /  | ok |
| lesson | lesson-open | tap  | 6x | 367 | 367 | 1967 | 1979 / 1121 | ⚠ blank 46 frames, first at +367 ms; slow first reaction 367 ms |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,743.5 -> #/learn/c/arbain/a1/0 |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | lesson-2-any-green | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | lesson-3-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | lesson-5-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 100 |  / 1241 | ok |
| lesson | lesson-7-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-send | tap  | 6x | 0 | None | 767 |  /  | ok |
| lesson | lesson-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-9-sheet-continue | tap  | 6x | 0 | 167 | 167 |  /  | ok |
| lesson | lesson-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | lesson-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done!" sheet moved 11 px |
| lesson | lesson-12-sheet-continue | tap  | 6x | 0 | 200 | 200 |  /  | ok |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-14-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | lesson-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 1767 | 1589 / 748 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 833 | 1358 / 446 | ⚠ blank 8 frames, first at +567 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-3-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | long-4-any-green | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | long-5-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-5-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-6-option | tap  | 6x | 0 | None | 767 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | long-8-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-8-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-send | tap  | 6x | 0 | None | 600 |  /  | ok |
| lesson | long-8-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-9-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-10-sheet-continue | tap  | 6x | 0 | 200 | 300 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-13-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | long-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-15-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-16-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-17-green-button | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| lesson | long-18-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-19-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-20-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-21-green-button | tap  | 6x | 0 | 67 | 67 |  /  | ok |
| lesson | long-22-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-23-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-24-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-25-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-26-option | tap  | 6x | 1000 | None | 1000 |  /  | ⚠ slow first reaction 1000 ms |
| lesson | long-27-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-28-sheet-continue | tap  | 6x | 0 | 0 | 233 |  /  | ok |
| lesson | long-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-30-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1700 | 1757 / 628 | ok |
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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:10
cut 32px: Al-Baqara · 2:11
cut 32px: Al-Baqara · 2:12
cut 32px: Al-Baqara · 2:13
cut 32px: Al-Baqara · 2:14
cut 32px: Al-Baqara · 2:15
cut 32px: Al-Baqara · 2:16
cut 32px: Al-Baqara · 2:17
cut 32px: Al-Baqara · 2:18
cut 32px: Al-Baqara · 2:19
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:20
cut 32px: Al-Baqara · 2:21
cut 32px: Al-Baqara · 2:22
cut 32px: Al-Baqara · 2:23
cut 32px: Al-Baqara · 2:24
cut 32px: Al-Baqara · 2:25
cut 32px: Al-Baqara · 2:26
cut 32px: Al-Baqara · 2:27
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:37
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:72
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-12 20:04:26.162, startTime: 12-12 20:04:26.162, endTime: 12-12 20:04:26.265, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:05:15.135, startTime: 12-12 20:05:15.135, endTime: 12-12 20:05:15.236, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:05:54.089, startTime: 12-12 20:05:54.091, endTime: 12-12 20:05:54.192, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:06:30.246, startTime: 12-12 20:06:30.247, endTime: 12-12 20:06:30.350, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:07:00.421, startTime: 12-12 20:07:00.421, endTime: 12-12 20:07:00.522, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:07:11.622, startTime: 12-12 20:07:11.623, endTime: 12-12 20:07:11.728, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:07:22.771, startTime: 12-12 20:07:22.772, endTime: 12-12 20:07:22.873, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:07:45.334, startTime: 12-12 20:07:45.335, endTime: 12-12 20:07:45.436, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:07:56.738, startTime: 12-12 20:07:56.739, endTime: 12-12 20:07:56.840, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:08:09.191, startTime: 12-12 20:08:09.191, endTime: 12-12 20:08:09.352, durationMs: 162, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:08:10.027, startTime: 12-12 20:08:10.027, endTime: 12-12 20:08:10.130, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:08:10.188, startTime: 12-12 20:08:10.188, endTime: 12-12 20:08:10.294, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:08:21.444, startTime: 12-12 20:08:21.445, endTime: 12-12 20:08:21.545, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:08:33.360, startTime: 12-12 20:08:33.361, endTime: 12-12 20:08:33.469, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:08:48.129, startTime: 12-12 20:08:48.129, endTime: 12-12 20:08:48.230, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:09:00.850, startTime: 12-12 20:09:00.850, endTime: 12-12 20:09:00.952, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:09:12.350, startTime: 12-12 20:09:12.351, endTime: 12-12 20:09:12.455, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:09:23.294, startTime: 12-12 20:09:23.295, endTime: 12-12 20:09:23.398, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:09:34.783, startTime: 12-12 20:09:34.785, endTime: 12-12 20:09:34.886, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:09:46.068, startTime: 12-12 20:09:46.069, endTime: 12-12 20:09:46.170, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:10:10.435, startTime: 12-12 20:10:10.436, endTime: 12-12 20:10:10.537, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:10:21.816, startTime: 12-12 20:10:21.816, endTime: 12-12 20:10:21.917, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:10:33.897, startTime: 12-12 20:10:33.898, endTime: 12-12 20:10:34.000, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:10:53.285, startTime: 12-12 20:10:53.286, endTime: 12-12 20:10:53.409, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:11:17.646, startTime: 12-12 20:11:17.647, endTime: 12-12 20:11:17.748, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:11:41.002, startTime: 12-12 20:11:41.002, endTime: 12-12 20:11:41.108, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:11:52.352, startTime: 12-12 20:11:52.353, endTime: 12-12 20:11:52.455, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:12:31.059, startTime: 12-12 20:12:31.059, endTime: 12-12 20:12:31.162, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:12:43.673, startTime: 12-12 20:12:43.681, endTime: 12-12 20:12:43.783, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:12:56.653, startTime: 12-12 20:12:56.654, endTime: 12-12 20:12:56.757, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:13:08.861, startTime: 12-12 20:13:08.862, endTime: 12-12 20:13:08.963, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:13:21.109, startTime: 12-12 20:13:21.110, endTime: 12-12 20:13:21.222, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:13:33.890, startTime: 12-12 20:13:33.891, endTime: 12-12 20:13:33.996, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:13:45.447, startTime: 12-12 20:13:45.447, endTime: 12-12 20:13:45.549, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:13:56.305, startTime: 12-12 20:13:56.306, endTime: 12-12 20:13:56.407, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:14:41.744, startTime: 12-12 20:14:41.745, endTime: 12-12 20:14:41.848, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:14:53.811, startTime: 12-12 20:14:53.812, endTime: 12-12 20:14:53.913, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:15:07.820, startTime: 12-12 20:15:07.821, endTime: 12-12 20:15:07.924, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:15:32.145, startTime: 12-12 20:15:32.146, endTime: 12-12 20:15:32.247, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 20:15:45.641, startTime: 12-12 20:15:45.641, endTime: 12-12 20:15:45.743, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
