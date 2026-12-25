# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **x12 x12-cold-start**: blank 159 frames, first at +167 ms
- **x12 x12-tab-goals**: blank 6 frames, first at +1300 ms; dark flash at +1300 ms; slow switch 1500 ms
- **x12 x12-tab-me**: slow first reaction 4933 ms
- **x12 x12-tab-read**: blank 9 frames, first at -100 ms; slow first reaction 200 ms
- **lite lite-cold-start**: blank 128 frames, first at +267 ms
- **lite lite-tab-goals**: blank 6 frames, first at +2100 ms; dark flash at +2100 ms; slow switch 2300 ms
- **lite lite-tab-read**: slow first reaction 400 ms
- **lite lite-path**: slow switch 1967 ms
- **lite lite-chest**: slow switch 833 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 5467 |  /  | ⚠ blank 159 frames, first at +167 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 1500 | 1733 | 1531 / 181 | ⚠ blank 6 frames, first at +1300 ms; dark flash at +1300 ms; slow switch 1500 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 0 | 2359 / 1 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 0 | 1320 / 50 | ok |
| x12 | x12-tab-me | tap  | 12x | 4933 | None | 4933 | 2392 / 117 | ⚠ slow first reaction 4933 ms |
| x12 | x12-tab-read | tap  | 12x | 200 | None | 2133 |  / 316 | ⚠ blank 9 frames, first at -100 ms; slow first reaction 200 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 67 | 3400 | 2887 / 1235 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 333 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5800 |  /  | ⚠ blank 128 frames, first at +267 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 2300 | 2600 | 982 / 183 | ⚠ blank 6 frames, first at +2100 ms; dark flash at +2100 ms; slow switch 2300 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | 0 | 0 | 2476 / 1 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1362 / 146 | ok |
| lite | lite-tab-me | tap  | 6x | 0 | 0 | 667 | 1489 / 1 | ok |
| lite | lite-tab-read | tap  | 6x | 400 | None | 467 |  / 94 | ⚠ slow first reaction 400 ms |
| lite | lite-path | tap  | 6x | 0 | 1967 | 2067 | 850 / 51 | ⚠ slow switch 1967 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5267 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 833 | 1133 |  / 1882 | ⚠ slow switch 833 ms |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 0 |  /  | ok |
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
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-25 10:19:39.047, startTime: 12-25 10:19:39.053, endTime: 12-25 10:19:39.163, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 10:22:00.404, startTime: 12-25 10:22:00.405, endTime: 12-25 10:22:00.509, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 10:22:00.698, startTime: 12-25 10:22:00.698, endTime: 12-25 10:22:00.799, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
