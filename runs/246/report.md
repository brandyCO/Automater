# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **startprof sp-1-goals**: blank 78 frames, first at +2533 ms; slow switch 5133 ms
- **startprof sp-1-ranks**: blank 42 frames, first at -100 ms
- **startprof sp-2-ranks**: blank 99 frames, first at -100 ms; slow first reaction 3200 ms; slow switch 3200 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| startprof | sp-1-goals | tap  | 6x | 0 | 5133 | 5133 | 4179 /  | ⚠ blank 78 frames, first at +2533 ms; slow switch 5133 ms |
| startprof | sp-1-ranks | tap  | 6x | None | None | 0 | 3228 /  | ⚠ blank 42 frames, first at -100 ms |
| startprof | sp-2-goals | tap  | 6x | 0 | 200 | 3900 | 11469 /  | ok |
| startprof | sp-2-ranks | tap  | 6x | 3200 | 3200 | 3400 | 3741 /  | ⚠ blank 99 frames, first at -100 ms; slow first reaction 3200 ms; slow switch 3200 ms |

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
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
