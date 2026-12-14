# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **lightmain lm-switch-to-dark**: slow switch 1033 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 1433 ms
- **lightmain lm-dark-warm-me**: slow first reaction 467 ms
- **lightmain lm-dark-warm-read**: slow first reaction 567 ms
- **lightmain lm-switch-to-light**: slow switch 1367 ms
- **lightmain lm-light-cold-goals**: slow first reaction 1133 ms; slow switch 5667 ms
- **lightmain lm-light-warm-me**: slow first reaction 533 ms
- **lightmain lm-light-warm-read**: slow first reaction 1067 ms
- **lightmain lm-switch-to-dark**: slow switch 1033 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1033 | 1033 |  /  | ⚠ slow switch 1033 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 100 | 2733 | 855 / 54 | ok |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1913 / 139 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1750 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 600 | 8693 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 1433 | None | 1533 | 1958 / 619 | ⚠ slow first reaction 1433 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 100 | 2300 | 735 / 130 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1732 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 1468 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 467 | None | 933 | 1806 / 1 | ⚠ slow first reaction 467 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 567 | None | 667 |  / 269 | ⚠ slow first reaction 567 ms |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1867 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 2033 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 1367 | 1367 |  /  | ⚠ slow switch 1367 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 1133 | 5667 | 5667 | 1697 / 495 | ⚠ slow first reaction 1133 ms; slow switch 5667 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 2439 / 1 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 2096 / 1 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 1200 | 1769 / 1 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | None | 0 |  / 895 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 2167 | 855 / 84 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1690 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1554 / 8 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 533 | None | 0 | 1171 / 70 | ⚠ slow first reaction 533 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 1067 | None | 2800 |  / 483 | ⚠ slow first reaction 1067 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 2367 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 2133 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1033 | 1033 |  /  | ⚠ slow switch 1033 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ok: every screen is light and as readable as in dark |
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
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
