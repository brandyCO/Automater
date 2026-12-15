# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **lightmain lm-switch-to-dark**: slow switch 2200 ms
- **lightmain lm-dark-cold-goals**: slow switch 1700 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-warm-goals**: slow switch 1900 ms
- **lightmain lm-dark-warm-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-warm-learn.jpg)
- **lightmain lm-dark-warm-read**: slow first reaction 967 ms
- **lightmain lm-switch-to-light**: slow switch 2800 ms
- **lightmain lm-light-cold-goals**: slow switch 2200 ms
- **lightmain lm-light-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-light-cold-me.jpg)
- **lightmain lm-light-warm-goals**: blank 12 frames, first at +1733 ms
- **lightmain lm-switch-to-dark**: slow switch 2200 ms
- **lightmain lm-light-readable**: FAIL, cold-ranks dark 78.5 / 68 words light 27.3 / 1 words STILL DARK in light (mean 27.3); fewer readable words in light (1 vs 68) | warm-learn dark 50.3 / 125 words light 218.5 / 53 words fewer readable words in light (53 vs 125) | warm-read dark 24.5 / 36 words light 233.9 / 20 words fewer readable words in light (20 vs 36)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2200 | 2200 |  /  | ⚠ slow switch 2200 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 1700 | 2533 | 1196 / 179 | ⚠ slow switch 1700 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 2016 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1504 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 0 | 11067 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 0 | 0 | 967 |  / 196 | ok |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 1900 | 2333 | 1396 / 103 | ⚠ slow switch 1900 ms |
| lightmain | lm-dark-warm-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-warm-learn.jpg) |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 4570 /  | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1795 / 51 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 900 | 2803 / 64 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 967 | None | 1067 |  / 342 | ⚠ slow first reaction 967 ms |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 1867 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 2100 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 2800 | 2800 |  /  | ⚠ slow switch 2800 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 2200 | 4167 | 1452 / 159 | ⚠ slow switch 2200 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 1359 / 1 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1941 / 1 | ok |
| lightmain | lm-light-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-light-cold-me.jpg) |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 0 | 3908 /  | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | 0 | 900 | 2237 / 1 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 2133 | 750 / 89 | ⚠ blank 12 frames, first at +1733 ms |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1932 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | None | None | 0 | 2352 / 46 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 0 | 0 | 1400 | 1832 / 1 | ok |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 0 | 1233 |  / 543 | ok |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 2267 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1800 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2200 | 2200 |  /  | ⚠ slow switch 2200 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-ranks dark 78.5 / 68 words light 27.3 / 1 words STILL DARK in light (mean 27.3); fewer readable words in light (1 vs 68) | warm-learn dark 50.3 / 125 words light 218.5 / 53 words fewer readable words in light (53 vs 125) | warm-read dark 24.5 / 36 words light 233.9 / 20 words fewer readable words in light (20 vs 36) |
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
cut 160px: Du'a through the day
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
