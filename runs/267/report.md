# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **lightmain lm-switch-to-dark**: slow switch 2067 ms
- **lightmain lm-dark-cold-goals**: slow switch 1900 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 867 ms
- **lightmain lm-dark-warm-goals**: slow switch 1867 ms
- **lightmain lm-switch-to-light**: slow switch 1533 ms
- **lightmain lm-light-cold-goals**: slow switch 3500 ms
- **lightmain lm-light-cold-ranks**: slow first reaction 433 ms
- **lightmain lm-light-cold-read**: slow first reaction 1933 ms
- **lightmain lm-light-warm-goals**: blank 10 frames, first at +2000 ms
- **lightmain lm-light-warm-ranks**: slow first reaction 700 ms
- **lightmain lm-light-warm-me**: slow first reaction 600 ms
- **lightmain lm-light-warm-read**: slow first reaction 933 ms
- **lightmain lm-switch-to-dark**: slow switch 2067 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2067 | 2067 |  /  | ⚠ slow switch 2067 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 1900 | 2533 | 1270 / 134 | ⚠ slow switch 1900 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1808 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 2108 / 55 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 133 | 2061 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 867 | None | 1000 | 1343 / 778 | ⚠ slow first reaction 867 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 1867 | 3833 | 1177 / 145 | ⚠ slow switch 1867 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 2450 / 58 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1635 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 100 | None | 833 | 2102 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 1100 |  / 909 | ok |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 2167 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 1733 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 1533 | 1867 |  /  | ⚠ slow switch 1533 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 3500 | 3833 | 1164 / 148 | ⚠ slow switch 3500 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 2777 / 1 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 433 | 433 | 433 | 2473 / 143 | ⚠ slow first reaction 433 ms |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | None | 1300 | 1834 / 1 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 1933 | None | 0 |  / 515 | ⚠ slow first reaction 1933 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 2333 | 677 / 74 | ⚠ blank 10 frames, first at +2000 ms |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1545 / 74 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 700 | None | 0 | 1501 / 1 | ⚠ slow first reaction 700 ms |
| lightmain | lm-light-warm-me | tap  | 6x | 600 | None | 0 | 2033 / 1 | ⚠ slow first reaction 600 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 933 | None | 0 |  / 185 | ⚠ slow first reaction 933 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 2033 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1833 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2067 | 2067 |  /  | ⚠ slow switch 2067 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ok: every screen is light and as readable as in dark |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
