# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 2233 ms
- **lightmain lm-dark-warm-me**: slow first reaction 267 ms
- **lightmain lm-switch-to-light**: slow switch 13633 ms
- **lightmain lm-light-cold-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-learn.jpg)
- **lightmain lm-light-cold-learn**: nothing changed on screen
- **lightmain lm-light-cold-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-ranks.jpg)
- **lightmain lm-light-cold-ranks**: nothing changed on screen
- **lightmain lm-light-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-me.jpg)
- **lightmain lm-light-cold-me**: nothing changed on screen
- **lightmain lm-light-cold-read**: nothing changed on screen
- **lightmain lm-light-readable**: FAIL, cold-start dark 24.0 / 49 words light 229.2 / 15 words fewer readable words in light (15 vs 49) | warm-goals dark 74.8 / 120 words light None / 0 words fewer readable words in light (0 vs 120) | warm-learn dark 57.8 / 58 words light None / 0 words fewer readable words in light (0 vs 58) | warm-me dark 64.6 / 88 words light None / 0 words fewer readable words in light (0 vs 88) | warm-read dark 21.4 / 37 words light None / 0 words fewer readable words in light (0 vs 37)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | None | 400 |  /  | ok |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 167 | 2467 | 1042 / 238 | ok |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1424 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | None | None | 0 | 1606 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 100 | 100 | 1970 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 2233 | None | 2300 |  / 710 | ⚠ slow first reaction 2233 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 167 | 2200 | 1300 / 156 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1822 / 126 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1550 / 114 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 267 | None | 1167 | 2052 / 167 | ⚠ slow first reaction 267 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 1833 |  / 534 | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 13633 | 0 |  /  | ⚠ slow switch 13633 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 0 | 633 | 1147 / 280 | ok |
| lightmain | lm-light-cold-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-learn.jpg) |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-ranks.jpg) |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 10979 /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-me.jpg) |
| lightmain | lm-light-cold-me | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-read | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/goals -> #/goals |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-start dark 24.0 / 49 words light 229.2 / 15 words fewer readable words in light (15 vs 49) | warm-goals dark 74.8 / 120 words light None / 0 words fewer readable words in light (0 vs 120) | warm-learn dark 57.8 / 58 words light None / 0 words fewer readable words in light (0 vs 58) | warm-me dark 64.6 / 88 words light None / 0 words fewer readable words in light (0 vs 88) | warm-read dark 21.4 / 37 words light None / 0 words fewer readable words in light (0 vs 37) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
