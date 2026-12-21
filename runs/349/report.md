# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **x12 x12-cold-start**: blank 204 frames, first at +0 ms
- **x12 x12-tab-goals**: blank 21 frames, first at +2500 ms; slow switch 3200 ms
- **x12 x12-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-x12-tab-me.jpg)
- **x12 x12-tab-me**: slow switch 700 ms
- **lite lite-cold-start**: blank 179 frames, first at +133 ms
- **lite lite-tab-goals**: slow switch 2433 ms
- **lite lite-tab-me**: slow switch 2767 ms
- **lite lite-path-scroll**: nothing changed on screen
- **lite lite-chest**: slow switch 733 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 300 |  /  | ⚠ blank 204 frames, first at +0 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 3200 | 3633 | 2204 / 580 | ⚠ blank 21 frames, first at +2500 ms; slow switch 3200 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 0 | 2817 / 384 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 0 | 3858 / 388 | ok |
| x12 | x12-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-x12-tab-me.jpg) |
| x12 | x12-tab-me | tap  | 12x | 0 | 700 | 5933 | 8375 /  | ⚠ slow switch 700 ms |
| x12 | x12-tab-read | tap  | 12x | 0 | 133 | 133 | 3147 /  | ok |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | None | 0 | 2564 / 2283 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 5133 | 9945 /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 133 |  /  | ⚠ blank 179 frames, first at +133 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 2433 | 2700 | 1576 / 237 | ⚠ slow switch 2433 ms |
| lite | lite-tab-learn | tap  | 6x | None | None | 0 | 3249 / 1 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1460 / 1 | ok |
| lite | lite-tab-me | tap  | 6x | 133 | 2767 | 2767 | 1949 / 1 | ⚠ slow switch 2767 ms |
| lite | lite-tab-read | tap  | 6x | 0 | 0 | 933 |  / 801 | ok |
| lite | lite-path | tap  | 6x | 0 | 267 | 2333 | 725 / 142 | ok |
| lite | lite-path-scroll | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lite | lite-chest | hook moment:chest | 6x | 0 | 733 | 3167 |  / 2076 | ⚠ slow switch 733 ms |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 533 |  /  | ok |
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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (6 in dumpsys vibrator_manager)

```
createTime: 12-21 07:20:04.761, startTime: 12-21 07:20:04.792, endTime: 12-21 07:20:05.002, durationMs: 241, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:20:07.984, startTime: 12-21 07:20:07.985, endTime: 12-21 07:20:08.090, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:20:08.567, startTime: 12-21 07:20:08.652, endTime: 12-21 07:20:08.762, durationMs: 195, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:21:04.394, startTime: 12-21 07:21:04.394, endTime: 12-21 07:21:04.518, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:23:54.001, startTime: 12-21 07:23:54.005, endTime: 12-21 07:23:54.158, durationMs: 157, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-21 07:23:54.263, startTime: 12-21 07:23:54.263, endTime: 12-21 07:23:54.371, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
