# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **x12 x12-cold-start**: blank 102 frames, first at +333 ms
- **x12 x12-tab-goals**: slow switch 1833 ms
- **x12 x12-tab-read**: slow first reaction 1433 ms
- **lite lite-cold-start**: blank 136 frames, first at +0 ms
- **lite lite-tab-goals**: slow switch 1833 ms
- **lite lite-tab-me**: slow first reaction 767 ms
- **lite lite-tab-read**: slow first reaction 567 ms
- **lite lite-path**: slow switch 2067 ms
- **lite lite-chest**: slow switch 1000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 4633 |  /  | ⚠ blank 102 frames, first at +333 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 1833 | 2367 | 754 / 161 | ⚠ slow switch 1833 ms |
| x12 | x12-tab-learn | tap  | 12x | None | None | 0 | 968 / 38 | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 | 1319 / 35 | ok |
| x12 | x12-tab-me | tap  | 12x | 0 | 0 | 4667 | 2613 / 92 | ok |
| x12 | x12-tab-read | tap  | 12x | 1433 | None | 1500 |  / 375 | ⚠ slow first reaction 1433 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 0 | 2733 | 2469 / 1076 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 333 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5733 |  /  | ⚠ blank 136 frames, first at +0 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 1833 | 2133 | 669 / 117 | ⚠ slow switch 1833 ms |
| lite | lite-tab-learn | tap  | 6x | None | None | 0 | 1363 / 1 | ok |
| lite | lite-tab-ranks | tap  | 6x | None | None | 0 | 1599 / 74 | ok |
| lite | lite-tab-me | tap  | 6x | 767 | None | 767 | 1527 / 1 | ⚠ slow first reaction 767 ms |
| lite | lite-tab-read | tap  | 6x | 567 | None | 633 |  / 297 | ⚠ slow first reaction 567 ms |
| lite | lite-path | tap  | 6x | 0 | 2067 | 2067 | 586 / 99 | ⚠ slow switch 2067 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 4967 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 1000 | 1333 |  / 1962 | ⚠ slow switch 1000 ms |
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

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-25 09:12:26.951, startTime: 12-25 09:12:26.987, endTime: 12-25 09:12:27.135, durationMs: 184, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:14:39.565, startTime: 12-25 09:14:39.567, endTime: 12-25 09:14:39.669, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:14:39.922, startTime: 12-25 09:14:39.923, endTime: 12-25 09:14:40.027, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:14:40.192, startTime: 12-25 09:14:40.192, endTime: 12-25 09:14:40.298, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
