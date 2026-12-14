# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **path path-open**: blank 3 frames, first at -100 ms
- **path path-course-guidebook**: blank 16 frames, first at +0 ms
- **path path-course-picker-topics-tap**: blank 1 frames, first at -100 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 20 frames, first at +700 ms
- **path path-memorise-scroll**: nothing changed on screen
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **pathup pu-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-pu-goals.jpg)
- **pathup pu-goals**: nothing changed on screen
- **pathup pu-return-to-path**: slow switch 567 ms
- **pathup pu-goals-focus-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-pu-goals-focus.jpg)
- **pathup pu-goals-focus**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 6x | 0 | 0 | 4333 | 953 / 71 | ⚠ blank 3 frames, first at -100 ms |
| path | path-coach-continue | tap  | 6x | 0 | None | 0 | 13530 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | None | 5167 | 38292 / 1 | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 867 | 2320 / 1204 | ⚠ blank 16 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 785 / 192 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1505 / 834 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 400 | 1577 / 973 | ⚠ blank 1 frames, first at -100 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 513 / 120 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 900 |  / 131 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 0 | 1367 | 837 / 21 | ⚠ blank 20 frames, first at +700 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 900 | 8479 / 520 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1284 / 618 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 398 / 95 | ok |
| path | path-memorise-start | tap  | 6x | 0 | None | 0 | 2321 /  | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ok: START bubble at 540,1061.5: #/learn -> #/learn; the Start lesson card / step opened |
| path | path-memorise-scroll | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| pathup | pu-path | tap  | 6x | 0 | 0 | 0 | 491 / 136 | ok |
| pathup | pu-no-friend-face-errors | check | | | | | | ok: no friend or face errors in the log (faces need a database update that is not live) |
| pathup | pu-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-pu-goals.jpg) |
| pathup | pu-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| pathup | pu-return-to-path | tap  | 6x | 0 | 567 | 567 |  /  | ⚠ slow switch 567 ms |
| pathup | pu-goals-back | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| pathup | pu-goals-focus-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-pu-goals-focus.jpg) |
| pathup | pu-goals-focus | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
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
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (7 in dumpsys vibrator_manager)

```
createTime: 12-14 08:28:43.445, startTime: 12-14 08:28:43.467, endTime: 12-14 08:28:43.615, durationMs: 170, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 08:31:30.653, startTime: 12-14 08:31:30.661, endTime: 12-14 08:31:30.777, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 08:32:03.171, startTime: 12-14 08:32:03.171, endTime: 12-14 08:32:03.272, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 08:33:32.024, startTime: 12-14 08:33:32.026, endTime: 12-14 08:33:32.134, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 08:35:28.534, startTime: 12-14 08:35:28.534, endTime: 12-14 08:35:28.636, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 08:37:58.492, startTime: 12-14 08:37:58.492, endTime: 12-14 08:37:58.598, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 08:38:28.165, startTime: 12-14 08:38:28.167, endTime: 12-14 08:38:28.274, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
