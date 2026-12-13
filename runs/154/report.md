# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (26)

- **lesson player-start**: slow switch 22533 ms
- **lesson lesson-coach-1-continue**: slow first reaction 2200 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson lesson-13-option**: nothing changed on screen
- **lesson long-open**: blank 12 frames, first at +0 ms
- **lesson long-2-option**: recording unreadable
- **lesson long-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-19-option**: nothing changed on screen
- **lesson long-29-option**: nothing changed on screen
- **coldlesson cl-1-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cl-1-learn.jpg)
- **coldlesson cl-1-learn**: slow first reaction 1167 ms; slow switch 4600 ms
- coldlesson cl-1-open: could not find ['START'] on screen
- **coldlesson cl-2-learn**: blank 46 frames, first at +3000 ms; slow first reaction 733 ms; slow switch 4533 ms
- **finish fin-open**: blank 21 frames, first at +0 ms
- **finish fin-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **finish fin-4-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **finish fin-4-scroll-options**: recording unreadable
- **finish fin-14-option**: recording unreadable
- **finish fin-15-green-button**: blank 10 frames, first at +0 ms
- **finish fin-20-option**: nothing changed on screen
- **finish fin-22-option**: recording unreadable
- **finish fin-23-green-button**: blank 59 frames, first at +0 ms; slow switch 2700 ms
- **finish fin-24-option**: blank 91 frames, first at +133 ms; slow switch 5633 ms
- **finish fin-25-intro-continue**: blank 12 frames, first at +333 ms; slow switch 733 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 22533 | 0 |  / 109 | ⚠ slow switch 22533 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 2433 | 1513 / 1 | ok |
| lesson | lesson-coach-0-continue | tap  | 6x | 0 | None | 0 | 2763 /  | ok |
| lesson | lesson-coach-1-continue | tap  | 6x | 2200 | None | 0 | 2394 /  | ⚠ slow first reaction 2200 ms; nothing changed on screen |
| lesson | lesson-coach-2-continue | tap  | 6x | 0 | None | 0 | 2206 /  | ok |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 3374 /  | ok |
| lesson | lesson-open | tap  | 6x | 0 | 0 | 0 |  / 2003 | ok |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,730.5 -> #/learn/c/arbain/a1/0 |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | lesson-2-any-green | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | lesson-5-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 433 |  / 1565 | ok |
| lesson | lesson-7-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-send | tap  | 6x | 0 | None | 467 |  /  | ok |
| lesson | lesson-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-9-sheet-continue | tap  | 6x | 0 | 233 | 233 |  /  | ok |
| lesson | lesson-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | lesson-12-sheet-continue | tap  | 6x | 0 | 167 | 300 |  /  | ok |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-14-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | lesson-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 1667 | 1512 / 704 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 667 | 1620 / 462 | ⚠ blank 12 frames, first at +0 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | long-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-3-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-4-any-green | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | long-5-scroll-hadith | swipe  | 6x | 0 | None | 500 |  /  | ok |
| lesson | long-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-5-scroll-options | swipe  | 6x | 0 | None | 467 |  /  | ok |
| lesson | long-5-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-6-option | tap  | 6x | 0 | None | 1367 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-8-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-8-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-send | tap  | 6x | 0 | None | 867 |  /  | ok |
| lesson | long-8-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-9-option | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-10-sheet-continue | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-13-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | long-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-15-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-16-sheet-continue | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| lesson | long-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-18-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-19-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-20-green-button | tap  | 6x | 0 | 200 | 200 |  /  | ok |
| lesson | long-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-22-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-23-sheet-continue | tap  | 6x | 0 | 100 | 100 |  /  | ok |
| lesson | long-24-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-25-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | long-26-sheet-continue | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| lesson | long-27-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-28-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-29-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-30-green-button | tap  | 6x | 0 | 0 | 233 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1700 | 1969 / 942 | ok |
| coldlesson | cl-1-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cl-1-learn.jpg) |
| coldlesson | cl-1-learn | tap  | 6x | 1167 | 4600 | 4600 |  / 6761 | ⚠ slow first reaction 1167 ms; slow switch 4600 ms |
| coldlesson | cl-1-open | not found on screen: START | | | | | | ⚠ |
| coldlesson | cl-2-learn | tap  | 6x | 733 | 4533 | 4767 | 2453 / 1916 | ⚠ blank 46 frames, first at +3000 ms; slow first reaction 733 ms; slow switch 4533 ms |
| coldlesson | cl-2-open | tap  | 6x | 0 | 0 | 0 |  / 2412 | ok |
| coldlesson | cl-2-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/a1/0 (strip sheets/cl-2-open.jpg) |
| finish | fin-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 700 |  / 731 | ⚠ blank 21 frames, first at +0 ms |
| finish | fin-1-option | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-2-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| finish | fin-3-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-4-scroll-hadith | swipe  | 6x | 0 | None | 700 |  /  | ok |
| finish | fin-4-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| finish | fin-4-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-4-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved 0 px |
| finish | fin-5-option | tap  | 6x | 0 | None | 1100 |  /  | ok |
| finish | fin-6-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-sheet-continue | tap  | 6x | 0 | 0 | 67 |  /  | ok |
| finish | fin-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-9-green-button | tap  | 6x | 0 | None | 267 |  / 1440 | ok |
| finish | fin-10-sheet-continue | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-12-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-13-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-14-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-15-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 10 frames, first at +0 ms |
| finish | fin-16-any-green | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 367 |  / 1356 | ok |
| finish | fin-19-sheet-continue | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| finish | fin-20-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-21-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-22-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-23-green-button | tap  | 6x | 0 | 2700 | 5500 |  / 2547 | ⚠ blank 59 frames, first at +0 ms; slow switch 2700 ms |
| finish | fin-24-option | tap  | 6x | 0 | 5633 | 5633 |  / 2225 | ⚠ blank 91 frames, first at +133 ms; slow switch 5633 ms |
| finish | fin-25-intro-continue | tap  | 6x | 0 | 733 | 3200 | 3544 / 996 | ⚠ blank 12 frames, first at +333 ms; slow switch 733 ms |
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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:10
cut 32px: Al-Baqara · 2:109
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
cut 32px: Al-Baqara · 2:28
cut 32px: Al-Baqara · 2:29
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:30
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:48
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-13 00:23:08.855, startTime: 12-13 00:23:08.856, endTime: 12-13 00:23:08.956, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:23:26.896, startTime: 12-13 00:23:26.897, endTime: 12-13 00:23:26.999, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:23:47.821, startTime: 12-13 00:23:47.822, endTime: 12-13 00:23:47.923, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:23:59.895, startTime: 12-13 00:23:59.896, endTime: 12-13 00:24:00.002, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:25:14.595, startTime: 12-13 00:25:14.596, endTime: 12-13 00:25:14.696, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:25:38.320, startTime: 12-13 00:25:38.321, endTime: 12-13 00:25:38.426, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:26:06.634, startTime: 12-13 00:26:06.634, endTime: 12-13 00:26:06.735, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:26:34.398, startTime: 12-13 00:26:34.399, endTime: 12-13 00:26:34.504, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:26:52.439, startTime: 12-13 00:26:52.440, endTime: 12-13 00:26:52.542, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:27:08.191, startTime: 12-13 00:27:08.238, endTime: 12-13 00:27:08.341, durationMs: 150, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:31:51.518, startTime: 12-13 00:31:51.518, endTime: 12-13 00:31:51.626, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:32:04.942, startTime: 12-13 00:32:04.943, endTime: 12-13 00:32:05.045, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:32:17.417, startTime: 12-13 00:32:17.422, endTime: 12-13 00:32:17.529, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:33:40.997, startTime: 12-13 00:33:40.999, endTime: 12-13 00:33:41.165, durationMs: 167, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:33:56.948, startTime: 12-13 00:33:56.949, endTime: 12-13 00:33:57.049, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:34:17.732, startTime: 12-13 00:34:17.733, endTime: 12-13 00:34:17.836, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:36:25.362, startTime: 12-13 00:36:25.363, endTime: 12-13 00:36:25.466, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:36:42.476, startTime: 12-13 00:36:42.477, endTime: 12-13 00:36:42.577, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:37:05.535, startTime: 12-13 00:37:05.536, endTime: 12-13 00:37:05.690, durationMs: 156, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:43:56.592, startTime: 12-13 00:43:56.593, endTime: 12-13 00:43:56.706, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:44:20.910, startTime: 12-13 00:44:20.910, endTime: 12-13 00:44:21.012, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:46:07.089, startTime: 12-13 00:46:07.089, endTime: 12-13 00:46:07.192, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:46:45.281, startTime: 12-13 00:46:45.282, endTime: 12-13 00:46:45.384, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:46:58.721, startTime: 12-13 00:46:58.722, endTime: 12-13 00:46:58.828, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:47:11.732, startTime: 12-13 00:47:11.733, endTime: 12-13 00:47:11.841, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:47:54.867, startTime: 12-13 00:47:54.868, endTime: 12-13 00:47:54.969, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:48:10.215, startTime: 12-13 00:48:10.217, endTime: 12-13 00:48:10.317, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:48:24.280, startTime: 12-13 00:48:24.281, endTime: 12-13 00:48:24.382, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:48:36.012, startTime: 12-13 00:48:36.012, endTime: 12-13 00:48:36.114, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:48:47.848, startTime: 12-13 00:48:47.849, endTime: 12-13 00:48:48.009, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:48:48.596, startTime: 12-13 00:48:48.597, endTime: 12-13 00:48:48.702, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:48:48.885, startTime: 12-13 00:48:48.885, endTime: 12-13 00:48:48.989, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:49:01.138, startTime: 12-13 00:49:01.138, endTime: 12-13 00:49:01.239, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:49:19.573, startTime: 12-13 00:49:19.573, endTime: 12-13 00:49:19.674, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:49:58.966, startTime: 12-13 00:49:58.966, endTime: 12-13 00:49:59.067, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:50:10.646, startTime: 12-13 00:50:10.647, endTime: 12-13 00:50:10.747, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:50:22.673, startTime: 12-13 00:50:22.673, endTime: 12-13 00:50:22.799, durationMs: 127, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:50:34.306, startTime: 12-13 00:50:34.307, endTime: 12-13 00:50:34.467, durationMs: 162, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:50:35.552, startTime: 12-13 00:50:35.555, endTime: 12-13 00:50:35.656, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 00:50:35.676, startTime: 12-13 00:50:35.676, endTime: 12-13 00:50:35.799, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
