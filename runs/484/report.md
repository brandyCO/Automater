# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **x12 x12-cold-start**: blank 118 frames, first at +133 ms
- **x12 x12-tab-goals**: slow switch 1833 ms
- **x12 x12-tab-read**: slow first reaction 2000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 5133 |  /  | ⚠ blank 118 frames, first at +133 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 1833 | 2367 | 990 / 248 | ⚠ slow switch 1833 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 0 | 1551 / 46 | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 | 1598 / 1 | ok |
| x12 | x12-tab-me | tap  | 12x | 0 | 0 | 0 | 2506 / 1 | ok |
| x12 | x12-tab-read | tap  | 12x | 2000 | None | 2100 |  / 887 | ⚠ slow first reaction 2000 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 200 | 567 | 2841 / 1383 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 0 |  /  | ok |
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

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-25 15:30:44.019, startTime: 12-25 15:30:44.025, endTime: 12-25 15:30:44.153, durationMs: 134, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
