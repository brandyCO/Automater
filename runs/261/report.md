# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **lightmain lm-switch-to-dark**: slow switch 1233 ms
- **lightmain lm-dark-cold-goals**: slow switch 2800 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 1433 ms
- **lightmain lm-dark-warm-goals**: slow switch 2267 ms
- **lightmain lm-dark-warm-read**: slow first reaction 600 ms
- **lightmain lm-switch-to-light**: slow switch 1867 ms
- **lightmain lm-light-cold-goals**: slow first reaction 1633 ms; slow switch 4767 ms
- **lightmain lm-light-cold-read**: slow first reaction 1033 ms
- **lightmain lm-light-warm-ranks**: slow first reaction 600 ms
- **lightmain lm-light-warm-read**: slow switch 2733 ms
- **lightmain lm-switch-to-dark**: slow switch 1233 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1233 | 1233 |  /  | ⚠ slow switch 1233 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 2800 | 3167 | 1234 / 148 | ⚠ slow switch 2800 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 2548 / 22 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1600 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 0 | 3924 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 1433 | None | 1533 |  / 744 | ⚠ slow first reaction 1433 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 2267 | 2367 | 1013 / 202 | ⚠ slow switch 2267 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | None | None | 0 | 1476 / 112 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 1510 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 967 | 1257 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 600 | None | 733 |  / 1 | ⚠ slow first reaction 600 ms |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1867 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 1767 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 1867 | 1867 |  /  | ⚠ slow switch 1867 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 1633 | 4767 | 4767 | 2110 / 223 | ⚠ slow first reaction 1633 ms; slow switch 4767 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 1259 / 33 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1484 / 1 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 867 | 1560 / 1 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 1033 | None | 0 |  / 1 | ⚠ slow first reaction 1033 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 2233 | 861 / 104 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | None | None | 0 | 857 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 600 | None | 0 | 1189 / 1 | ⚠ slow first reaction 600 ms |
| lightmain | lm-light-warm-me | tap  | 6x | 0 | 0 | 0 | 2054 / 16 | ok |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 2733 | 0 |  / 387 | ⚠ slow switch 2733 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 1667 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1800 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1233 | 1233 |  /  | ⚠ slow switch 1233 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ok: every screen is light and as readable as in dark |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-light-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-light-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-light-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
