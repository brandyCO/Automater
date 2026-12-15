# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **lightmain lm-switch-to-dark**: slow switch 2467 ms
- **lightmain lm-dark-cold-goals**: slow switch 2200 ms
- **lightmain lm-dark-cold-learn**: slow first reaction 467 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-warm-learn**: slow first reaction 267 ms
- **lightmain lm-dark-warm-me**: slow first reaction 400 ms
- **lightmain lm-switch-to-light**: slow switch 2633 ms
- **lightmain lm-light-cold-goals**: blank 15 frames, first at +2167 ms; slow switch 2667 ms
- **lightmain lm-light-cold-learn**: slow first reaction 400 ms
- **lightmain lm-switch-to-dark**: slow switch 2467 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2467 | 2467 |  /  | ⚠ slow switch 2467 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 2200 | 2700 | 1472 / 155 | ⚠ slow switch 2200 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | 467 | 467 | 467 | 2806 / 1 | ⚠ slow first reaction 467 ms |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1955 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 500 | 11551 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 0 | 0 | 1000 |  / 595 | ok |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 100 | 2500 | 720 / 92 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | 267 | 267 | 267 | 2013 / 1 | ⚠ slow first reaction 267 ms |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 2062 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 400 | 400 | 1967 | 2173 / 14 | ⚠ slow first reaction 400 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 567 |  / 17 | ok |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1967 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 2067 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 2633 | 2633 |  /  | ⚠ slow switch 2633 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 2667 | 2667 | 1786 / 94 | ⚠ blank 15 frames, first at +2167 ms; slow switch 2667 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 400 | 400 | 400 | 3543 / 1 | ⚠ slow first reaction 400 ms |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 1427 / 1 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 4300 | 2775 / 26 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | 0 | 2667 |  / 557 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 2267 | 826 / 109 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 100 | 100 | 100 | 2059 / 20 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 2503 / 1 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 0 | 0 | 0 | 1973 / 95 | ok |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 0 | 567 |  / 342 | ok |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 1867 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 2533 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2467 | 2467 |  /  | ⚠ slow switch 2467 ms |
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
