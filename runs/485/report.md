# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (4)

- **x12 x12-cold-start**: blank 112 frames, first at +200 ms
- **x12 x12-tab-goals**: blank 16 frames, first at +2567 ms; slow switch 3100 ms
- **x12 x12-tab-me**: slow first reaction 4400 ms
- **x12 x12-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 1767 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 5200 |  /  | ⚠ blank 112 frames, first at +200 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 3100 | 3400 | 1098 / 738 | ⚠ blank 16 frames, first at +2567 ms; slow switch 3100 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 0 | 1450 / 1 | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 | 1588 / 79 | ok |
| x12 | x12-tab-me | tap  | 12x | 4400 | None | 4400 | 1827 / 1 | ⚠ slow first reaction 4400 ms |
| x12 | x12-tab-read | tap  | 12x | 1767 | None | 1867 |  / 492 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 1767 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 0 | 3533 | 2596 / 1139 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
createTime: 12-25 15:29:09.713, startTime: 12-25 15:29:09.734, endTime: 12-25 15:29:09.881, durationMs: 168, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
