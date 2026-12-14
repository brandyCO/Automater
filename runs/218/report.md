# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (44)

- **lesson player-start**: slow switch 2333 ms
- **lesson lesson-coach-0-continue**: slow first reaction 1467 ms; nothing changed on screen
- **lesson lesson-coach-1-continue**: slow first reaction 2000 ms; nothing changed on screen
- **lesson lesson-coach-2-continue**: slow first reaction 1567 ms; nothing changed on screen
- **lesson lesson-2-option**: nothing changed on screen
- **lesson lesson-6-option**: recording unreadable
- **lesson lesson-8-scroll-hadith**: nothing changed on screen
- **lesson lesson-8-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson lesson-8-scroll-options**: recording unreadable
- **lesson lesson-8-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-open**: dark flash at +0 ms
- **lesson long-1-option**: nothing changed on screen
- **lesson long-2-option**: nothing changed on screen
- **lesson long-3-option**: nothing changed on screen
- **lesson long-4-option**: nothing changed on screen
- **lesson long-5-option**: nothing changed on screen
- **lesson long-6-option**: nothing changed on screen
- **lesson long-7-option**: nothing changed on screen
- **lesson long-8-option**: nothing changed on screen
- **lesson long-9-option**: nothing changed on screen
- **lesson long-10-option**: nothing changed on screen
- **lesson long-11-option**: nothing changed on screen
- **lesson long-12-option**: nothing changed on screen
- **lesson long-13-option**: nothing changed on screen
- **lesson long-14-option**: nothing changed on screen
- **lesson long-15-option**: nothing changed on screen
- **lesson long-16-option**: nothing changed on screen
- **lesson long-17-option**: nothing changed on screen
- **lesson long-18-option**: nothing changed on screen
- **lesson long-19-option**: nothing changed on screen
- **lesson long-20-option**: nothing changed on screen
- **lesson long-21-option**: nothing changed on screen
- **lesson long-22-option**: nothing changed on screen
- **lesson long-23-option**: nothing changed on screen
- **lesson long-24-option**: nothing changed on screen
- **lesson long-25-option**: nothing changed on screen
- **lesson long-26-option**: nothing changed on screen
- **lesson long-27-option**: nothing changed on screen
- **lesson long-28-option**: nothing changed on screen
- **lesson long-29-option**: nothing changed on screen
- **lesson long-30-option**: nothing changed on screen
- **lesson long-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)
- **coldlesson cl-1-learn**: slow switch 2500 ms
- **coldlesson cl-2-learn**: slow switch 2000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 2333 | 2333 |  / 1234 | ⚠ slow switch 2333 ms |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 267 | 631 / 141 | ok |
| lesson | lesson-coach-0-continue | tap  | 6x | 1467 | None | 0 | 1225 /  | ⚠ slow first reaction 1467 ms; nothing changed on screen |
| lesson | lesson-coach-1-continue | tap  | 6x | 2000 | None | 0 | 1895 /  | ⚠ slow first reaction 2000 ms; nothing changed on screen |
| lesson | lesson-coach-2-continue | tap  | 6x | 1567 | None | 0 | 1236 /  | ⚠ slow first reaction 1567 ms; nothing changed on screen |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 1375 /  | ok |
| lesson | lesson-open | tap  | 6x | 0 | 367 | 433 |  / 828 | ok |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,732.5 -> #/learn/c/arbain/h1/0 |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | 167 | 267 |  /  | ok |
| lesson | lesson-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-3-green-button | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| lesson | lesson-4-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-5-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | lesson-6-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-7-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | lesson-8-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-8-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | lesson-8-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-8-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | lesson-9-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-10-green-button | tap  | 6x | 0 | 267 | 433 |  / 1183 | ok |
| lesson | lesson-11-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-11-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-report-send | tap  | 6x | 0 | 0 | 833 |  /  | ok |
| lesson | lesson-11-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-12-option | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | lesson-13-sheet-continue | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| lesson | lesson-14-any-green | tap  | 6x | 0 | None | 367 |  /  | ok |
| lesson | lesson-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 1333 | 1172 / 691 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 67 | 1255 / 608 | ⚠ dark flash at +0 ms |
| lesson | long-1-option | tap  | 6x | None | None | 0 | 2880 /  | ⚠ nothing changed on screen |
| lesson | long-2-option | tap  | 6x | None | None | 0 | 4553 /  | ⚠ nothing changed on screen |
| lesson | long-3-option | tap  | 6x | None | None | 0 | 1333 /  | ⚠ nothing changed on screen |
| lesson | long-4-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-option | tap  | 6x | None | None | 0 | 5936 /  | ⚠ nothing changed on screen |
| lesson | long-6-option | tap  | 6x | None | None | 0 | 6371 /  | ⚠ nothing changed on screen |
| lesson | long-7-option | tap  | 6x | None | None | 0 | 12011 /  | ⚠ nothing changed on screen |
| lesson | long-8-option | tap  | 6x | None | None | 0 | 9219 /  | ⚠ nothing changed on screen |
| lesson | long-9-option | tap  | 6x | None | None | 0 | 13207 /  | ⚠ nothing changed on screen |
| lesson | long-10-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-11-option | tap  | 6x | None | None | 0 | 1639 /  | ⚠ nothing changed on screen |
| lesson | long-12-option | tap  | 6x | None | None | 0 | 11244 /  | ⚠ nothing changed on screen |
| lesson | long-13-option | tap  | 6x | None | None | 0 | 7768 /  | ⚠ nothing changed on screen |
| lesson | long-14-option | tap  | 6x | None | None | 0 | 5525 /  | ⚠ nothing changed on screen |
| lesson | long-15-option | tap  | 6x | None | None | 0 | 1417 /  | ⚠ nothing changed on screen |
| lesson | long-16-option | tap  | 6x | None | None | 0 | 4898 /  | ⚠ nothing changed on screen |
| lesson | long-17-option | tap  | 6x | None | None | 0 | 1387 /  | ⚠ nothing changed on screen |
| lesson | long-18-option | tap  | 6x | None | None | 0 | 6632 /  | ⚠ nothing changed on screen |
| lesson | long-19-option | tap  | 6x | None | None | 0 | 8031 /  | ⚠ nothing changed on screen |
| lesson | long-20-option | tap  | 6x | None | None | 0 | 4886 /  | ⚠ nothing changed on screen |
| lesson | long-21-option | tap  | 6x | None | None | 0 | 9651 /  | ⚠ nothing changed on screen |
| lesson | long-22-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-23-option | tap  | 6x | None | None | 0 | 977 /  | ⚠ nothing changed on screen |
| lesson | long-24-option | tap  | 6x | None | None | 0 | 3681 /  | ⚠ nothing changed on screen |
| lesson | long-25-option | tap  | 6x | None | None | 0 | 3408 /  | ⚠ nothing changed on screen |
| lesson | long-26-option | tap  | 6x | None | None | 0 | 1493 /  | ⚠ nothing changed on screen |
| lesson | long-27-option | tap  | 6x | None | None | 0 | 10918 /  | ⚠ nothing changed on screen |
| lesson | long-28-option | tap  | 6x | None | None | 0 | 2715 /  | ⚠ nothing changed on screen |
| lesson | long-29-option | tap  | 6x | None | None | 0 | 4281 /  | ⚠ nothing changed on screen |
| lesson | long-30-option | tap  | 6x | None | None | 0 | 8320 /  | ⚠ nothing changed on screen |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | 0 | 767 |  / 270 | ok |
| lesson | long-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
| coldlesson | cl-1-learn | tap  | 6x | 0 | 2500 | 2500 | 687 / 66 | ⚠ slow switch 2500 ms |
| coldlesson | cl-1-open | tap  | 6x | 0 | 0 | 0 |  / 904 | ok |
| coldlesson | cl-1-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/h1/0 (strip sheets/cl-1-open.jpg) |
| coldlesson | cl-2-learn | tap  | 6x | 0 | 2000 | 2300 | 1358 / 88 | ⚠ slow switch 2000 ms |
| coldlesson | cl-2-open | tap  | 6x | 0 | 0 | 0 |  / 698 | ok |
| coldlesson | cl-2-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/h1/0 (strip sheets/cl-2-open.jpg) |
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
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:10
cut 32px: Al-Baqara · 2:11
cut 32px: Al-Baqara · 2:12
cut 32px: Al-Baqara · 2:13
cut 32px: Al-Baqara · 2:14
cut 32px: Al-Baqara · 2:15
cut 32px: Al-Baqara · 2:16
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:32
cut 32px: Al-Baqara · 2:33
cut 32px: Al-Baqara · 2:34
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:36
cut 32px: Al-Baqara · 2:37
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:41
cut 32px: Al-Baqara · 2:42
cut 32px: Al-Baqara · 2:43
cut 32px: Al-Baqara · 2:44
cut 32px: Al-Baqara · 2:45
cut 32px: Al-Baqara · 2:46
cut 32px: Al-Baqara · 2:47
cut 32px: Al-Baqara · 2:48
cut 32px: Al-Baqara · 2:49
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:50
cut 32px: Al-Baqara · 2:51
cut 32px: Al-Baqara · 2:52
cut 32px: Al-Baqara · 2:53
cut 32px: Al-Baqara · 2:54
cut 32px: Al-Baqara · 2:55
cut 32px: Al-Baqara · 2:56
cut 32px: Al-Baqara · 2:57
cut 32px: Al-Baqara · 2:58
cut 32px: Al-Baqara · 2:59
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:60
cut 32px: Al-Baqara · 2:61
cut 32px: Al-Baqara · 2:62
cut 32px: Al-Baqara · 2:63
cut 32px: Al-Baqara · 2:64
cut 32px: Al-Baqara · 2:65
cut 32px: Al-Baqara · 2:66
cut 32px: Al-Baqara · 2:67
cut 32px: Al-Baqara · 2:68
cut 32px: Al-Baqara · 2:69
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:70
cut 32px: Al-Baqara · 2:71
cut 32px: Al-Baqara · 2:72
cut 32px: Al-Baqara · 2:73
cut 32px: Al-Baqara · 2:74
cut 32px: Al-Baqara · 2:75
cut 32px: Al-Baqara · 2:76
cut 32px: Al-Baqara · 2:77
cut 32px: Al-Baqara · 2:78
cut 32px: Al-Baqara · 2:79
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:80
cut 32px: Al-Baqara · 2:81
cut 32px: Al-Baqara · 2:82
cut 32px: Al-Baqara · 2:83
cut 32px: Al-Baqara · 2:84
cut 32px: Al-Baqara · 2:85
cut 32px: Al-Baqara · 2:86
cut 32px: Al-Baqara · 2:87
cut 32px: Al-Baqara · 2:88
cut 32px: Al-Baqara · 2:89
cut 32px: Al-Baqara · 2:9
cut 32px: Al-Baqara · 2:90
```

## Vibrations asked for by the app (25 in dumpsys vibrator_manager)

```
createTime: 12-14 10:34:56.982, startTime: 12-14 10:34:57.000, endTime: 12-14 10:34:57.229, durationMs: 248, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:35:24.282, startTime: 12-14 10:35:24.282, endTime: 12-14 10:35:24.389, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:35:43.597, startTime: 12-14 10:35:43.597, endTime: 12-14 10:35:43.699, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:36:05.810, startTime: 12-14 10:36:05.811, endTime: 12-14 10:36:05.994, durationMs: 185, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:36:50.570, startTime: 12-14 10:36:50.577, endTime: 12-14 10:36:50.697, durationMs: 128, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:37:07.842, startTime: 12-14 10:37:07.843, endTime: 12-14 10:37:07.946, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:38:18.745, startTime: 12-14 10:38:18.792, endTime: 12-14 10:38:18.900, durationMs: 155, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:39:03.922, startTime: 12-14 10:39:03.923, endTime: 12-14 10:39:04.025, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:40:04.688, startTime: 12-14 10:40:04.689, endTime: 12-14 10:40:04.791, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:40:25.425, startTime: 12-14 10:40:25.426, endTime: 12-14 10:40:25.530, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:40:58.176, startTime: 12-14 10:40:58.177, endTime: 12-14 10:40:58.278, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:41:09.722, startTime: 12-14 10:41:09.723, endTime: 12-14 10:41:09.883, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:41:10.430, startTime: 12-14 10:41:10.431, endTime: 12-14 10:41:10.532, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:41:10.655, startTime: 12-14 10:41:10.655, endTime: 12-14 10:41:10.785, durationMs: 130, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:41:21.790, startTime: 12-14 10:41:21.790, endTime: 12-14 10:41:21.892, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:41:32.996, startTime: 12-14 10:41:32.997, endTime: 12-14 10:41:33.099, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:41:44.223, startTime: 12-14 10:41:44.223, endTime: 12-14 10:41:44.324, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:41:55.963, startTime: 12-14 10:41:55.964, endTime: 12-14 10:41:56.064, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:42:07.082, startTime: 12-14 10:42:07.083, endTime: 12-14 10:42:07.184, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:42:18.148, startTime: 12-14 10:42:18.149, endTime: 12-14 10:42:18.253, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:42:29.108, startTime: 12-14 10:42:29.109, endTime: 12-14 10:42:29.214, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:42:40.476, startTime: 12-14 10:42:40.476, endTime: 12-14 10:42:40.603, durationMs: 128, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:43:00.374, startTime: 12-14 10:43:00.374, endTime: 12-14 10:43:00.475, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:05:39.524, startTime: 12-14 11:05:39.524, endTime: 12-14 11:05:39.625, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:06:33.029, startTime: 12-14 11:06:33.029, endTime: 12-14 11:06:33.135, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
