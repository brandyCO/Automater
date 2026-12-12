# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (29)

- **lesson player-start**: slow switch 29000 ms
- **lesson path-open-playing**: slow first reaction 1033 ms
- **lesson lesson-coach-0-continue**: slow first reaction 2400 ms; nothing changed on screen
- **lesson lesson-coach-1-continue**: slow first reaction 2733 ms; nothing changed on screen
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-1-option**: nothing changed on screen
- **lesson lesson-2-option**: nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-4-option**: nothing changed on screen
- **lesson lesson-5-option**: nothing changed on screen
- **lesson lesson-6-option**: nothing changed on screen
- **lesson lesson-7-option**: nothing changed on screen
- **lesson lesson-8-option**: nothing changed on screen
- **lesson lesson-9-option**: nothing changed on screen
- **lesson lesson-10-option**: nothing changed on screen
- **lesson lesson-11-option**: nothing changed on screen
- **lesson lesson-12-option**: nothing changed on screen
- **lesson lesson-13-option**: nothing changed on screen
- **lesson lesson-14-option**: nothing changed on screen
- **lesson lesson-15-option**: nothing changed on screen
- **lesson lesson-16-option**: nothing changed on screen
- **lesson lesson-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)
- **lesson long-open**: blank 69 frames, first at +267 ms
- **lesson long-4-scroll-hadith**: nothing changed on screen
- **lesson long-4-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson long-4-scroll-options**: nothing changed on screen
- **lesson long-4-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-22-option**: slow first reaction 1200 ms
- **lesson long-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 29000 | 2967 |  / 85 | ⚠ slow switch 29000 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  / 12420 | ok |
| lesson | lesson-clear0-x-1 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | path-open-playing | tap  | 6x | 1033 | None | 1133 | 2278 / 302 | ⚠ slow first reaction 1033 ms |
| lesson | lesson-coach-0-continue | tap  | 6x | 2400 | None | 0 | 2433 /  | ⚠ slow first reaction 2400 ms; nothing changed on screen |
| lesson | lesson-coach-1-continue | tap  | 6x | 2733 | None | 0 | 3229 /  | ⚠ slow first reaction 2733 ms; nothing changed on screen |
| lesson | lesson-coach-2-continue | tap  | 6x | 0 | None | 0 | 2704 /  | ok |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 1537 /  | ok |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 10921 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-option | tap  | 6x | None | None | 0 | 1923 /  | ⚠ nothing changed on screen |
| lesson | lesson-2-option | tap  | 6x | None | None | 0 | 15027 /  | ⚠ nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 5393 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-option | tap  | 6x | None | None | 0 | 13430 /  | ⚠ nothing changed on screen |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 5647 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-option | tap  | 6x | None | None | 0 | 10434 /  | ⚠ nothing changed on screen |
| lesson | lesson-7-option | tap  | 6x | None | None | 0 | 10156 /  | ⚠ nothing changed on screen |
| lesson | lesson-8-option | tap  | 6x | None | None | 0 | 8069 /  | ⚠ nothing changed on screen |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 | 8437 /  | ⚠ nothing changed on screen |
| lesson | lesson-10-option | tap  | 6x | None | None | 0 | 12108 /  | ⚠ nothing changed on screen |
| lesson | lesson-11-option | tap  | 6x | None | None | 0 | 5322 /  | ⚠ nothing changed on screen |
| lesson | lesson-12-option | tap  | 6x | None | None | 0 | 6580 /  | ⚠ nothing changed on screen |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 | 12459 /  | ⚠ nothing changed on screen |
| lesson | lesson-14-option | tap  | 6x | None | None | 0 | 12066 /  | ⚠ nothing changed on screen |
| lesson | lesson-15-option | tap  | 6x | None | None | 0 | 10454 /  | ⚠ nothing changed on screen |
| lesson | lesson-16-option | tap  | 6x | None | None | 0 | 2306 /  | ⚠ nothing changed on screen |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 2867 |  / 1334 | ok |
| lesson | lesson-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 100 | 2567 |  / 1164 | ⚠ blank 69 frames, first at +267 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-2-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | long-3-any-green | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | long-4-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-4-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | long-4-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-4-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | long-5-option | tap  | 6x | 0 | None | 1300 |  /  | ok |
| lesson | long-6-green-button | tap  | 6x | 0 | 200 | 633 |  / 1736 | ok |
| lesson | long-7-report | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-report-send | tap  | 6x | 0 | 0 | 533 |  /  | ok |
| lesson | long-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-9-sheet-continue | tap  | 6x | 0 | 0 | 200 |  /  | ok |
| lesson | long-10-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| lesson | long-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-14-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ok: options above the "Well done" sheet moved 0 px |
| lesson | long-15-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-17-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-18-sheet-continue | tap  | 6x | 0 | 0 | 200 |  /  | ok |
| lesson | long-19-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-20-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-21-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-22-option | tap  | 6x | 1200 | None | 1200 |  /  | ⚠ slow first reaction 1200 ms |
| lesson | long-23-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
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
cut 32px: Al-Baqara · 2:28
cut 32px: Al-Baqara · 2:29
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:30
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
```

## Vibrations asked for by the app (31 in dumpsys vibrator_manager)

```
createTime: 12-12 18:47:15.458, startTime: 12-12 18:47:15.470, endTime: 12-12 18:47:15.661, durationMs: 203, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 18:49:02.455, startTime: 12-12 18:49:02.473, endTime: 12-12 18:49:02.578, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 18:53:34.970, startTime: 12-12 18:53:34.978, endTime: 12-12 18:53:35.079, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 18:54:32.253, startTime: 12-12 18:54:32.281, endTime: 12-12 18:54:32.383, durationMs: 129, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 18:55:41.933, startTime: 12-12 18:55:41.933, endTime: 12-12 18:55:42.046, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 18:56:41.419, startTime: 12-12 18:56:41.420, endTime: 12-12 18:56:41.520, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:12:09.656, startTime: 12-12 19:12:09.657, endTime: 12-12 19:12:09.758, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:12:28.887, startTime: 12-12 19:12:28.888, endTime: 12-12 19:12:28.992, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:12:42.894, startTime: 12-12 19:12:42.895, endTime: 12-12 19:12:42.994, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:13:43.691, startTime: 12-12 19:13:43.692, endTime: 12-12 19:13:43.794, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:14:04.340, startTime: 12-12 19:14:04.344, endTime: 12-12 19:14:04.511, durationMs: 170, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:14:05.566, startTime: 12-12 19:14:05.566, endTime: 12-12 19:14:05.667, durationMs: 101, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:14:05.666, startTime: 12-12 19:14:05.667, endTime: 12-12 19:14:05.767, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:14:25.790, startTime: 12-12 19:14:25.790, endTime: 12-12 19:14:25.891, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:14:41.111, startTime: 12-12 19:14:41.111, endTime: 12-12 19:14:41.215, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:15:06.493, startTime: 12-12 19:15:06.493, endTime: 12-12 19:15:06.596, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:15:29.290, startTime: 12-12 19:15:29.290, endTime: 12-12 19:15:29.389, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:15:49.690, startTime: 12-12 19:15:49.690, endTime: 12-12 19:15:49.791, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:16:02.120, startTime: 12-12 19:16:02.120, endTime: 12-12 19:16:02.222, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:17:18.061, startTime: 12-12 19:17:18.062, endTime: 12-12 19:17:18.162, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:17:36.335, startTime: 12-12 19:17:36.336, endTime: 12-12 19:17:36.440, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:17:54.974, startTime: 12-12 19:17:54.976, endTime: 12-12 19:17:55.078, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:18:18.090, startTime: 12-12 19:18:18.091, endTime: 12-12 19:18:18.191, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:18:38.559, startTime: 12-12 19:18:38.560, endTime: 12-12 19:18:38.661, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:18:56.610, startTime: 12-12 19:18:56.610, endTime: 12-12 19:18:56.711, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:19:18.156, startTime: 12-12 19:19:18.156, endTime: 12-12 19:19:18.257, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:19:30.878, startTime: 12-12 19:19:30.879, endTime: 12-12 19:19:30.980, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:19:44.656, startTime: 12-12 19:19:44.656, endTime: 12-12 19:19:44.757, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:20:39.978, startTime: 12-12 19:20:39.978, endTime: 12-12 19:20:40.079, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:21:00.180, startTime: 12-12 19:21:00.181, endTime: 12-12 19:21:00.285, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 19:21:22.354, startTime: 12-12 19:21:22.355, endTime: 12-12 19:21:22.457, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
