# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **coins co-path**: slow switch 1967 ms
- **coins co-popover-start-opens-lesson**: FAIL, hash #/learn
- **coins co-live**: slow first reaction 600 ms
- **coins co-scroll-down**: nothing changed on screen
- **coins co-scroll-down-2**: nothing changed on screen
- **coins co-goals-2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"lite nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-co-goals-2.jpg)
- **coins co-newunit**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coins | co-path | tap  | 6x | 0 | 1967 | 2367 | 1778 / 109 | ⚠ slow switch 1967 ms |
| coins | co-start-bubble | tap  | 6x | 0 | None | 0 |  / 556 | ok |
| coins | co-popover-opens | check | | | | | | ok: START bubble at 540,743.5: #/learn -> #/learn; "Lesson" line START button |
| coins | co-back-closes-popover | check | | | | | | ok: after back: #/learn, focus mCurrentFocus=Window{2b6347f u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| coins | co-start-bubble-2 | tap  | 6x | 0 | None | 0 |  / 281 | ok |
| coins | co-popover-start | tap  | 6x | 0 | None | 1067 |  /  | ok |
| coins | co-popover-start-opens-lesson | check | | | | | | ⚠ FAIL: hash #/learn |
| coins | co-goals | tap  | 6x | 0 | 0 | 233 | 1172 / 1 | ok |
| coins | co-live | tap  | 6x | 600 | None | 3533 | 1219 / 79 | ⚠ slow first reaction 600 ms |
| coins | co-a11y-nodes | check | | | | | | ok: 29 named nodes, 23 clickable (a11y-path.xml) |
| coins | co-scroll-down | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-scroll-down-2 | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-scroll-up | swipe  | 6x | 0 | None | 300 |  /  | ok |
| coins | co-scroll-up-2 | swipe  | 6x | 0 | None | 67 |  /  | ok |
| coins | co-goals-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"lite nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-co-goals-2.jpg) |
| coins | co-goals-2 | tap  | 6x | 0 | None | 967 |  /  | ok |
| coins | co-newunit | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| coins | co-newunit-popover | check | | | | | | ok: Start popover at 750,946.5 |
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
createTime: 12-22 09:58:29.541, startTime: 12-22 09:58:29.548, endTime: 12-22 09:58:29.664, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:01:11.417, startTime: 12-22 10:01:11.419, endTime: 12-22 10:01:11.521, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:02:21.297, startTime: 12-22 10:02:21.297, endTime: 12-22 10:02:21.412, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 10:04:58.152, startTime: 12-22 10:04:58.152, endTime: 12-22 10:04:58.256, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
