# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **startprof sp-1-goals**: blank 9 frames, first at +1833 ms; slow first reaction 367 ms; slow switch 2133 ms
- **startprof sp-2-goals**: blank 9 frames, first at +1767 ms; slow switch 2067 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| startprof | sp-1-goals | tap  | 6x | 367 | 2133 | 2133 | 1214 /  | ⚠ blank 9 frames, first at +1833 ms; slow first reaction 367 ms; slow switch 2133 ms |
| startprof | sp-1-ranks | tap  | 6x | 0 | 0 | 0 | 1299 /  | ok |
| startprof | sp-2-goals | tap  | 6x | 0 | 2067 | 2433 | 711 /  | ⚠ blank 9 frames, first at +1767 ms; slow switch 2067 ms |
| startprof | sp-2-ranks | tap  | 6x | 0 | 0 | 0 | 1388 /  | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
startprof/sp-1-ranks: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
startprof/sp-1-ranks: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
startprof/sp-1-ranks: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
startprof/sp-2-ranks: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
startprof/sp-2-ranks: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
startprof/sp-2-ranks: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
