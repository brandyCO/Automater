# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (24)

- **path path-open**: slow switch 1767 ms
- **path path-course-guidebook**: blank 9 frames, first at +0 ms
- **path path-course-picker-topics-tap**: blank 14 frames, first at +0 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 9 frames, first at +67 ms
- **path path-memorise-guidebook**: blank 2 frames, first at +0 ms
- **path path-memorise-picker-no-topics**: FAIL, Memorise shows a Topics row
- **path path-memorise-start-bubble-opens**: FAIL, START bubble at 540,736.5: #/learn -> #/learn; nothing opened
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **coins co-path**: nothing changed on screen
- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn
- **coins co-newunit**: slow first reaction 167 ms; slow switch 1900 ms
- **lesson player-start**: slow switch 700 ms
- **lesson path-open-playing**: nothing changed on screen
- **lesson lesson-start-bubble-opens**: FAIL, START bubble tap at 540,856.5 -> #/learn
- lesson lesson-open-card: could not find ['LESSON', 'Lesson'] on screen
- **lesson long-2-scroll-hadith**: nothing changed on screen
- **lesson long-2-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson long-2-scroll-options**: nothing changed on screen
- **lesson long-2-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-11-option**: nothing changed on screen
- **lesson long-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 6x | 0 | 1767 | 2200 | 961 / 130 | ⚠ slow switch 1767 ms |
| path | path-coach-continue | tap  | 6x | 0 | None | 0 | 1946 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | None | 4967 |  /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 700 | 1567 / 896 | ⚠ blank 9 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 625 / 169 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1356 / 489 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 467 | 867 | 1699 / 1230 | ⚠ blank 14 frames, first at +0 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 1023 / 129 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 667 |  / 485 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 0 | 367 | 576 / 68 | ⚠ blank 9 frames, first at +67 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 500 | 1617 / 747 | ⚠ blank 2 frames, first at +0 ms |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 501 / 148 | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1149 / 457 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ⚠ FAIL: Memorise shows a Topics row |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 627 / 176 | ok |
| path | path-memorise-start | tap  | 6x | 0 | None | 0 |  / 218 | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ⚠ FAIL: START bubble at 540,736.5: #/learn -> #/learn; nothing opened |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 4500 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| coins | co-path | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-start-bubble | tap  | 6x | 0 | None | 0 |  / 316 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,730.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{7660f9e u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 6x | 0 | None | 267 |  / 295 | ok |
| coins | co-popover-start | tap  | 6x | 0 | None | 900 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 6x | 0 | 0 | 0 | 1148 / 36 | ok |
| coins | co-live | tap  | 6x | 0 | 0 | 1167 | 1559 / 1 | ok |
| coins | co-a11y-nodes | check | | | | | | ok: 16 named nodes, 15 clickable (a11y-path.xml) |
| coins | co-scroll-down | swipe  | 6x | 0 | None | 700 |  /  | ok |
| coins | co-scroll-down-2 | swipe  | 6x | 0 | None | 367 |  /  | ok |
| coins | co-scroll-up | swipe  | 6x | 0 | None | 467 |  /  | ok |
| coins | co-scroll-up-2 | swipe  | 6x | 0 | None | 333 |  /  | ok |
| coins | co-goals-2 | tap  | 6x | None | None | 0 | 918 / 1 | ok |
| coins | co-newunit | tap  | 6x | 167 | 1900 | 3500 | 1121 / 1 | ⚠ slow first reaction 167 ms; slow switch 1900 ms |
| coins | co-newunit-popover | check | | | | | | ok: Start popover at 540,858 |
| lesson | player-start | hook qa:play | 6x | 0 | 700 | 700 | 16192 / 14130 | ⚠ slow switch 700 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 | 3668 /  | ok |
| lesson | path-open-playing | tap  | 6x | None | None | 0 | 4376 /  | ⚠ nothing changed on screen |
| lesson | lesson-open | tap  | 6x | 0 | None | 200 | 5946 / 238 | ok |
| lesson | lesson-start-bubble-opens | check | | | | | | ⚠ FAIL: START bubble tap at 540,856.5 -> #/learn |
| lesson | lesson-open-coin | tap  | 6x | 0 | None | 1067 | 6032 /  | ok |
| lesson | lesson-open-card | not found on screen: LESSON, Lesson | | | | | | ⚠ |
| lesson | long-open | route #/learn/c/arbain/h1/0 | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 533 |  /  | ok |
| lesson | long-2-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-2-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | long-2-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-2-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | long-3-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-4-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-5-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-5-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-5-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-5-report-send | tap  | 6x | 0 | None | 600 |  /  | ok |
| lesson | long-5-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | 267 | 367 |  /  | ok |
| lesson | long-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-9-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-10-sheet-continue | tap  | 6x | 0 | 267 | 467 |  /  | ok |
| lesson | long-11-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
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
cut 114px: Deeds are by intentions
cut 114px: Islam, Iman and Ihsan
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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (20 in dumpsys vibrator_manager)

```
createTime: 12-24 08:50:28.870, startTime: 12-24 08:50:28.873, endTime: 12-24 08:50:28.987, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:53:15.158, startTime: 12-24 08:53:15.159, endTime: 12-24 08:53:15.285, durationMs: 127, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:53:48.776, startTime: 12-24 08:53:48.776, endTime: 12-24 08:53:48.879, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:56:38.907, startTime: 12-24 08:56:38.908, endTime: 12-24 08:56:39.049, durationMs: 142, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:58:03.218, startTime: 12-24 08:58:03.220, endTime: 12-24 08:58:03.339, durationMs: 120, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:55.192, startTime: 12-24 09:03:55.193, endTime: 12-24 09:03:55.294, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:58.872, startTime: 12-24 09:05:58.873, endTime: 12-24 09:05:58.974, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:06:56.024, startTime: 12-24 09:06:56.043, endTime: 12-24 09:06:56.159, durationMs: 135, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:11:37.158, startTime: 12-24 09:11:37.161, endTime: 12-24 09:11:37.265, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:16:02.001, startTime: 12-24 09:16:02.004, endTime: 12-24 09:16:02.107, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:16:32.872, startTime: 12-24 09:16:32.873, endTime: 12-24 09:16:32.974, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:21:03.378, startTime: 12-24 09:21:03.378, endTime: 12-24 09:21:03.482, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:25:47.645, startTime: 12-24 09:25:47.645, endTime: 12-24 09:25:47.745, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:28:04.509, startTime: 12-24 09:28:04.510, endTime: 12-24 09:28:04.614, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:29:53.651, startTime: 12-24 09:29:53.651, endTime: 12-24 09:29:53.757, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:33:04.817, startTime: 12-24 09:33:04.818, endTime: 12-24 09:33:04.920, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:34:13.900, startTime: 12-24 09:34:13.900, endTime: 12-24 09:34:14.001, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:35:34.377, startTime: 12-24 09:35:34.377, endTime: 12-24 09:35:34.480, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:38:47.670, startTime: 12-24 09:38:47.670, endTime: 12-24 09:38:47.771, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:41:46.491, startTime: 12-24 09:41:46.491, endTime: 12-24 09:41:46.593, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
