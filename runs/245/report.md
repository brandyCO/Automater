# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (23)

- **lightmain lm-switch-to-dark**: slow switch 1700 ms
- **lightmain lm-dark-cold-goals**: slow switch 2233 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 367 ms
- **lightmain lm-dark-warm-me**: slow first reaction 467 ms
- **lightmain lm-dark-warm-read**: slow first reaction 1500 ms
- **lightmain lm-switch-to-light**: slow switch 12600 ms
- **lightmain lm-light-cold-goals**: blank 10 frames, first at +0 ms
- **lightmain lm-light-cold-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-learn.jpg)
- **lightmain lm-light-cold-learn**: nothing changed on screen
- **lightmain lm-light-cold-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-ranks.jpg)
- **lightmain lm-light-cold-ranks**: nothing changed on screen
- **lightmain lm-light-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-me.jpg)
- **lightmain lm-light-cold-me**: nothing changed on screen
- **lightmain lm-light-cold-read**: nothing changed on screen
- **lightmain lm-light-warm-goals**: nothing changed on screen
- **lightmain lm-light-warm-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-warm-learn.jpg)
- **lightmain lm-light-warm-learn**: nothing changed on screen
- **lightmain lm-light-warm-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-warm-ranks.jpg)
- **lightmain lm-light-warm-ranks**: nothing changed on screen
- **lightmain lm-light-warm-me**: nothing changed on screen
- **lightmain lm-light-warm-read**: nothing changed on screen
- **lightmain lm-switch-to-dark**: slow switch 1700 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1700 | 1700 |  /  | ⚠ slow switch 1700 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 2233 | 2467 | 975 / 190 | ⚠ slow switch 2233 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1177 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1135 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 0 | 10508 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 367 | None | 433 |  / 160 | ⚠ slow first reaction 367 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 67 | 2133 | 674 / 178 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1051 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1081 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 467 | None | 967 | 1646 / 1 | ⚠ slow first reaction 467 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 1500 | None | 1567 |  / 969 | ⚠ slow first reaction 1500 ms |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 12600 | 0 |  /  | ⚠ slow switch 12600 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 333 | 1333 | 1108 / 232 | ⚠ blank 10 frames, first at +0 ms |
| lightmain | lm-light-cold-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-learn.jpg) |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-ranks.jpg) |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 12373 /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-me.jpg) |
| lightmain | lm-light-cold-me | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-read | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-warm-learn.jpg) |
| lightmain | lm-light-warm-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-warm-ranks.jpg) |
| lightmain | lm-light-warm-ranks | tap  | 6x | None | None | 0 | 1011 /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-me | tap  | 6x | None | None | 0 | 7667 /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-read | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1700 | 1700 | 2704 /  | ⚠ slow switch 1700 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/goals -> #/goals |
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
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
lightmain/lm-dark-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-light-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-light-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-light-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
