# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **lightmain lm-switch-to-dark**: slow switch 1200 ms
- **lightmain lm-dark-cold-goals**: blank 9 frames, first at +2067 ms; slow switch 1967 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 500 ms
- **lightmain lm-switch-to-light**: slow switch 1033 ms
- **lightmain lm-light-cold-goals**: slow switch 1267 ms
- **lightmain lm-light-cold-me**: slow first reaction 267 ms; slow switch 3500 ms
- **lightmain lm-light-cold-read**: blank 2 frames, first at -100 ms; slow first reaction 533 ms
- **lightmain lm-light-warm-ranks**: blank 3 frames, first at -100 ms
- **lightmain lm-light-warm-me**: slow first reaction 367 ms
- **lightmain lm-light-warm-read**: slow first reaction 467 ms
- **lightmain lm-switch-to-dark**: slow switch 1200 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1200 | 1200 |  /  | ⚠ slow switch 1200 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 1967 | 2367 | 602 / 119 | ⚠ blank 9 frames, first at +2067 ms; slow switch 1967 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 989 / 44 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1236 / 23 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 0 | 2061 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 500 | None | 567 | 791 / 276 | ⚠ slow first reaction 500 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 167 | 2133 | 380 / 100 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | None | None | 0 | 809 / 79 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1218 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 100 | None | 100 | 1160 / 109 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 300 |  / 1 | ok |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1667 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 1633 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 1033 | 1033 |  /  | ⚠ slow switch 1033 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 1267 | 2400 | 536 / 117 | ⚠ slow switch 1267 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 955 / 1 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 811 / 1 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 267 | 3500 | 3033 | 1415 / 14 | ⚠ slow first reaction 267 ms; slow switch 3500 ms |
| lightmain | lm-light-cold-read | tap  | 6x | 533 | None | 633 |  / 463 | ⚠ blank 2 frames, first at -100 ms; slow first reaction 533 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 2167 | 521 / 117 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1118 / 76 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1265 / 1 | ⚠ blank 3 frames, first at -100 ms |
| lightmain | lm-light-warm-me | tap  | 6x | 367 | None | 0 | 1195 / 1 | ⚠ slow first reaction 367 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 467 | None | 533 |  / 254 | ⚠ slow first reaction 467 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 1867 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1533 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1200 | 1200 |  /  | ⚠ slow switch 1200 ms |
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
