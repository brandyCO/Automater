# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **lightmain lm-switch-to-dark**: slow switch 667 ms
- **lightmain lm-dark-cold-goals**: slow switch 2033 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-warm-goals**: slow switch 2300 ms
- **lightmain lm-switch-to-light**: slow switch 667 ms
- **lightmain lm-light-cold-goals**: slow first reaction 1367 ms; slow switch 4100 ms
- **lightmain lm-light-warm-read**: blank 4 frames, first at +0 ms; slow switch 1767 ms
- **lightmain lm-switch-to-dark**: slow switch 667 ms
- **lightmain lm-light-readable**: FAIL, cold-read dark 24.0 / 53 words light 242.0 / 30 words fewer readable words in light (30 vs 53) | warm-read dark 24.0 / 55 words light 232.6 / 28 words fewer readable words in light (28 vs 55) | read-quiet dark 24.0 / 55 words light 232.6 / 30 words fewer readable words in light (30 vs 55)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 667 | 667 |  /  | ⚠ slow switch 667 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 2033 | 2600 | 892 / 31 | ⚠ slow switch 2033 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 1520 / 118 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1166 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 233 | 2441 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 0 | 0 | 733 |  / 1 | ok |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 2300 | 2300 | 1143 / 152 | ⚠ slow switch 2300 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | None | None | 0 | 1543 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 1102 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 1233 | 1577 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 500 |  / 179 | ok |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 2267 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 2033 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 667 | 667 |  /  | ⚠ slow switch 667 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 1367 | 4100 | 5167 | 1268 / 38 | ⚠ slow first reaction 1367 ms; slow switch 4100 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 3934 / 277 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1394 / 92 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 1300 | 1659 / 1 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | None | 0 |  / 380 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 2367 | 591 / 108 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | None | None | 0 | 1654 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1399 / 1 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 0 | 0 | 0 | 1565 / 92 | ok |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 1767 | 133 |  / 115 | ⚠ blank 4 frames, first at +0 ms; slow switch 1767 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 2200 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 2000 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 667 | 667 |  /  | ⚠ slow switch 667 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-read dark 24.0 / 53 words light 242.0 / 30 words fewer readable words in light (30 vs 53) | warm-read dark 24.0 / 55 words light 232.6 / 28 words fewer readable words in light (28 vs 55) | read-quiet dark 24.0 / 55 words light 232.6 / 30 words fewer readable words in light (30 vs 55) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
