# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **path path-open**: blank 481 frames, first at +8600 ms; slow first reaction 8600 ms; slow switch 24633 ms
- **path path-course-guidebook**: blank 26 frames, first at +0 ms; slow switch 867 ms
- **path path-course-picker-topics-tap**: blank 3 frames, first at -100 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 31 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 56 frames, first at +2000 ms; slow switch 867 ms
- **path path-memorise-picker**: blank 4 frames, first at +0 ms; dark flash at +0 ms
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **pathup pu-path**: blank 3 frames, first at +2967 ms; slow first reaction 600 ms; slow switch 733 ms
- **pathup pu-no-friend-face-errors**: FAIL, friend/face errors in the log: 12-13 20:23:42.513 E/Surface (  391): queueBuffer: error queuing buffer, -19
- **pathup pu-goals**: slow first reaction 367 ms
- **pathup pu-return-to-path**: blank 5 frames, first at +0 ms; dark flash at +0 ms
- **pathup pu-goals-back**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 12x | 8600 | 24633 | 0 | 18830 / 16579 | ⚠ blank 481 frames, first at +8600 ms; slow first reaction 8600 ms; slow switch 24633 ms |
| path | path-coach-continue | tap  | 12x | 0 | None | 0 | 25035 / 7538 | ok |
| path | path-scroll | swipe  | 12x | 0 | None | 5667 | 46292 / 1 | ok |
| path | path-course-guidebook | tap  | 12x | 0 | 867 | 1200 | 3333 / 1781 | ⚠ blank 26 frames, first at +0 ms; slow switch 867 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 12x | 0 | 0 | 0 | 1819 / 437 | ok |
| path | path-course-picker | route #/learn/courses | 12x | 0 | 0 | 0 | 3378 / 1647 | ok |
| path | path-course-picker-topics-tap | tap  | 12x | 0 | 0 | 167 | 3199 / 2457 | ⚠ blank 3 frames, first at -100 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 12x | 0 | 0 | 0 | 1664 / 377 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 12x | 0 | 0 | 1033 |  / 2111 | ⚠ blank 31 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 12x | 0 | 867 | 2000 | 1253 / 1 | ⚠ blank 56 frames, first at +2000 ms; slow switch 867 ms |
| path | path-memorise-guidebook | tap  | 12x | 0 | 0 | 0 | 1850 / 775 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 12x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 12x | 0 | 0 | 133 | 1879 / 872 | ⚠ blank 4 frames, first at +0 ms; dark flash at +0 ms |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 12x | 0 | 0 | 0 | 691 / 278 | ok |
| path | path-memorise-start | tap  | 12x | 0 | None | 0 | 3133 /  | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ok: START bubble at 540,1066.5: #/learn -> #/learn; the Start lesson card / step opened |
| path | path-memorise-scroll | swipe  | 12x | 0 | None | 300 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 12x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| pathup | pu-path | tap  | 12x | 600 | 733 | 3067 | 2425 / 249 | ⚠ blank 3 frames, first at +2967 ms; slow first reaction 600 ms; slow switch 733 ms |
| pathup | pu-no-friend-face-errors | check | | | | | | ⚠ FAIL: friend/face errors in the log: 12-13 20:23:42.513 E/Surface (  391): queueBuffer: error queuing buffer, -19 |
| pathup | pu-goals | tap  | 12x | 367 | 367 | 367 | 1641 / 1 | ⚠ slow first reaction 367 ms |
| pathup | pu-return-to-path | tap  | 12x | 0 | 0 | 167 | 2137 / 1 | ⚠ blank 5 frames, first at +0 ms; dark flash at +0 ms |
| pathup | pu-goals-back | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| pathup | pu-goals-focus | tap  | 12x | 0 | 0 | 0 | 2314 / 30 | ok |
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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-13 20:07:51.436, startTime: 12-13 20:07:51.444, endTime: 12-13 20:07:51.726, durationMs: 290, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:13:23.560, startTime: 12-13 20:13:23.562, endTime: 12-13 20:13:23.669, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:14:58.993, startTime: 12-13 20:14:58.994, endTime: 12-13 20:14:59.098, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:18:56.854, startTime: 12-13 20:18:56.857, endTime: 12-13 20:18:57.062, durationMs: 208, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:23:36.006, startTime: 12-13 20:23:36.007, endTime: 12-13 20:23:36.108, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
