# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **path path-open**: blank 106 frames, first at +6467 ms; slow first reaction 1100 ms; slow switch 6433 ms
- **path path-course-guidebook**: blank 12 frames, first at +0 ms
- **path path-course-picker**: blank 1 frames, first at +0 ms; dark flash at +0 ms
- **path path-course-picker-topics-tap**: blank 1 frames, first at -100 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 8 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **pathup pu-no-friend-face-errors**: FAIL, friend/face errors in the log: 12-13 21:33:51.198 I/ActiveUnlock( 6101): Setting system trigger values from: active_unlock_on_face_errors=[-1] [CONTEXT service_id=327 ]
- **pathup pu-goals-back**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 12x | 1100 | 6433 | 4400 | 4964 / 3788 | ⚠ blank 106 frames, first at +6467 ms; slow first reaction 1100 ms; slow switch 6433 ms |
| path | path-coach-continue | tap  | 12x | 0 | None | 0 | 1843 /  | ok |
| path | path-scroll | swipe  | 12x | 0 | None | 5467 | 37624 /  | ok |
| path | path-course-guidebook | tap  | 12x | 0 | 400 | 833 | 1827 / 886 | ⚠ blank 12 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 12x | 0 | 0 | 0 | 706 / 323 | ok |
| path | path-course-picker | route #/learn/courses | 12x | 0 | 0 | 33 | 1175 / 663 | ⚠ blank 1 frames, first at +0 ms; dark flash at +0 ms |
| path | path-course-picker-topics-tap | tap  | 12x | 0 | 0 | 300 | 1661 / 1171 | ⚠ blank 1 frames, first at -100 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 12x | 0 | 0 | 0 | 946 / 219 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 12x | 0 | 0 | 1133 |  / 186 | ⚠ blank 8 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 12x | 0 | 0 | 2067 | 559 / 67 | ok |
| path | path-memorise-guidebook | tap  | 12x | 0 | 0 | 767 | 8011 / 933 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 12x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 12x | 0 | 0 | 0 | 1031 / 437 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 12x | 0 | 0 | 0 | 679 / 251 | ok |
| path | path-memorise-start | tap  | 12x | 0 | None | 0 | 1759 /  | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ok: START bubble at 540,1069.5: #/learn -> #/learn; the Start lesson card / step opened |
| path | path-memorise-scroll | swipe  | 12x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 12x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| pathup | pu-path | tap  | 12x | 0 | 467 | 2100 | 1041 / 172 | ok |
| pathup | pu-no-friend-face-errors | check | | | | | | ⚠ FAIL: friend/face errors in the log: 12-13 21:33:51.198 I/ActiveUnlock( 6101): Setting system trigger values from: active_unlock_on_face_errors=[-1] [CONTEXT service_id=327 ] |
| pathup | pu-goals | tap  | 12x | None | None | 0 | 1119 / 138 | ok |
| pathup | pu-return-to-path | tap  | 12x | 0 | 0 | 0 | 926 / 97 | ok |
| pathup | pu-goals-back | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| pathup | pu-goals-focus | tap  | 12x | 0 | 0 | 0 | 1067 / 101 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
createTime: 12-13 21:34:18.352, startTime: 12-13 21:34:18.378, endTime: 12-13 21:34:18.546, durationMs: 194, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:35:45.152, startTime: 12-13 21:35:45.155, endTime: 12-13 21:35:45.270, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:36:23.988, startTime: 12-13 21:36:23.989, endTime: 12-13 21:36:24.093, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:38:02.296, startTime: 12-13 21:38:02.297, endTime: 12-13 21:38:02.405, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:39:30.452, startTime: 12-13 21:39:30.455, endTime: 12-13 21:39:30.570, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
