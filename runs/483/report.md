# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **x12 x12-cold-start**: blank 191 frames, first at +0 ms
- **x12 x12-tab-goals**: blank 73 frames, first at +4467 ms; slow first reaction 4467 ms; slow switch 6900 ms
- **x12 x12-tab-learn**: blank 56 frames, first at +0 ms
- **x12 x12-tab-ranks**: blank 38 frames, first at -100 ms; slow first reaction 1167 ms; slow switch 1167 ms
- **x12 x12-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-x12-tab-me.jpg)
- **lite lite-cold-start**: blank 177 frames, first at +167 ms
- **lite lite-tab-goals**: blank 32 frames, first at +2533 ms; slow switch 3600 ms
- **lite lite-tab-read**: blank 3 frames, first at -100 ms
- **lite lite-path**: slow switch 2033 ms
- **lite lite-chest**: slow switch 767 ms
- **lite lite-chest-tap**: slow first reaction 2000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 0 |  /  | ⚠ blank 191 frames, first at +0 ms |
| x12 | x12-tab-goals | tap  | 12x | 4467 | 6900 | 4467 | 4731 / 4069 | ⚠ blank 73 frames, first at +4467 ms; slow first reaction 4467 ms; slow switch 6900 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 1867 | 4954 / 312 | ⚠ blank 56 frames, first at +0 ms |
| x12 | x12-tab-ranks | tap  | 12x | 1167 | 1167 | 1767 | 13867 / 10802 | ⚠ blank 38 frames, first at -100 ms; slow first reaction 1167 ms; slow switch 1167 ms |
| x12 | x12-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-x12-tab-me.jpg) |
| x12 | x12-tab-me | tap  | 12x | 0 | 0 | 5667 | 4228 /  | ok |
| x12 | x12-tab-read | tap  | 12x | 0 | None | 5533 | 2888 /  | ok |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | None | 5667 | 2243 / 1700 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | None | 5267 | 20036 /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 167 |  /  | ⚠ blank 177 frames, first at +167 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 3600 | 4000 | 2202 / 1647 | ⚠ blank 32 frames, first at +2533 ms; slow switch 3600 ms |
| lite | lite-tab-learn | tap  | 6x | None | None | 0 | 2682 / 1 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1902 / 245 | ok |
| lite | lite-tab-me | tap  | 6x | None | None | 0 | 2729 / 1 | ok |
| lite | lite-tab-read | tap  | 6x | 0 | None | 2533 |  / 1223 | ⚠ blank 3 frames, first at -100 ms |
| lite | lite-path | tap  | 6x | 0 | 2033 | 2133 | 1150 / 87 | ⚠ slow switch 2033 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 4800 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 767 | 1933 |  / 3266 | ⚠ slow switch 767 ms |
| lite | lite-chest-tap | tap  | 6x | 2000 | None | 0 |  /  | ⚠ slow first reaction 2000 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lite/lite-cold-start: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lite/lite-cold-start: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-25 14:39:19.486, startTime: 12-25 14:39:19.493, endTime: 12-25 14:39:19.630, durationMs: 145, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 14:39:22.105, startTime: 12-25 14:39:22.106, endTime: 12-25 14:39:22.232, durationMs: 128, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 14:39:22.223, startTime: 12-25 14:39:22.233, endTime: 12-25 14:39:22.341, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 14:43:22.948, startTime: 12-25 14:43:22.949, endTime: 12-25 14:43:23.052, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 14:43:23.254, startTime: 12-25 14:43:23.254, endTime: 12-25 14:43:23.362, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
