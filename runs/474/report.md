# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **x12 x12-cold-start**: blank 120 frames, first at +300 ms
- **x12 x12-tab-goals**: blank 34 frames, first at +2800 ms; slow switch 3933 ms
- **lite lite-cold-start**: blank 163 frames, first at +0 ms
- **lite lite-tab-goals**: blank 11 frames, first at +2000 ms; slow switch 2367 ms
- **lite lite-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 933 ms
- **lite lite-path**: slow switch 2100 ms
- **lite lite-chest**: slow switch 800 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 5733 |  /  | ⚠ blank 120 frames, first at +300 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 3933 | 4333 | 2786 / 1432 | ⚠ blank 34 frames, first at +2800 ms; slow switch 3933 ms |
| x12 | x12-tab-learn | tap  | 12x | None | None | 0 | 3413 / 1 | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 | 1778 / 1 | ok |
| x12 | x12-tab-me | tap  | 12x | 0 | 267 | 5433 | 3496 / 1 | ok |
| x12 | x12-tab-read | tap  | 12x | 0 | None | 5667 |  /  | ok |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | None | 5233 | 14160 / 2450 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | None | 5733 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5867 |  /  | ⚠ blank 163 frames, first at +0 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 2367 | 2733 | 582 / 49 | ⚠ blank 11 frames, first at +2000 ms; slow switch 2367 ms |
| lite | lite-tab-learn | tap  | 6x | None | None | 0 | 1893 / 25 | ok |
| lite | lite-tab-ranks | tap  | 6x | None | None | 0 | 1468 / 1 | ok |
| lite | lite-tab-me | tap  | 6x | 0 | 0 | 2667 | 1476 / 1 | ok |
| lite | lite-tab-read | tap  | 6x | 933 | None | 1000 |  / 615 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 933 ms |
| lite | lite-path | tap  | 6x | 0 | 2100 | 2300 | 810 / 71 | ⚠ slow switch 2100 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5000 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 800 | 1667 |  / 2207 | ⚠ slow switch 800 ms |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 0 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
createTime: 12-25 05:20:52.059, startTime: 12-25 05:20:52.153, endTime: 12-25 05:20:52.289, durationMs: 230, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 05:20:55.697, startTime: 12-25 05:20:55.699, endTime: 12-25 05:20:55.800, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 05:20:56.057, startTime: 12-25 05:20:56.061, endTime: 12-25 05:20:56.161, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 05:25:57.503, startTime: 12-25 05:25:57.504, endTime: 12-25 05:25:57.650, durationMs: 147, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 05:25:57.824, startTime: 12-25 05:25:57.824, endTime: 12-25 05:25:57.935, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
