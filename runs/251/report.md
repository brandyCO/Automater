# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **startprof sp-1-goals**: slow first reaction 2267 ms; slow switch 6400 ms
- **startprof sp-1-ranks**: blank 87 frames, first at -100 ms; slow first reaction 2800 ms; slow switch 2800 ms
- **startprof sp-2-goals**: blank 8 frames, first at +4067 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| startprof | sp-1-goals | tap  | 6x | 2267 | 6400 | 2633 | 4502 /  | ⚠ slow first reaction 2267 ms; slow switch 6400 ms |
| startprof | sp-1-ranks | tap  | 6x | 2800 | 2800 | 2800 | 5159 /  | ⚠ blank 87 frames, first at -100 ms; slow first reaction 2800 ms; slow switch 2800 ms |
| startprof | sp-2-goals | tap  | 6x | 0 | 0 | 4667 | 1525 /  | ⚠ blank 8 frames, first at +4067 ms |
| startprof | sp-2-ranks | tap  | 6x | 0 | 0 | 0 | 1865 /  | ok |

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
