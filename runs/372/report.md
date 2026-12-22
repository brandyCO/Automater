# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **coins co-path**: blank 53 frames, first at +6200 ms; slow first reaction 2300 ms; slow switch 7967 ms
- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn
- **coins co-goals**: slow first reaction 400 ms
- **coins co-scroll-down**: nothing changed on screen
- **coins co-scroll-down-2**: nothing changed on screen
- **coins co-goals-2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-co-goals-2.jpg)
- **coins co-newunit**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coins | co-path | tap  | 6x | 2300 | 7967 | 5567 | 5625 / 2388 | ⚠ blank 53 frames, first at +6200 ms; slow first reaction 2300 ms; slow switch 7967 ms |
| coins | co-start-bubble | tap  | 6x | 0 | None | 0 |  / 404 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,740.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{c59668c u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 6x | 0 | None | 0 |  / 449 | ok |
| coins | co-popover-start | tap  | 6x | 0 | None | 1100 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 6x | 400 | 400 | 400 | 1557 / 268 | ⚠ slow first reaction 400 ms |
| coins | co-live | tap  | 6x | 0 | 0 | 4933 | 1640 / 1 | ok |
| coins | co-a11y-nodes | check | | | | | | ok: 22 named nodes, 19 clickable (a11y-path.xml) |
| coins | co-scroll-down | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-scroll-down-2 | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-scroll-up | swipe  | 6x | 0 | None | 67 |  /  | ok |
| coins | co-scroll-up-2 | swipe  | 6x | 0 | None | 267 |  /  | ok |
| coins | co-goals-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-co-goals-2.jpg) |
| coins | co-goals-2 | tap  | 6x | 0 | None | 1600 |  /  | ok |
| coins | co-newunit | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-newunit-popover | check | | | | | | ok: Start popover at 750,946.5 |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-22 09:55:13.355, startTime: 12-22 09:55:13.384, endTime: 12-22 09:55:13.769, durationMs: 415, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:56:30.498, startTime: 12-22 09:56:30.500, endTime: 12-22 09:56:30.680, durationMs: 182, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:57:19.145, startTime: 12-22 09:57:19.147, endTime: 12-22 09:57:19.253, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:00:45.526, startTime: 12-22 10:00:45.542, endTime: 12-22 10:00:45.660, durationMs: 135, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
