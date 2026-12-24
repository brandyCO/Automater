# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (24)

- **path path-open**: slow switch 2567 ms
- **path path-course-guidebook**: blank 9 frames, first at +0 ms
- **path path-course-picker**: blank 2 frames, first at +0 ms
- **path path-course-picker-topics-tap**: blank 17 frames, first at +0 ms; slow switch 567 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise-guidebook**: blank 11 frames, first at +0 ms
- **path path-memorise-picker-no-topics**: FAIL, Memorise shows a Topics row
- **path path-memorise-start-bubble-opens**: FAIL, START bubble at 540,733.5: #/learn -> #/learn; nothing opened
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **coins co-path**: nothing changed on screen
- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn
- **coins co-live**: slow first reaction 467 ms
- **lesson path-open-playing**: nothing changed on screen
- **lesson lesson-start-bubble-opens**: FAIL, START bubble tap at 540,857.5 -> #/learn
- lesson lesson-open-card: could not find ['LESSON', 'Lesson'] on screen
- **lesson long-open**: nothing changed on screen
- **lesson long-2-scroll-hadith**: nothing changed on screen
- **lesson long-2-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson long-2-scroll-options**: nothing changed on screen
- **lesson long-2-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-7-green-button**: slow switch 567 ms
- **lesson long-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 6x | 0 | 2567 | 2567 | 2467 / 216 | ⚠ slow switch 2567 ms |
| path | path-coach-continue | tap  | 6x | 0 | None | 0 | 1669 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | None | 5200 |  /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 767 | 1835 / 862 | ⚠ blank 9 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 529 / 170 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 67 | 1312 / 745 | ⚠ blank 2 frames, first at +0 ms |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 567 | 967 | 1354 / 863 | ⚠ blank 17 frames, first at +0 ms; slow switch 567 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 661 / 175 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 500 |  / 261 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 500 | 833 | 698 / 1 | ok |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 567 | 1421 / 836 | ⚠ blank 11 frames, first at +0 ms |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 521 / 133 | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1074 / 402 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ⚠ FAIL: Memorise shows a Topics row |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 513 / 140 | ok |
| path | path-memorise-start | tap  | 6x | 0 | None | 0 |  / 342 | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ⚠ FAIL: START bubble at 540,733.5: #/learn -> #/learn; nothing opened |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 4667 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| coins | co-path | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-start-bubble | tap  | 6x | 0 | None | 0 |  / 101 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,744.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{66742d3 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 6x | 0 | None | 0 |  / 442 | ok |
| coins | co-popover-start | tap  | 6x | 0 | None | 0 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 6x | 0 | 0 | 0 | 1191 / 1 | ok |
| coins | co-live | tap  | 6x | 467 | None | 467 | 1379 / 1 | ⚠ slow first reaction 467 ms |
| coins | co-a11y-nodes | check | | | | | | ok: 23 named nodes, 19 clickable (a11y-path.xml) |
| coins | co-scroll-down | swipe  | 6x | 0 | None | 500 |  /  | ok |
| coins | co-scroll-down-2 | swipe  | 6x | 0 | None | 300 |  /  | ok |
| coins | co-scroll-up | swipe  | 6x | 0 | None | 300 |  /  | ok |
| coins | co-scroll-up-2 | swipe  | 6x | 0 | None | 300 |  /  | ok |
| coins | co-goals-2 | tap  | 6x | 0 | 0 | 0 | 1148 / 95 | ok |
| coins | co-newunit | tap  | 6x | 0 | 0 | 4700 | 1375 / 54 | ok |
| coins | co-newunit-popover | check | | | | | | ok: Start popover at 540,857 |
| lesson | player-start | hook qa:play | 6x | 0 | 500 | 1067 | 19956 / 17043 | ok |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 | 1740 /  | ok |
| lesson | path-open-playing | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-open | tap  | 6x | 0 | None | 167 |  / 218 | ok |
| lesson | lesson-start-bubble-opens | check | | | | | | ⚠ FAIL: START bubble tap at 540,857.5 -> #/learn |
| lesson | lesson-open-coin | tap  | 6x | 0 | None | 867 | 7189 /  | ok |
| lesson | lesson-open-card | not found on screen: LESSON, Lesson | | | | | | ⚠ |
| lesson | long-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  / 1675 | ⚠ nothing changed on screen |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 367 |  /  | ok |
| lesson | long-2-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-2-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | long-2-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-2-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | long-3-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-4-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-5-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-5-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-5-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-5-report-send | tap  | 6x | 0 | None | 1200 |  /  | ok |
| lesson | long-5-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | 567 | 300 |  /  | ⚠ slow switch 567 ms |
| lesson | long-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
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
cut 78px: 2:27 · Alafasy ▾
cut 78px: 2:28 · Alafasy ▾
cut 78px: 2:29 · Alafasy ▾
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (19 in dumpsys vibrator_manager)

```
createTime: 12-24 10:28:05.577, startTime: 12-24 10:28:05.582, endTime: 12-24 10:28:05.691, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:31:17.466, startTime: 12-24 10:31:17.471, endTime: 12-24 10:31:17.585, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:31:51.258, startTime: 12-24 10:31:51.259, endTime: 12-24 10:31:51.361, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:34:22.490, startTime: 12-24 10:34:22.491, endTime: 12-24 10:34:22.615, durationMs: 125, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:36:10.037, startTime: 12-24 10:36:10.037, endTime: 12-24 10:36:10.220, durationMs: 182, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:42:13.181, startTime: 12-24 10:42:13.182, endTime: 12-24 10:42:13.282, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:43:48.764, startTime: 12-24 10:43:48.764, endTime: 12-24 10:43:48.871, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:45:05.044, startTime: 12-24 10:45:05.044, endTime: 12-24 10:45:05.154, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:50:16.777, startTime: 12-24 10:50:16.778, endTime: 12-24 10:50:16.934, durationMs: 157, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:55:48.205, startTime: 12-24 10:55:48.206, endTime: 12-24 10:55:48.307, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 10:56:26.185, startTime: 12-24 10:56:26.186, endTime: 12-24 10:56:26.293, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:00:54.786, startTime: 12-24 11:00:54.790, endTime: 12-24 11:00:54.944, durationMs: 159, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:05:04.013, startTime: 12-24 11:05:04.044, endTime: 12-24 11:05:04.144, durationMs: 131, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:08:45.216, startTime: 12-24 11:08:45.216, endTime: 12-24 11:08:45.318, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:10:23.285, startTime: 12-24 11:10:23.287, endTime: 12-24 11:10:23.393, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:14:04.317, startTime: 12-24 11:14:04.319, endTime: 12-24 11:14:04.424, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:15:14.170, startTime: 12-24 11:15:14.183, endTime: 12-24 11:15:14.285, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:16:34.026, startTime: 12-24 11:16:34.026, endTime: 12-24 11:16:34.127, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:18:00.348, startTime: 12-24 11:18:00.348, endTime: 12-24 11:18:00.466, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
