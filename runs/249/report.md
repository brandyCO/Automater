# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **lightmain lm-switch-to-dark**: slow switch 2233 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 1233 ms
- **lightmain lm-dark-warm-me-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-warm-me.jpg)
- **lightmain lm-dark-warm-me**: slow first reaction 533 ms; slow switch 533 ms
- **lightmain lm-dark-warm-read**: slow first reaction 1633 ms
- **lightmain lm-switch-to-light**: slow switch 24567 ms
- **lightmain lm-light-cold-goals**: slow switch 2600 ms
- **lightmain lm-light-cold-me**: blank 13 frames, first at +0 ms
- **lightmain lm-light-cold-read**: slow first reaction 4900 ms
- **lightmain lm-light-warm-read**: slow first reaction 3967 ms
- **lightmain lm-switch-to-dark**: slow switch 2233 ms
- **lightmain lm-light-readable**: FAIL, cold-start dark 24.0 / 29 words light 91.3 / 3 words fewer readable words in light (3 vs 29) | cold-goals dark 65.1 / 109 words light 204.5 / 58 words fewer readable words in light (58 vs 109) | cold-read dark 24.0 / 50 words light 221.1 / 28 words fewer readable words in light (28 vs 50) | read-quiet dark 24.0 / 52 words light 221.1 / 29 words fewer readable words in light (29 vs 52)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2233 | 2233 |  /  | ⚠ slow switch 2233 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 300 | 2567 | 1351 / 189 | ok |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 2553 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1959 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 700 | 11101 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 1233 | None | 1600 |  / 609 | ⚠ slow first reaction 1233 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 133 | 2000 | 1217 / 92 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 2643 / 45 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1750 / 1 | ok |
| lightmain | lm-dark-warm-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-warm-me.jpg) |
| lightmain | lm-dark-warm-me | tap  | 6x | 533 | 533 | 2500 | 3040 / 222 | ⚠ slow first reaction 533 ms; slow switch 533 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 1633 | None | 1767 |  / 1 | ⚠ slow first reaction 1633 ms |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 2733 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 2100 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 24567 | 0 |  /  | ⚠ slow switch 24567 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 2600 | 2600 | 2032 / 135 | ⚠ slow switch 2600 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 3406 / 75 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 1976 / 97 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 433 | 2411 / 231 | ⚠ blank 13 frames, first at +0 ms |
| lightmain | lm-light-cold-read | tap  | 6x | 4900 | None | 5033 |  / 1 | ⚠ slow first reaction 4900 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 3467 | 1210 / 99 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | None | None | 0 | 1785 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | None | None | 0 | 1842 / 1 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 0 | 0 | 0 | 2564 / 42 | ok |
| lightmain | lm-light-warm-read | tap  | 6x | 3967 | None | 3967 |  / 1003 | ⚠ slow first reaction 3967 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 2433 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1933 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2233 | 2233 |  /  | ⚠ slow switch 2233 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-start dark 24.0 / 29 words light 91.3 / 3 words fewer readable words in light (3 vs 29) | cold-goals dark 65.1 / 109 words light 204.5 / 58 words fewer readable words in light (58 vs 109) | cold-read dark 24.0 / 50 words light 221.1 / 28 words fewer readable words in light (28 vs 50) | read-quiet dark 24.0 / 52 words light 221.1 / 29 words fewer readable words in light (29 vs 52) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
