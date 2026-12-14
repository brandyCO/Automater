# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **lightmain lm-switch-to-dark**: slow switch 567 ms
- **lightmain lm-dark-cold-goals**: slow switch 1767 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-warm-goals**: slow switch 2133 ms
- **lightmain lm-dark-warm-me**: slow first reaction 267 ms
- **lightmain lm-switch-to-light**: slow switch 1167 ms
- **lightmain lm-light-cold-read**: slow first reaction 1233 ms
- **lightmain lm-light-warm-me**: slow first reaction 633 ms
- **lightmain lm-light-warm-read**: slow switch 967 ms
- **lightmain lm-switch-to-dark**: slow switch 567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 567 | 567 |  /  | ⚠ slow switch 567 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 1767 | 1967 | 616 / 123 | ⚠ slow switch 1767 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 2356 / 159 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | None | None | 0 | 1148 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 0 | 10268 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 0 | 0 | 533 |  / 1 | ok |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 2133 | 2167 | 537 / 96 | ⚠ slow switch 2133 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1297 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 942 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 267 | None | 600 | 1212 / 1 | ⚠ slow first reaction 267 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 633 |  / 72 | ok |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1967 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 1633 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 1167 | 1167 |  /  | ⚠ slow switch 1167 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 267 | 2533 | 885 / 162 | ok |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 1046 / 14 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 912 / 85 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 867 | 1160 / 1 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 1233 | None | 0 |  / 246 | ⚠ slow first reaction 1233 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 267 | 2000 | 422 / 160 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 811 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 820 / 60 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 633 | None | 0 | 1369 / 34 | ⚠ slow first reaction 633 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 967 | 0 |  / 302 | ⚠ slow switch 967 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 1700 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1733 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 567 | 567 |  /  | ⚠ slow switch 567 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ok: every screen is light and as readable as in dark |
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
