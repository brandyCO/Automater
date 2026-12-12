# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **lesson player-start**: slow switch 2700 ms
- **lesson lesson-coach-1-continue**: slow first reaction 1867 ms; nothing changed on screen
- **lesson lesson-coach-2-continue**: slow first reaction 1933 ms; nothing changed on screen
- **lesson lesson-open**: blank 8 frames, first at +200 ms
- **lesson lesson-3-option**: recording unreadable
- **lesson lesson-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson lesson-13-option**: recording unreadable
- **lesson long-open**: blank 9 frames, first at +167 ms
- **lesson long-2-option**: recording unreadable
- **lesson long-5-scroll-hadith**: nothing changed on screen
- **lesson long-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-5-scroll-options**: recording unreadable
- **lesson long-16-option**: nothing changed on screen
- **lesson long-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **lesson long-23-option**: nothing changed on screen
- **coldlesson cl-1-learn**: slow switch 1600 ms
- **coldlesson cl-2-learn**: slow switch 533 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 2700 | 2700 |  / 2161 | ⚠ slow switch 2700 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 700 | 724 / 61 | ok |
| lesson | lesson-coach-0-continue | tap  | 6x | 0 | None | 0 | 1696 /  | ok |
| lesson | lesson-coach-1-continue | tap  | 6x | 1867 | None | 0 | 1746 /  | ⚠ slow first reaction 1867 ms; nothing changed on screen |
| lesson | lesson-coach-2-continue | tap  | 6x | 1933 | None | 0 | 1672 /  | ⚠ slow first reaction 1933 ms; nothing changed on screen |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 2661 /  | ok |
| lesson | lesson-open | tap  | 6x | 0 | 0 | 467 | 1175 / 1065 | ⚠ blank 8 frames, first at +200 ms |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,739.5 -> #/learn/c/arbain/a1/0 |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | lesson-2-any-green | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | lesson-3-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | lesson-5-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 233 |  / 1097 | ok |
| lesson | lesson-7-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-send | tap  | 6x | 0 | None | 800 |  /  | ok |
| lesson | lesson-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-9-sheet-continue | tap  | 6x | 0 | 167 | 0 |  /  | ok |
| lesson | lesson-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | lesson-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | lesson-12-sheet-continue | tap  | 6x | 0 | 167 | 433 |  /  | ok |
| lesson | lesson-13-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-14-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | lesson-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 1233 | 1101 / 605 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 667 |  / 459 | ⚠ blank 9 frames, first at +167 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-3-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-4-any-green | tap  | 6x | 0 | None | 400 |  /  | ok |
| lesson | long-5-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-5-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-5-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | 0 | 33 |  / 961 | ok |
| lesson | long-8-report | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-8-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-8-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-send | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| lesson | long-8-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-9-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-10-sheet-continue | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-option | tap  | 6x | 0 | 67 | 67 |  /  | ok |
| lesson | long-13-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-15-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-16-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-17-green-button | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-18-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-19-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| lesson | long-20-sheet-continue | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| lesson | long-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-22-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | long-23-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-24-green-button | tap  | 6x | 0 | 167 | 367 |  /  | ok |
| lesson | long-25-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-26-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-27-sheet-continue | tap  | 6x | 0 | 167 | 333 |  /  | ok |
| lesson | long-28-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-29-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-30-sheet-continue | tap  | 6x | 0 | 0 | 67 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1167 | 1152 / 564 | ok |
| coldlesson | cl-1-learn | tap  | 6x | 0 | 1600 | 1600 | 634 / 125 | ⚠ slow switch 1600 ms |
| coldlesson | cl-1-open | tap  | 6x | 0 | 0 | 900 |  / 697 | ok |
| coldlesson | cl-1-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/a1/0 (strip sheets/cl-1-open.jpg) |
| coldlesson | cl-2-learn | tap  | 6x | 0 | 533 | 2133 | 771 / 88 | ⚠ slow switch 533 ms |
| coldlesson | cl-2-open | tap  | 6x | 0 | 0 | 867 |  / 1945 | ok |
| coldlesson | cl-2-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/a1/0 (strip sheets/cl-2-open.jpg) |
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
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:26
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:54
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
createTime: 12-12 22:47:03.655, startTime: 12-12 22:47:03.662, endTime: 12-12 22:47:03.766, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:47:14.121, startTime: 12-12 22:47:14.122, endTime: 12-12 22:47:14.225, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:47:24.492, startTime: 12-12 22:47:24.492, endTime: 12-12 22:47:24.594, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:47:44.806, startTime: 12-12 22:47:44.806, endTime: 12-12 22:47:44.908, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:47:55.792, startTime: 12-12 22:47:55.793, endTime: 12-12 22:47:55.893, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:48:06.876, startTime: 12-12 22:48:06.876, endTime: 12-12 22:48:07.040, durationMs: 164, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:48:07.562, startTime: 12-12 22:48:07.562, endTime: 12-12 22:48:07.666, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:48:07.782, startTime: 12-12 22:48:07.783, endTime: 12-12 22:48:07.884, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:48:18.820, startTime: 12-12 22:48:18.821, endTime: 12-12 22:48:18.922, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:48:29.803, startTime: 12-12 22:48:29.804, endTime: 12-12 22:48:29.906, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:48:41.787, startTime: 12-12 22:48:41.787, endTime: 12-12 22:48:41.888, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:48:54.308, startTime: 12-12 22:48:54.309, endTime: 12-12 22:48:54.410, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:49:04.997, startTime: 12-12 22:49:04.997, endTime: 12-12 22:49:05.098, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:49:15.222, startTime: 12-12 22:49:15.222, endTime: 12-12 22:49:15.339, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:49:25.739, startTime: 12-12 22:49:25.746, endTime: 12-12 22:49:25.877, durationMs: 138, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:49:36.654, startTime: 12-12 22:49:36.655, endTime: 12-12 22:49:36.757, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:49:58.703, startTime: 12-12 22:49:58.704, endTime: 12-12 22:49:58.806, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:50:08.503, startTime: 12-12 22:50:08.503, endTime: 12-12 22:50:08.605, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:50:18.649, startTime: 12-12 22:50:18.653, endTime: 12-12 22:50:18.756, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:50:36.991, startTime: 12-12 22:50:36.992, endTime: 12-12 22:50:37.092, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:51:01.403, startTime: 12-12 22:51:01.404, endTime: 12-12 22:51:01.504, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:51:22.505, startTime: 12-12 22:51:22.505, endTime: 12-12 22:51:22.606, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:51:32.895, startTime: 12-12 22:51:32.895, endTime: 12-12 22:51:32.996, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:52:04.886, startTime: 12-12 22:52:04.887, endTime: 12-12 22:52:04.988, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:52:15.560, startTime: 12-12 22:52:15.560, endTime: 12-12 22:52:15.720, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:52:16.258, startTime: 12-12 22:52:16.259, endTime: 12-12 22:52:16.365, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:52:27.414, startTime: 12-12 22:52:27.415, endTime: 12-12 22:52:27.518, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:52:38.041, startTime: 12-12 22:52:38.042, endTime: 12-12 22:52:38.144, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:52:48.931, startTime: 12-12 22:52:48.931, endTime: 12-12 22:52:49.033, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:53:00.766, startTime: 12-12 22:53:00.766, endTime: 12-12 22:53:00.867, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:53:11.566, startTime: 12-12 22:53:11.566, endTime: 12-12 22:53:11.669, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:53:21.717, startTime: 12-12 22:53:21.718, endTime: 12-12 22:53:21.819, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:54:04.992, startTime: 12-12 22:54:04.993, endTime: 12-12 22:54:05.096, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:54:14.948, startTime: 12-12 22:54:14.949, endTime: 12-12 22:54:15.050, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:54:25.389, startTime: 12-12 22:54:25.390, endTime: 12-12 22:54:25.497, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:54:44.160, startTime: 12-12 22:54:44.160, endTime: 12-12 22:54:44.271, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:54:55.724, startTime: 12-12 22:54:55.724, endTime: 12-12 22:54:55.825, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:55:07.413, startTime: 12-12 22:55:07.413, endTime: 12-12 22:55:07.514, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:55:18.891, startTime: 12-12 22:55:18.892, endTime: 12-12 22:55:18.997, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 22:55:29.611, startTime: 12-12 22:55:29.612, endTime: 12-12 22:55:29.713, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
