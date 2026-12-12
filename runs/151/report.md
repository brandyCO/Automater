# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **path path-open-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-path-open.jpg)
- **path path-scroll**: nothing changed on screen
- **path path-course-guidebook-opens**: FAIL, book button -> guidebook sheet
- **path path-course-picker**: blank 12 frames, first at +167 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise-start-bubble-opens**: FAIL, START bubble at 540,1063.5: #/learn -> #/learn; nothing opened
- **path path-memorise-jump-back**: blank 8 frames, first at +0 ms
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-path-open.jpg) |
| path | path-open | tap  | 6x | 0 | 0 | 3700 |  / 1 | ok |
| path | path-scroll | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| path | path-course-guidebook | tap  | 6x | 0 | None | 167 |  /  | ok |
| path | path-course-guidebook-opens | check | | | | | | ⚠ FAIL: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | None | 4833 |  /  | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | None | 567 | 1481 / 418 | ⚠ blank 12 frames, first at +167 ms |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 133 | 1627 / 1155 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 1288 / 108 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 900 |  / 466 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 0 | 2367 | 843 / 57 | ok |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 733 | 18485 / 102 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 233 | 233 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1174 / 491 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 354 / 118 | ok |
| path | path-memorise-start | tap  | 6x | 0 | None | 0 | 1588 /  | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ⚠ FAIL: START bubble at 540,1063.5: #/learn -> #/learn; nothing opened |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 5067 |  /  | ok |
| path | path-memorise-jump | tap Jump | 6x | 0 | None | 0 | 1505 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 267 | 933 |  / 566 | ⚠ blank 8 frames, first at +0 ms |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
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
createTime: 12-12 21:20:28.319, startTime: 12-12 21:20:28.327, endTime: 12-12 21:20:28.452, durationMs: 134, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:22:08.065, startTime: 12-12 21:22:08.066, endTime: 12-12 21:22:08.173, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:23:32.119, startTime: 12-12 21:23:32.120, endTime: 12-12 21:23:32.223, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:25:24.436, startTime: 12-12 21:25:24.437, endTime: 12-12 21:25:24.545, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 21:26:30.490, startTime: 12-12 21:26:30.495, endTime: 12-12 21:26:30.652, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
