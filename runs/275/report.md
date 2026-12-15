# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **lightmain lm-switch-to-dark**: slow switch 967 ms
- **lightmain lm-dark-cold-goals**: slow switch 1933 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 367 ms
- **lightmain lm-dark-warm-goals**: slow switch 2133 ms
- **lightmain lm-dark-warm-read**: slow first reaction 433 ms
- **lightmain lm-switch-to-light**: slow switch 933 ms
- **lightmain lm-light-cold-goals**: slow first reaction 600 ms; slow switch 2333 ms
- **lightmain lm-light-cold-read**: slow first reaction 1533 ms
- **lightmain lm-light-warm-goals**: slow switch 2000 ms
- **lightmain lm-light-warm-me**: slow first reaction 1100 ms
- **lightmain lm-switch-to-dark**: slow switch 967 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 967 | 967 |  /  | ⚠ slow switch 967 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 1933 | 2467 | 659 / 77 | ⚠ slow switch 1933 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 1351 / 78 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1510 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 867 | 4175 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 367 | None | 467 |  / 15 | ⚠ slow first reaction 367 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 2133 | 2333 | 840 / 186 | ⚠ slow switch 2133 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1273 / 148 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 1443 / 113 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 1200 | 1581 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 433 | None | 533 |  / 1 | ⚠ slow first reaction 433 ms |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1867 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 1800 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 933 | 933 |  /  | ⚠ slow switch 933 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 600 | 2333 | 5367 | 1656 / 74 | ⚠ slow first reaction 600 ms; slow switch 2333 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 2735 / 170 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 1265 / 4 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 4100 | 1154 / 1 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 1533 | None | 0 |  / 406 | ⚠ slow first reaction 1533 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 2000 | 2100 | 779 / 115 | ⚠ slow switch 2000 ms |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1278 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | None | None | 0 | 1859 / 1 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 1100 | None | 0 | 1349 / 95 | ⚠ slow first reaction 1100 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 0 | 0 |  / 380 | ok |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 2033 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1767 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 967 | 967 |  /  | ⚠ slow switch 967 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ok: every screen is light and as readable as in dark |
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
