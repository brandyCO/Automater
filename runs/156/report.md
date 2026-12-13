# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **lesson player-start**: slow switch 6100 ms
- **lesson path-open-playing**: slow first reaction 10433 ms
- **lesson path-open-again-0**: nothing changed on screen
- **lesson lesson-coach-0-continue**: slow first reaction 2333 ms; nothing changed on screen
- **lesson lesson-coach-1-continue**: slow first reaction 3033 ms; nothing changed on screen
- **lesson lesson-open**: slow first reaction 1167 ms; slow switch 1167 ms
- **lesson lesson-3-option**: recording unreadable
- **lesson lesson-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **lesson lesson-13-option**: recording unreadable
- **lesson long-open**: blank 9 frames, first at +0 ms
- **lesson long-2-option**: recording unreadable
- **lesson long-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson long-5-scroll-options**: recording unreadable
- **lesson long-5-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-20-option**: slow first reaction 1233 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 6100 | 3033 |  / 5261 | ⚠ slow switch 6100 ms |
| lesson | path-open-playing | tap  | 6x | 10433 | None | 0 | 7924 / 189 | ⚠ slow first reaction 10433 ms |
| lesson | path-open-again-0 | tap  | 6x | None | None | 0 | 2007 /  | ⚠ nothing changed on screen |
| lesson | lesson-coach-0-continue | tap  | 6x | 2333 | None | 0 | 2056 /  | ⚠ slow first reaction 2333 ms; nothing changed on screen |
| lesson | lesson-coach-1-continue | tap  | 6x | 3033 | None | 0 | 2207 /  | ⚠ slow first reaction 3033 ms; nothing changed on screen |
| lesson | lesson-coach-2-continue | tap  | 6x | 0 | None | 0 | 1833 /  | ok |
| lesson | lesson-coach-3-continue | tap  | 6x | 0 | None | 0 | 2878 /  | ok |
| lesson | lesson-open | tap  | 6x | 1167 | 1167 | 1167 | 1004 / 894 | ⚠ slow first reaction 1167 ms; slow switch 1167 ms |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,739.5 -> #/learn/c/arbain/a1/0 |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | lesson-2-any-green | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | lesson-3-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 533 |  /  | ok |
| lesson | lesson-5-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-send | tap  | 6x | 0 | None | 967 |  /  | ok |
| lesson | lesson-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-9-sheet-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | lesson-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | lesson-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| lesson | lesson-12-sheet-continue | tap  | 6x | 0 | 200 | 400 |  /  | ok |
| lesson | lesson-13-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-14-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | lesson-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 1367 | 1528 / 513 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 300 | 1225 / 386 | ⚠ blank 9 frames, first at +0 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | long-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-3-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | long-4-any-green | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | long-5-scroll-hadith | swipe  | 6x | 0 | None | 867 |  /  | ok |
| lesson | long-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | long-5-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-5-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | long-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | 67 | 333 |  / 1110 | ok |
| lesson | long-8-report | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-8-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-8-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-send | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| lesson | long-8-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-9-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-10-sheet-continue | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-option | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| lesson | long-13-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-15-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-16-sheet-continue | tap  | 6x | 0 | 233 | 467 |  /  | ok |
| lesson | long-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-18-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-19-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-20-option | tap  | 6x | 1233 | None | 1233 |  /  | ⚠ slow first reaction 1233 ms |
| lesson | long-21-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-22-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-23-option | tap  | 6x | 0 | None | 967 |  /  | ok |
| lesson | long-24-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | long-25-sheet-continue | tap  | 6x | 0 | 0 | 233 |  /  | ok |
| lesson | long-26-option | tap  | 6x | 0 | None | 933 |  /  | ok |
| lesson | long-27-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-28-sheet-continue | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| lesson | long-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-30-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1267 | 2025 / 678 | ok |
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
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:34
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:74
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-13 01:43:53.021, startTime: 12-13 01:43:53.023, endTime: 12-13 01:43:53.124, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:44:30.723, startTime: 12-13 01:44:30.723, endTime: 12-13 01:44:30.826, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:44:41.730, startTime: 12-13 01:44:41.731, endTime: 12-13 01:44:41.832, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:44:52.924, startTime: 12-13 01:44:52.924, endTime: 12-13 01:44:53.026, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:45:16.254, startTime: 12-13 01:45:16.255, endTime: 12-13 01:45:16.357, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:45:27.341, startTime: 12-13 01:45:27.341, endTime: 12-13 01:45:27.444, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:45:39.863, startTime: 12-13 01:45:39.864, endTime: 12-13 01:45:39.966, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:45:50.974, startTime: 12-13 01:45:50.974, endTime: 12-13 01:45:51.075, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:46:02.961, startTime: 12-13 01:46:02.961, endTime: 12-13 01:46:03.062, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:46:16.719, startTime: 12-13 01:46:16.720, endTime: 12-13 01:46:16.821, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:46:32.421, startTime: 12-13 01:46:32.421, endTime: 12-13 01:46:32.522, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:46:43.765, startTime: 12-13 01:46:43.765, endTime: 12-13 01:46:43.872, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:46:54.524, startTime: 12-13 01:46:54.524, endTime: 12-13 01:46:54.625, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:47:05.911, startTime: 12-13 01:47:05.912, endTime: 12-13 01:47:06.013, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:47:17.501, startTime: 12-13 01:47:17.501, endTime: 12-13 01:47:17.602, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:47:41.326, startTime: 12-13 01:47:41.326, endTime: 12-13 01:47:41.427, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:47:52.701, startTime: 12-13 01:47:52.701, endTime: 12-13 01:47:52.803, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:48:04.070, startTime: 12-13 01:48:04.071, endTime: 12-13 01:48:04.172, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:49:08.841, startTime: 12-13 01:49:08.841, endTime: 12-13 01:49:08.947, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:49:31.963, startTime: 12-13 01:49:31.964, endTime: 12-13 01:49:32.064, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:49:55.603, startTime: 12-13 01:49:55.603, endTime: 12-13 01:49:55.703, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:50:07.257, startTime: 12-13 01:50:07.258, endTime: 12-13 01:50:07.359, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:50:48.137, startTime: 12-13 01:50:48.138, endTime: 12-13 01:50:48.238, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:51:01.196, startTime: 12-13 01:51:01.196, endTime: 12-13 01:51:01.356, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:51:02.118, startTime: 12-13 01:51:02.120, endTime: 12-13 01:51:02.208, durationMs: 91, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:51:02.208, startTime: 12-13 01:51:02.209, endTime: 12-13 01:51:02.310, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:51:16.237, startTime: 12-13 01:51:16.238, endTime: 12-13 01:51:16.339, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:51:28.027, startTime: 12-13 01:51:28.027, endTime: 12-13 01:51:28.128, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:51:40.667, startTime: 12-13 01:51:40.668, endTime: 12-13 01:51:40.769, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:51:54.396, startTime: 12-13 01:51:54.397, endTime: 12-13 01:51:54.497, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:52:07.417, startTime: 12-13 01:52:07.417, endTime: 12-13 01:52:07.524, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:52:18.885, startTime: 12-13 01:52:18.886, endTime: 12-13 01:52:18.987, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:53:06.948, startTime: 12-13 01:53:06.948, endTime: 12-13 01:53:07.050, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:53:17.740, startTime: 12-13 01:53:17.740, endTime: 12-13 01:53:17.840, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:53:28.634, startTime: 12-13 01:53:28.635, endTime: 12-13 01:53:28.746, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:53:40.446, startTime: 12-13 01:53:40.447, endTime: 12-13 01:53:40.561, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:53:52.499, startTime: 12-13 01:53:52.500, endTime: 12-13 01:53:52.619, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:54:04.878, startTime: 12-13 01:54:04.879, endTime: 12-13 01:54:04.981, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:54:17.671, startTime: 12-13 01:54:17.671, endTime: 12-13 01:54:17.772, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 01:54:30.965, startTime: 12-13 01:54:30.966, endTime: 12-13 01:54:31.069, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
