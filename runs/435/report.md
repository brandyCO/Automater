# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **path path-open**: blank 122 frames, first at +4067 ms; slow first reaction 3467 ms; slow switch 3967 ms
- **path path-course-guidebook**: blank 13 frames, first at +0 ms
- **path path-course-picker**: blank 8 frames, first at +0 ms
- **path path-course-picker-topics-tap**: blank 23 frames, first at +0 ms; slow switch 767 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: slow switch 967 ms
- **path path-memorise-guidebook**: blank 7 frames, first at +0 ms; dark flash at +0 ms
- **path path-memorise-picker-no-topics**: FAIL, Memorise shows a Topics row
- **path path-memorise-start-bubble-opens**: FAIL, START bubble at 540,743.5: #/learn -> #/learn; nothing opened
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **coins co-popover-start**: blank 23 frames, first at +967 ms; slow switch 967 ms
- coins co-lesson-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **coins co-live**: slow first reaction 1367 ms
- **coins co-newunit**: slow first reaction 900 ms; slow switch 2367 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 6x | 3467 | 3967 | 4067 | 8418 / 4563 | ⚠ blank 122 frames, first at +4067 ms; slow first reaction 3467 ms; slow switch 3967 ms |
| path | path-coach-continue | tap  | 6x | 0 | None | 0 | 3498 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | None | 5033 |  /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 833 | 2390 / 1052 | ⚠ blank 13 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1242 / 207 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 267 | 1512 / 792 | ⚠ blank 8 frames, first at +0 ms |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 767 | 1033 | 1842 / 1260 | ⚠ blank 23 frames, first at +0 ms; slow switch 767 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 930 / 142 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 833 |  / 353 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 967 | 967 | 695 / 65 | ⚠ slow switch 967 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 333 | 2154 / 854 | ⚠ blank 7 frames, first at +0 ms; dark flash at +0 ms |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 614 / 202 | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1614 / 769 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ⚠ FAIL: Memorise shows a Topics row |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 421 / 151 | ok |
| path | path-memorise-start | tap  | 6x | 0 | None | 0 |  / 883 | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ⚠ FAIL: START bubble at 540,743.5: #/learn -> #/learn; nothing opened |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 4700 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| coins | co-path | tap  | 6x | 0 | None | 0 |  /  | ok |
| coins | co-start-bubble | tap  | 6x | 0 | None | 0 |  / 658 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,730.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{f2e5090 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 6x | 0 | None | 0 |  / 425 | ok |
| coins | co-popover-start | tap  | 6x | 0 | 967 | 2000 |  / 2563 | ⚠ blank 23 frames, first at +967 ms; slow switch 967 ms |
| coins | co-popover-start-opens-lesson | check | | | | | | ok: hash #/learn/c/arbain/h1/0 |
| coins | co-lesson-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| coins | co-goals | tap  | 6x | 0 | 0 | 0 | 1325 / 1 | ok |
| coins | co-live | tap  | 6x | 1367 | None | 1367 | 2048 / 1 | ⚠ slow first reaction 1367 ms |
| coins | co-a11y-nodes | check | | | | | | ok: 16 named nodes, 15 clickable (a11y-path.xml) |
| coins | co-scroll-down | swipe  | 6x | 0 | None | 367 |  /  | ok |
| coins | co-scroll-down-2 | swipe  | 6x | 0 | None | 100 |  /  | ok |
| coins | co-scroll-up | swipe  | 6x | 0 | None | 433 |  /  | ok |
| coins | co-scroll-up-2 | swipe  | 6x | 0 | None | 0 |  /  | ok |
| coins | co-goals-2 | tap  | 6x | None | None | 0 | 1346 / 1 | ok |
| coins | co-newunit | tap  | 6x | 900 | 2367 | 4833 | 1536 / 138 | ⚠ slow first reaction 900 ms; slow switch 2367 ms |
| coins | co-newunit-popover | check | | | | | | ok: Start popover at 540,843 |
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
cut 114px: Deeds are by intentions
cut 114px: Islam, Iman and Ihsan
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (8 in dumpsys vibrator_manager)

```
createTime: 12-24 11:52:39.774, startTime: 12-24 11:52:39.784, endTime: 12-24 11:52:40.019, durationMs: 246, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:55:10.230, startTime: 12-24 11:55:10.353, endTime: 12-24 11:55:10.476, durationMs: 245, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:55:41.622, startTime: 12-24 11:55:41.622, endTime: 12-24 11:55:41.789, durationMs: 167, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:58:03.411, startTime: 12-24 11:58:03.412, endTime: 12-24 11:58:03.519, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:59:54.169, startTime: 12-24 11:59:54.170, endTime: 12-24 11:59:54.275, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:04:37.671, startTime: 12-24 12:04:37.672, endTime: 12-24 12:04:37.773, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:06:09.645, startTime: 12-24 12:06:09.646, endTime: 12-24 12:06:09.749, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 12:07:15.578, startTime: 12-24 12:07:15.579, endTime: 12-24 12:07:15.680, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
