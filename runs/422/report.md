# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **x12 x12-cold-start**: blank 180 frames, first at +533 ms
- **x12 x12-tab-goals**: blank 278 frames, first at +8633 ms; slow first reaction 8633 ms; slow switch 17900 ms
- **x12 x12-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-learn screen-kept (bar-probe.txt, shots/probe-x12-tab-learn.jpg)
- **x12 x12-tab-learn**: blank 82 frames, first at +0 ms
- **x12 x12-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-x12-tab-ranks.jpg)
- **x12 x12-tab-me**: slow first reaction 500 ms
- **x12 x12-tab-read**: slow first reaction 8333 ms
- **lite lite-cold-start**: blank 198 frames, first at +233 ms
- **lite lite-tab-goals**: blank 13 frames, first at +8467 ms; slow first reaction 5833 ms; slow switch 8900 ms
- **lite lite-tab-me**: slow switch 533 ms
- **lite lite-tab-read**: slow first reaction 2567 ms
- **lite lite-path**: slow switch 2300 ms
- **fontscale fs13-goals**: blank 67 frames, first at +7033 ms; slow first reaction 7033 ms; slow switch 9267 ms
- **fontscale fs13-goals-no-cut-text**: FAIL, cut with dots: ... | ...
- **fontscale fs13-read**: slow first reaction 1800 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 267 |  /  | ⚠ blank 180 frames, first at +533 ms |
| x12 | x12-tab-goals | tap  | 12x | 8633 | 17900 | 0 | 14781 / 12511 | ⚠ blank 278 frames, first at +8633 ms; slow first reaction 8633 ms; slow switch 17900 ms |
| x12 | x12-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-learn screen-kept (bar-probe.txt, shots/probe-x12-tab-learn.jpg) |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 3467 | 2190 /  | ⚠ blank 82 frames, first at +0 ms |
| x12 | x12-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-x12-tab-ranks.jpg) |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 567 | 20306 /  | ok |
| x12 | x12-tab-me | tap  | 12x | 500 | None | 0 | 2646 / 1 | ⚠ slow first reaction 500 ms |
| x12 | x12-tab-read | tap  | 12x | 8333 | None | 0 |  / 4609 | ⚠ slow first reaction 8333 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 0 | 333 | 6362 / 5261 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 500 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 233 |  /  | ⚠ blank 198 frames, first at +233 ms |
| lite | lite-tab-goals | tap  | 6x | 5833 | 8900 | 5833 | 1803 / 499 | ⚠ blank 13 frames, first at +8467 ms; slow first reaction 5833 ms; slow switch 8900 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | 0 | 0 | 1749 / 163 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | 0 | 0 | 4143 / 1203 | ok |
| lite | lite-tab-me | tap  | 6x | 0 | 533 | 3333 | 2411 / 335 | ⚠ slow switch 533 ms |
| lite | lite-tab-read | tap  | 6x | 2567 | None | 2700 |  / 679 | ⚠ slow first reaction 2567 ms |
| lite | lite-path | tap  | 6x | 0 | 2300 | 2633 | 1602 / 254 | ⚠ slow switch 2300 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5267 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 0 | 1500 |  / 2305 | ok |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 0 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontscale | fs13-goals | tap  | 6x | 7033 | 9267 | 0 | 3864 / 2981 | ⚠ blank 67 frames, first at +7033 ms; slow first reaction 7033 ms; slow switch 9267 ms |
| fontscale | fs13-goals-no-cut-text | check | | | | | | ⚠ FAIL: cut with dots: ... | ... |
| fontscale | fs13-goals-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-learn | tap  | 6x | None | None | 0 | 2099 / 1 | ok |
| fontscale | fs13-learn-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-learn-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-me | tap  | 6x | 0 | 0 | 1400 | 1816 / 103 | ok |
| fontscale | fs13-me-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-me-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-read | tap  | 6x | 1800 | None | 1933 |  / 1448 | ⚠ slow first reaction 1800 ms |
| fontscale | fs13-read-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-lesson-open | route #/learn/c/arbain/h1/0 | 6x | 0 | None | 0 |  /  | ok |
| fontscale | fs13-lesson-no-cut-text | check | | | | | | ok: no word ends in dots |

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
cut 102px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 63px: Ayah of the day
cut 64px: Fatima Az-Zahra
cut 73px: Khadija Bint Khuwaylid
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (7 in dumpsys vibrator_manager)

```
createTime: 12-24 08:54:47.864, startTime: 12-24 08:54:47.877, endTime: 12-24 08:54:47.996, durationMs: 132, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:54:48.645, startTime: 12-24 08:54:48.646, endTime: 12-24 08:54:48.761, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:54:49.181, startTime: 12-24 08:54:49.181, endTime: 12-24 08:54:49.328, durationMs: 148, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:56:47.076, startTime: 12-24 08:56:47.077, endTime: 12-24 08:56:47.178, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:58:26.745, startTime: 12-24 08:58:26.751, endTime: 12-24 08:58:26.916, durationMs: 172, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:59:58.862, startTime: 12-24 08:59:58.866, endTime: 12-24 08:59:58.968, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:59:59.155, startTime: 12-24 08:59:59.155, endTime: 12-24 08:59:59.259, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
