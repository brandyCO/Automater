# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **lightmain lm-switch-to-dark**: slow switch 1900 ms
- **lightmain lm-dark-cold-goals**: slow switch 1533 ms
- **lightmain lm-dark-cold-read**: slow first reaction 800 ms
- **lightmain lm-dark-warm-goals**: slow switch 1900 ms
- **lightmain lm-dark-warm-read**: slow first reaction 933 ms
- **lightmain lm-switch-to-light**: slow switch 16367 ms
- **lightmain lm-light-cold-learn**: slow first reaction 433 ms
- **lightmain lm-light-cold-ranks**: slow first reaction 5833 ms
- **lightmain lm-light-cold-read**: slow first reaction 767 ms
- **lightmain lm-light-warm-goals**: blank 3 frames, first at +3333 ms
- **lightmain lm-light-warm-me**: slow first reaction 200 ms
- **lightmain lm-light-warm-read**: blank 3 frames, first at -100 ms; slow switch 7333 ms
- **lightmain lm-switch-to-dark**: slow switch 1900 ms
- **lightmain lm-light-readable**: FAIL, cold-read dark 24.0 / 50 words light 221.0 / 29 words fewer readable words in light (29 vs 50) | warm-read dark 24.0 / 51 words light 221.0 / 30 words fewer readable words in light (30 vs 51)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1900 | 1900 |  / 1226 | ⚠ slow switch 1900 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 1533 | 2233 | 991 / 98 | ⚠ slow switch 1533 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 1473 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1236 / 1 | ok |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 600 | 1087 / 1 | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 800 | None | 867 | 1400 / 187 | ⚠ slow first reaction 800 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 1900 | 2400 | 1092 / 148 | ⚠ slow switch 1900 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1119 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1541 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 0 | 1419 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 933 | None | 1000 |  / 538 | ⚠ slow first reaction 933 ms |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 16367 | 0 |  /  | ⚠ slow switch 16367 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 0 | 4567 | 1844 / 106 | ok |
| lightmain | lm-light-cold-learn | tap  | 6x | 433 | 433 | 433 | 2074 / 652 | ⚠ slow first reaction 433 ms |
| lightmain | lm-light-cold-ranks | tap  | 6x | 5833 | None | 0 | 1079 / 14 | ⚠ slow first reaction 5833 ms |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 0 | 980 / 1 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 767 | None | 767 |  / 450 | ⚠ slow first reaction 767 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 3433 | 1034 / 191 | ⚠ blank 3 frames, first at +3333 ms |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1221 / 79 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1424 / 38 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 200 | None | 0 | 1464 / 1 | ⚠ slow first reaction 200 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 7333 | 3400 |  / 509 | ⚠ blank 3 frames, first at -100 ms; slow switch 7333 ms |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1900 | 1900 |  /  | ⚠ slow switch 1900 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-read dark 24.0 / 50 words light 221.0 / 29 words fewer readable words in light (29 vs 50) | warm-read dark 24.0 / 51 words light 221.0 / 30 words fewer readable words in light (30 vs 51) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
