# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **cold cold-start-1**: blank 142 frames, first at +267 ms
- **cold cold-start-2**: blank 112 frames, first at +100 ms
- **cold cold-tab-me**: blank 3 frames, first at -100 ms
- **cold warm-tab-goals**: blank 2 frames, first at +1500 ms; dark flash at +1500 ms; slow switch 1567 ms
- **cold warm-tab-ranks**: blank 3 frames, first at -100 ms
- **cold warm-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 333 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5767 |  /  | ⚠ blank 142 frames, first at +267 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5200 |  /  | ⚠ blank 112 frames, first at +100 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| cold | cold-tab-learn | tap  | 6x | 0 | 167 | 1900 | 399 / 63 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | None | 267 | 1441 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 567 | 1565 / 44 | ⚠ blank 3 frames, first at -100 ms |
| cold | cold-tab-read | tap  | 6x | 0 | 0 | 800 |  / 217 | ok |
| cold | warm-tab-goals | tap  | 6x | 0 | 1567 | 1833 | 1397 / 154 | ⚠ blank 2 frames, first at +1500 ms; dark flash at +1500 ms; slow switch 1567 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 943 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1092 / 74 | ⚠ blank 3 frames, first at -100 ms |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 0 | 1068 / 65 | ok |
| cold | warm-tab-read | tap  | 6x | 333 | None | 667 |  / 298 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 333 ms |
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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-12 10:03:13.656, startTime: 12-12 10:03:13.665, endTime: 12-12 10:03:13.884, durationMs: 228, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
