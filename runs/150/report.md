# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (46)

- **lesson player-start**: slow switch 30967 ms
- **lesson lesson-open**: blank 39 frames, first at +2067 ms; slow first reaction 300 ms; slow switch 2067 ms
- **lesson lesson-3-option**: recording unreadable
- **lesson lesson-answers-stay**: FAIL, options above the "Well done!" sheet moved ? px
- **lesson lesson-13-option**: recording unreadable
- **lesson long-open**: blank 29 frames, first at +0 ms
- **lesson long-2-option**: recording unreadable
- **lesson long-5-scroll-hadith**: nothing changed on screen
- **lesson long-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-5-scroll-options**: recording unreadable
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-19-option**: nothing changed on screen
- **lesson long-29-option**: nothing changed on screen
- **finish fin-open**: blank 23 frames, first at +0 ms
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-10-option**: nothing changed on screen
- **finish fin-11-option**: nothing changed on screen
- **finish fin-12-option**: nothing changed on screen
- **finish fin-13-option**: nothing changed on screen
- **finish fin-14-option**: nothing changed on screen
- **finish fin-15-option**: nothing changed on screen
- **finish fin-16-option**: nothing changed on screen
- **finish fin-17-option**: nothing changed on screen
- **finish fin-18-option**: nothing changed on screen
- **finish fin-19-option**: nothing changed on screen
- **finish fin-20-option**: nothing changed on screen
- **finish fin-21-option**: nothing changed on screen
- **finish fin-22-option**: nothing changed on screen
- **finish fin-23-option**: nothing changed on screen
- **finish fin-24-option**: nothing changed on screen
- **finish fin-25-option**: nothing changed on screen
- **finish fin-26-option**: nothing changed on screen
- **finish fin-27-option**: nothing changed on screen
- **finish fin-28-option**: nothing changed on screen
- **finish fin-29-option**: nothing changed on screen
- **finish fin-30-option**: nothing changed on screen
- **finish fin-31-option**: nothing changed on screen
- **finish fin-32-option**: nothing changed on screen
- **finish fin-33-option**: nothing changed on screen
- **finish fin-34-option**: nothing changed on screen
- **finish fin-35-option**: nothing changed on screen
- **finish fin-36-option**: nothing changed on screen
- **finish fin-37-option**: nothing changed on screen
- **finish fin-38-option**: nothing changed on screen
- **finish fin-39-option**: nothing changed on screen
- **finish fin-40-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 30967 | 600 |  / 1547 | ⚠ slow switch 30967 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  / 7634 | ok |
| lesson | lesson-clear0-x-1 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | path-open-playing | tap  | 6x | 0 | 367 | 2133 | 1720 / 307 | ok |
| lesson | lesson-coach-0-continue | tap  | 6x | 0 | None | 0 | 2436 /  | ok |
| lesson | lesson-coach-1-continue | tap  | 6x | 0 | None | 0 | 2727 /  | ok |
| lesson | lesson-coach-2-continue | tap  | 6x | 0 | None | 0 | 2523 /  | ok |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 3834 /  | ok |
| lesson | lesson-open | tap  | 6x | 300 | 2067 | 3833 | 1275 /  | ⚠ blank 39 frames, first at +2067 ms; slow first reaction 300 ms; slow switch 2067 ms |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,729.5 -> #/learn/c/arbain/a1/0 |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-2-any-green | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | lesson-3-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | lesson-5-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 |  / 1343 | ok |
| lesson | lesson-7-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-send | tap  | 6x | 0 | None | 1267 |  /  | ok |
| lesson | lesson-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-8-option | tap  | 6x | 0 | None | 367 |  /  | ok |
| lesson | lesson-9-sheet-continue | tap  | 6x | 0 | 200 | 200 |  /  | ok |
| lesson | lesson-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | lesson-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done!" sheet moved ? px |
| lesson | lesson-12-sheet-continue | tap  | 6x | 0 | 100 | 500 |  /  | ok |
| lesson | lesson-13-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-14-green-button | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | lesson-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 1300 | 1643 / 661 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 967 |  / 657 | ⚠ blank 29 frames, first at +0 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | long-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-3-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-4-any-green | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | long-5-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-5-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-5-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-6-option | tap  | 6x | 0 | None | 1067 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | long-8-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-8-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-send | tap  | 6x | 0 | None | 567 |  /  | ok |
| lesson | long-8-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-9-option | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-10-sheet-continue | tap  | 6x | 0 | 200 | 200 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-13-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-14-option | tap  | 6x | 0 | None | 1200 |  /  | ok |
| lesson | long-15-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-16-sheet-continue | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| lesson | long-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-18-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-20-green-button | tap  | 6x | 0 | 167 | 333 |  /  | ok |
| lesson | long-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-22-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-23-sheet-continue | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| lesson | long-24-option | tap  | 6x | 0 | None | 1167 |  /  | ok |
| lesson | long-25-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | long-26-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-27-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-28-green-button | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | long-29-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-30-green-button | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1533 | 1569 / 697 | ok |
| finish | fin-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 1233 | 1009 / 685 | ⚠ blank 23 frames, first at +0 ms |
| finish | fin-1-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-2-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-3-sheet-continue | tap  | 6x | 0 | None | 533 |  /  | ok |
| finish | fin-4-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-6-sheet-continue | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-7-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-8-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-9-sheet-continue | tap  | 6x | 0 | 100 | 467 |  /  | ok |
| finish | fin-10-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-11-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-12-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-13-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-14-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-15-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-16-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-17-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-18-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-20-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-21-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-22-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-23-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-24-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-25-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-26-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-27-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-28-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-29-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-30-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-31-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-32-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-33-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-34-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-35-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-36-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-37-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-38-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-39-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-40-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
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
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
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
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:87
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-12 21:45:11.221, startTime: 12-12 21:45:11.221, endTime: 12-12 21:45:11.325, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:45:24.818, startTime: 12-12 21:45:24.820, endTime: 12-12 21:45:24.921, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:45:38.725, startTime: 12-12 21:45:38.725, endTime: 12-12 21:45:38.828, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:46:58.153, startTime: 12-12 21:46:58.160, endTime: 12-12 21:46:58.269, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:47:14.088, startTime: 12-12 21:47:14.089, endTime: 12-12 21:47:14.191, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:47:31.366, startTime: 12-12 21:47:31.366, endTime: 12-12 21:47:31.467, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:49:14.906, startTime: 12-12 21:49:14.907, endTime: 12-12 21:49:15.020, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:49:30.914, startTime: 12-12 21:49:30.915, endTime: 12-12 21:49:31.016, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:49:48.374, startTime: 12-12 21:49:48.375, endTime: 12-12 21:49:48.488, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:53:13.782, startTime: 12-12 21:53:13.782, endTime: 12-12 21:53:13.884, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:53:36.178, startTime: 12-12 21:53:36.179, endTime: 12-12 21:53:36.310, durationMs: 132, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:54:05.085, startTime: 12-12 21:54:05.085, endTime: 12-12 21:54:05.190, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:54:20.134, startTime: 12-12 21:54:20.135, endTime: 12-12 21:54:20.283, durationMs: 149, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:54:33.736, startTime: 12-12 21:54:33.736, endTime: 12-12 21:54:33.837, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:54:46.379, startTime: 12-12 21:54:46.379, endTime: 12-12 21:54:46.484, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:55:00.892, startTime: 12-12 21:55:00.892, endTime: 12-12 21:55:00.997, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:55:13.889, startTime: 12-12 21:55:13.889, endTime: 12-12 21:55:13.996, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:55:25.283, startTime: 12-12 21:55:25.283, endTime: 12-12 21:55:25.384, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:55:37.951, startTime: 12-12 21:55:37.952, endTime: 12-12 21:55:38.054, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:55:49.980, startTime: 12-12 21:55:49.981, endTime: 12-12 21:55:50.082, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:56:02.905, startTime: 12-12 21:56:02.905, endTime: 12-12 21:56:03.006, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:56:17.707, startTime: 12-12 21:56:17.708, endTime: 12-12 21:56:17.811, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:56:31.662, startTime: 12-12 21:56:31.663, endTime: 12-12 21:56:31.763, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:56:45.396, startTime: 12-12 21:56:45.397, endTime: 12-12 21:56:45.498, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:56:58.179, startTime: 12-12 21:56:58.180, endTime: 12-12 21:56:58.283, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:57:11.211, startTime: 12-12 21:57:11.212, endTime: 12-12 21:57:11.315, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:57:24.145, startTime: 12-12 21:57:24.146, endTime: 12-12 21:57:24.246, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:57:36.488, startTime: 12-12 21:57:36.488, endTime: 12-12 21:57:36.589, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:57:49.219, startTime: 12-12 21:57:49.219, endTime: 12-12 21:57:49.323, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:58:02.954, startTime: 12-12 21:58:02.954, endTime: 12-12 21:58:03.057, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:58:15.978, startTime: 12-12 21:58:15.980, endTime: 12-12 21:58:16.083, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:58:28.550, startTime: 12-12 21:58:28.551, endTime: 12-12 21:58:28.652, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:58:41.287, startTime: 12-12 21:58:41.288, endTime: 12-12 21:58:41.388, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:58:53.913, startTime: 12-12 21:58:53.914, endTime: 12-12 21:58:54.017, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:59:08.449, startTime: 12-12 21:59:08.449, endTime: 12-12 21:59:08.550, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:59:21.110, startTime: 12-12 21:59:21.111, endTime: 12-12 21:59:21.212, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:59:35.832, startTime: 12-12 21:59:35.832, endTime: 12-12 21:59:35.934, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:59:48.481, startTime: 12-12 21:59:48.481, endTime: 12-12 21:59:48.584, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:00:03.417, startTime: 12-12 22:00:03.417, endTime: 12-12 22:00:03.518, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:00:15.969, startTime: 12-12 22:00:15.970, endTime: 12-12 22:00:16.077, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
