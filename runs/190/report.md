# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (23)

- **path path-open**: blank 192 frames, first at +3733 ms; slow first reaction 3733 ms; slow switch 10133 ms
- **path path-course-guidebook**: blank 22 frames, first at +0 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 15 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 53 frames, first at +2633 ms
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **pathup pu-goals-back**: nothing changed on screen
- **lesson player-start**: slow switch 767 ms
- **lesson path-open-playing**: slow first reaction 700 ms
- **lesson lesson-coach-0-continue**: slow first reaction 2767 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-answers-stay**: FAIL, options above the "Well done!" sheet moved ? px
- **lesson lesson-13-option**: nothing changed on screen
- **lesson long-open**: blank 13 frames, first at +0 ms
- **lesson long-2-option**: nothing changed on screen
- **lesson long-5-scroll-hadith**: nothing changed on screen
- **lesson long-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-5-scroll-options**: nothing changed on screen
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-19-option**: nothing changed on screen
- **lesson long-23-sheet-continue**: slow switch 567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 12x | 3733 | 10133 | 3733 | 8899 / 6973 | ⚠ blank 192 frames, first at +3733 ms; slow first reaction 3733 ms; slow switch 10133 ms |
| path | path-coach-continue | tap  | 12x | 0 | None | 0 | 33430 /  | ok |
| path | path-scroll | swipe  | 12x | 0 | None | 5667 | 46317 / 1 | ok |
| path | path-course-guidebook | tap  | 12x | 0 | 0 | 1433 | 3797 / 2677 | ⚠ blank 22 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 12x | 0 | 0 | 0 | 1002 / 357 | ok |
| path | path-course-picker | route #/learn/courses | 12x | 0 | 0 | 0 | 2141 / 1304 | ok |
| path | path-course-picker-topics-tap | tap  | 12x | 0 | 0 | 0 | 1911 / 1282 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 12x | 0 | 0 | 0 | 1539 / 324 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 12x | 0 | 0 | 2367 |  / 589 | ⚠ blank 15 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 12x | 0 | 0 | 4400 | 1389 / 1 | ⚠ blank 53 frames, first at +2633 ms |
| path | path-memorise-guidebook | tap  | 12x | 0 | 0 | 1433 | 5518 / 517 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 12x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 12x | 0 | 0 | 0 | 2204 / 498 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 12x | 0 | 0 | 0 | 701 / 134 | ok |
| path | path-memorise-start | tap  | 12x | 0 | None | 0 | 2277 /  | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ok: START bubble at 540,1063.5: #/learn -> #/learn; the Start lesson card / step opened |
| path | path-memorise-scroll | swipe  | 12x | 0 | None | 200 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 12x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| pathup | pu-path | tap  | 12x | 0 | 300 | 2633 | 1454 / 270 | ok |
| pathup | pu-no-friend-face-errors | check | | | | | | ok: no friend or face errors in the log (faces need a database update that is not live) |
| pathup | pu-goals | tap  | 12x | 0 | 0 | 833 | 1805 / 1 | ok |
| pathup | pu-return-to-path | tap  | 12x | 0 | 0 | 0 | 1868 / 1 | ok |
| pathup | pu-goals-back | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| pathup | pu-goals-focus | tap  | 12x | 0 | 0 | 0 | 1797 / 59 | ok |
| lesson | player-start | hook qa:play | 12x | 0 | 767 | 767 |  / 10760 | ⚠ slow switch 767 ms |
| lesson | lesson-clear0-toast-0 | tap  | 12x | 0 | 0 | 0 | 12858 /  | ok |
| lesson | path-open-playing | tap  | 12x | 700 | None | 700 | 1806 / 1 | ⚠ slow first reaction 700 ms |
| lesson | lesson-coach-0-continue | tap  | 12x | 2767 | None | 0 | 2606 /  | ⚠ slow first reaction 2767 ms; nothing changed on screen |
| lesson | lesson-coach-1-continue | tap  | 12x | 0 | None | 0 | 3580 /  | ok |
| lesson | lesson-coach-2-continue | tap  | 12x | 0 | None | 0 | 2617 /  | ok |
| lesson | lesson-open | tap  | 12x | 0 | 0 | 700 |  / 1497 | ok |
| lesson | lesson-start-bubble-opens | check | | | | | | ok: START bubble tap at 540,732.5 -> #/learn/c/arbain/a1/0 |
| lesson | lesson-1-intro-continue | tap  | 12x | 0 | None | 367 |  /  | ok |
| lesson | lesson-2-any-green | tap  | 12x | 0 | None | 333 |  /  | ok |
| lesson | lesson-3-option | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 12x | 0 | None | 333 |  /  | ok |
| lesson | lesson-5-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-6-green-button | tap  | 12x | 0 | None | 100 |  / 1540 | ok |
| lesson | lesson-7-report | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-7-report-reason | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-7-report-send | tap  | 12x | 0 | None | 1000 |  /  | ok |
| lesson | lesson-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-8-option | tap  | 12x | 0 | None | 367 |  /  | ok |
| lesson | lesson-9-sheet-continue | tap  | 12x | 0 | 200 | 300 |  /  | ok |
| lesson | lesson-10-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-green-button | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done!" sheet moved ? px |
| lesson | lesson-12-sheet-continue | tap  | 12x | 0 | 500 | 667 |  /  | ok |
| lesson | lesson-13-option | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-14-green-button | tap  | 12x | 0 | None | 400 |  /  | ok |
| lesson | lesson-15-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-green-button | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 12x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 12x | 0 | 0 | 2033 | 1657 / 853 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 12x | 0 | 0 | 533 | 2003 / 618 | ⚠ blank 13 frames, first at +0 ms |
| lesson | long-1-intro-continue | tap  | 12x | 0 | None | 333 |  /  | ok |
| lesson | long-2-option | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-3-green-button | tap  | 12x | 0 | None | 433 |  /  | ok |
| lesson | long-4-any-green | tap  | 12x | 0 | None | 600 |  /  | ok |
| lesson | long-5-scroll-hadith | swipe  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-5-scroll-options | swipe  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-6-option | tap  | 12x | 0 | None | 1300 |  /  | ok |
| lesson | long-7-green-button | tap  | 12x | 0 | None | 433 |  /  | ok |
| lesson | long-8-report | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-8-report-reason | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-send | tap  | 12x | 0 | None | 433 |  /  | ok |
| lesson | long-8-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-9-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-10-sheet-continue | tap  | 12x | 0 | 100 | 500 |  /  | ok |
| lesson | long-11-option | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-option | tap  | 12x | 0 | 0 | 133 |  /  | ok |
| lesson | long-13-green-button | tap  | 12x | 0 | None | 667 |  /  | ok |
| lesson | long-14-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-15-green-button | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-16-sheet-continue | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| lesson | long-17-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-18-green-button | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-19-option | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-20-green-button | tap  | 12x | 0 | 0 | 367 |  /  | ok |
| lesson | long-21-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-22-green-button | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-23-sheet-continue | tap  | 12x | 0 | 567 | 633 |  /  | ⚠ slow switch 567 ms |
| lesson | long-24-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-25-green-button | tap  | 12x | 0 | None | 67 |  /  | ok |
| lesson | long-26-sheet-continue | tap  | 12x | 0 | 300 | 800 |  /  | ok |
| lesson | long-27-option | tap  | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-28-green-button | tap  | 12x | 0 | None | 167 |  /  | ok |
| lesson | long-29-sheet-continue | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| lesson | long-30-option | tap  | 12x | 0 | None | 1100 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 12x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 12x | 0 | 0 | 1400 | 1655 / 754 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
cut 32px: Al-Baqara · 2:1 · loading…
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
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:86
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-14 07:38:57.622, startTime: 12-14 07:38:57.623, endTime: 12-14 07:38:57.723, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:39:51.756, startTime: 12-14 07:39:51.756, endTime: 12-14 07:39:51.862, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:40:32.089, startTime: 12-14 07:40:32.089, endTime: 12-14 07:40:32.191, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:40:52.803, startTime: 12-14 07:40:52.803, endTime: 12-14 07:40:52.909, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:07.620, startTime: 12-14 07:41:07.621, endTime: 12-14 07:41:07.722, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:38.287, startTime: 12-14 07:41:38.288, endTime: 12-14 07:41:38.391, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:41:52.834, startTime: 12-14 07:41:52.835, endTime: 12-14 07:41:52.936, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:08.888, startTime: 12-14 07:42:08.889, endTime: 12-14 07:42:09.049, durationMs: 162, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:09.749, startTime: 12-14 07:42:09.753, endTime: 12-14 07:42:09.853, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:10.053, startTime: 12-14 07:42:10.054, endTime: 12-14 07:42:10.154, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:24.261, startTime: 12-14 07:42:24.261, endTime: 12-14 07:42:24.364, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:38.837, startTime: 12-14 07:42:38.837, endTime: 12-14 07:42:38.939, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:42:56.260, startTime: 12-14 07:42:56.261, endTime: 12-14 07:42:56.365, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:43:11.314, startTime: 12-14 07:43:11.314, endTime: 12-14 07:43:11.416, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:43:26.166, startTime: 12-14 07:43:26.167, endTime: 12-14 07:43:26.268, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:43:38.299, startTime: 12-14 07:43:38.300, endTime: 12-14 07:43:38.401, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:43:51.523, startTime: 12-14 07:43:51.524, endTime: 12-14 07:43:51.625, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:44:05.592, startTime: 12-14 07:44:05.593, endTime: 12-14 07:44:05.696, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:44:55.402, startTime: 12-14 07:44:55.402, endTime: 12-14 07:44:55.504, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:45:12.502, startTime: 12-14 07:45:12.502, endTime: 12-14 07:45:12.603, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:45:27.454, startTime: 12-14 07:45:27.458, endTime: 12-14 07:45:27.561, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:45:52.947, startTime: 12-14 07:45:52.947, endTime: 12-14 07:45:53.048, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:46:28.382, startTime: 12-14 07:46:28.382, endTime: 12-14 07:46:28.483, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:47:09.508, startTime: 12-14 07:47:09.509, endTime: 12-14 07:47:09.610, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:47:22.387, startTime: 12-14 07:47:22.387, endTime: 12-14 07:47:22.488, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:48:16.374, startTime: 12-14 07:48:16.374, endTime: 12-14 07:48:16.475, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:48:38.423, startTime: 12-14 07:48:38.424, endTime: 12-14 07:48:38.528, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:48:56.134, startTime: 12-14 07:48:56.134, endTime: 12-14 07:48:56.237, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:49:16.601, startTime: 12-14 07:49:16.601, endTime: 12-14 07:49:16.703, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:49:41.432, startTime: 12-14 07:49:41.433, endTime: 12-14 07:49:41.534, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:50:00.189, startTime: 12-14 07:50:00.190, endTime: 12-14 07:50:00.290, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:50:19.280, startTime: 12-14 07:50:19.280, endTime: 12-14 07:50:19.380, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:50:32.013, startTime: 12-14 07:50:32.014, endTime: 12-14 07:50:32.139, durationMs: 126, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:51:37.163, startTime: 12-14 07:51:37.164, endTime: 12-14 07:51:37.268, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:51:52.043, startTime: 12-14 07:51:52.043, endTime: 12-14 07:51:52.252, durationMs: 209, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:52:08.409, startTime: 12-14 07:52:08.409, endTime: 12-14 07:52:08.512, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:52:21.427, startTime: 12-14 07:52:21.427, endTime: 12-14 07:52:21.529, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:52:38.888, startTime: 12-14 07:52:38.889, endTime: 12-14 07:52:38.994, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:52:57.143, startTime: 12-14 07:52:57.144, endTime: 12-14 07:52:57.254, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:55:36.413, startTime: 12-14 07:55:36.413, endTime: 12-14 07:55:36.514, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
