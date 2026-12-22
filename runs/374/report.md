# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **coins co-path**: blank 119 frames, first at +1467 ms; slow first reaction 167 ms; slow switch 1333 ms
- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn
- **coins co-scroll-down**: nothing changed on screen
- **coins co-scroll-down-2**: nothing changed on screen
- **coins co-goals-2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-co-goals-2.jpg)
- **coins co-newunit**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coins | co-path | tap  | 12x | 167 | 1333 | 5433 | 6009 / 4259 | ⚠ blank 119 frames, first at +1467 ms; slow first reaction 167 ms; slow switch 1333 ms |
| coins | co-start-bubble | tap  | 12x | 0 | None | 0 |  / 514 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,737.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{228bd58 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 12x | 0 | None | 0 |  / 421 | ok |
| coins | co-popover-start | tap  | 12x | 0 | None | 800 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 12x | 0 | 0 | 0 | 1429 / 1 | ok |
| coins | co-live | tap  | 12x | 0 | 0 | 3800 | 1825 / 1 | ok |
| coins | co-a11y-nodes | check | | | | | | ok: 22 named nodes, 19 clickable (a11y-path.xml) |
| coins | co-scroll-down | swipe  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-scroll-down-2 | swipe  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-scroll-up | swipe  | 12x | 0 | None | 67 |  /  | ok |
| coins | co-scroll-up-2 | swipe  | 12x | 0 | None | 133 |  /  | ok |
| coins | co-goals-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-co-goals-2.jpg) |
| coins | co-goals-2 | tap  | 12x | 0 | None | 533 |  /  | ok |
| coins | co-newunit | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-newunit-popover | check | | | | | | ok: Start popover at 750,959.5 |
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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-22 09:55:43.063, startTime: 12-22 09:55:43.159, endTime: 12-22 09:55:43.279, durationMs: 217, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:56:42.324, startTime: 12-22 09:56:42.340, endTime: 12-22 09:56:42.451, durationMs: 126, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:57:15.817, startTime: 12-22 09:57:15.817, endTime: 12-22 09:57:15.921, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:59:56.337, startTime: 12-22 09:59:56.353, endTime: 12-22 09:59:56.557, durationMs: 220, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
