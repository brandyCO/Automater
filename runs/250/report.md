# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **lightmain lm-switch-to-dark**: slow switch 533 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 467 ms
- **lightmain lm-dark-warm-read**: blank 5 frames, first at +0 ms
- **lightmain lm-light-cold-goals**: slow switch 1533 ms
- **lightmain lm-light-cold-me**: slow first reaction 200 ms
- **lightmain lm-light-cold-read**: blank 1 frames, first at -100 ms; slow first reaction 1167 ms
- **lightmain lm-light-warm-me**: slow first reaction 333 ms
- **lightmain lm-light-warm-read**: slow switch 2333 ms
- **lightmain lm-switch-to-dark**: slow switch 533 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 533 | 533 |  / 867 | ⚠ slow switch 533 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 200 | 2433 | 835 / 177 | ok |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 2023 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | None | None | 0 | 1377 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 500 | 6564 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 467 | 467 | 1467 |  / 120 | ⚠ slow first reaction 467 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 267 | 2100 | 677 / 64 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1031 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1159 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 400 | 1099 / 22 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 967 |  / 72 | ⚠ blank 5 frames, first at +0 ms |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1933 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 1867 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 400 | 400 |  /  | ok |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 1533 | 3067 | 839 / 138 | ⚠ slow switch 1533 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 1108 / 1 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1646 / 1 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 200 | None | 200 | 1160 / 1 | ⚠ slow first reaction 200 ms |
| lightmain | lm-light-cold-read | tap  | 6x | 1167 | None | 2900 |  / 765 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 1167 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 67 | 2033 | 699 / 92 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 902 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1135 / 121 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 333 | None | 0 | 1130 / 141 | ⚠ slow first reaction 333 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 2333 | 0 |  / 65 | ⚠ slow switch 2333 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 1967 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1833 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 533 | 533 |  /  | ⚠ slow switch 533 ms |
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
