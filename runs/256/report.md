# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **lightmain lm-switch-to-dark**: blank 73 frames, first at +2333 ms; slow switch 2333 ms
- **lightmain lm-dark-cold-read**: slow first reaction 633 ms
- **lightmain lm-dark-warm-goals**: slow switch 2133 ms
- **lightmain lm-dark-warm-read**: slow first reaction 1067 ms
- **lightmain lm-switch-to-light**: blank 39 frames, first at +2233 ms; slow switch 2233 ms
- **lightmain lm-switch-to-light-same-place**: FAIL, light: #/s/1/1 -> undefined
- **lightmain lm-light-warm-ranks**: slow first reaction 800 ms
- **lightmain lm-light-warm-me**: slow first reaction 733 ms
- **lightmain lm-light-warm-read**: slow first reaction 1167 ms
- **lightmain lm-switch-to-dark**: blank 73 frames, first at +2333 ms; slow switch 2333 ms
- **lightmain lm-light-readable**: FAIL, cold-me dark 64.6 / 90 words light 75.0 / 82 words STILL DARK in light (mean 75.0) | warm-me dark 64.9 / 96 words light 75.0 / 82 words STILL DARK in light (mean 75.0) | warm-read dark 24.0 / 52 words light 229.3 / 18 words fewer readable words in light (18 vs 52) | read-quiet dark 24.0 / 52 words light 221.0 / 28 words fewer readable words in light (28 vs 52)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2333 | 4767 |  /  | ⚠ blank 73 frames, first at +2333 ms; slow switch 2333 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 133 | 2500 | 1360 / 98 | ok |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 3359 / 142 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 2163 / 1 | ok |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 733 | 2125 / 55 | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 633 | None | 900 |  / 206 | ⚠ slow first reaction 633 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 2133 | 2267 | 960 / 124 | ⚠ slow switch 2133 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1949 / 128 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 2709 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 0 | 1622 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 1067 | None | 1133 |  / 212 | ⚠ slow first reaction 1067 ms |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 2467 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 2267 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 2233 | 2233 |  /  | ⚠ blank 39 frames, first at +2233 ms; slow switch 2233 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ⚠ FAIL: light: #/s/1/1 -> undefined |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 400 | 4733 | 1883 / 179 | ok |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 3035 / 132 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 1616 / 1 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 767 | 1889 / 59 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | 0 | 1167 |  / 298 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 3300 | 1000 / 121 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1525 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 800 | None | 0 | 1372 / 1 | ⚠ slow first reaction 800 ms |
| lightmain | lm-light-warm-me | tap  | 6x | 733 | None | 0 | 1773 / 1 | ⚠ slow first reaction 733 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 1167 | None | 1167 |  / 176 | ⚠ slow first reaction 1167 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 2133 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 2800 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2333 | 4767 |  /  | ⚠ blank 73 frames, first at +2333 ms; slow switch 2333 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-me dark 64.6 / 90 words light 75.0 / 82 words STILL DARK in light (mean 75.0) | warm-me dark 64.9 / 96 words light 75.0 / 82 words STILL DARK in light (mean 75.0) | warm-read dark 24.0 / 52 words light 229.3 / 18 words fewer readable words in light (18 vs 52) | read-quiet dark 24.0 / 52 words light 221.0 / 28 words fewer readable words in light (28 vs 52) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
