# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **lightmain lm-switch-to-dark**: blank 40 frames, first at +1567 ms; slow switch 1500 ms
- **lightmain lm-dark-cold-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-lm-dark-cold-learn.jpg)
- **lightmain lm-dark-cold-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-ranks.jpg)
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-me**: nothing changed on screen
- **lightmain lm-dark-cold-read**: nothing changed on screen
- **lightmain lm-dark-warm-goals**: nothing changed on screen
- **lightmain lm-dark-warm-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-warm-learn.jpg)
- **lightmain lm-dark-warm-learn**: nothing changed on screen
- **lightmain lm-dark-warm-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-warm-ranks.jpg)
- **lightmain lm-dark-warm-ranks**: nothing changed on screen
- **lightmain lm-dark-warm-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-warm-me.jpg)
- **lightmain lm-dark-warm-me**: nothing changed on screen
- **lightmain lm-dark-warm-read**: nothing changed on screen
- **lightmain lm-switch-to-light**: blank 24 frames, first at +1233 ms
- **lightmain lm-light-cold-goals**: blank 215 frames, first at +4000 ms; slow switch 2033 ms
- **lightmain lm-light-warm-read**: slow first reaction 4133 ms
- **lightmain lm-switch-to-dark**: blank 40 frames, first at +1567 ms; slow switch 1500 ms
- **lightmain lm-light-readable**: FAIL, cold-me dark 51.7 / 121 words light 75.2 / 78 words STILL DARK in light (mean 75.2) | cold-read dark 51.8 / 117 words light 233.5 / 22 words fewer readable words in light (22 vs 117) | warm-learn dark 51.7 / 122 words light 218.6 / 44 words fewer readable words in light (44 vs 122) | warm-me dark 51.7 / 121 words light 75.2 / 78 words STILL DARK in light (mean 75.2) | warm-read dark 51.8 / 117 words light 233.5 / 23 words fewer readable words in light (23 vs 117)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1500 | 2900 |  /  | ⚠ blank 40 frames, first at +1567 ms; slow switch 1500 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 0 | 0 | 2160 / 143 | ok |
| lightmain | lm-dark-cold-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-lm-dark-cold-learn.jpg) |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 700 | 28195 / 11997 | ok |
| lightmain | lm-dark-cold-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-ranks.jpg) |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 933 | 3308 /  | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | None | None | 0 | 10074 /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-cold-read | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-goals | tap  | 6x | None | None | 0 | 3733 /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-warm-learn.jpg) |
| lightmain | lm-dark-warm-learn | tap  | 6x | None | None | 0 | 12385 /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-warm-ranks.jpg) |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-warm-me.jpg) |
| lightmain | lm-dark-warm-me | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-read | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 0 | 1233 | 1724 /  | ⚠ blank 24 frames, first at +1233 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/goals -> #/goals |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 2033 | 4000 | 12400 / 7192 | ⚠ blank 215 frames, first at +4000 ms; slow switch 2033 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 3239 / 451 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | None | 0 | 1728 / 1 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 533 | 1943 / 79 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | 0 | 3500 |  / 38 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 3633 | 730 / 96 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1492 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1676 / 79 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 100 | None | 0 | 1513 / 99 | ok |
| lightmain | lm-light-warm-read | tap  | 6x | 4133 | None | 4133 |  / 31 | ⚠ slow first reaction 4133 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | 0 | None | 1767 |  /  | ok |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | 0 | None | 1300 |  /  | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 1500 | 2900 |  /  | ⚠ blank 40 frames, first at +1567 ms; slow switch 1500 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-me dark 51.7 / 121 words light 75.2 / 78 words STILL DARK in light (mean 75.2) | cold-read dark 51.8 / 117 words light 233.5 / 22 words fewer readable words in light (22 vs 117) | warm-learn dark 51.7 / 122 words light 218.6 / 44 words fewer readable words in light (44 vs 122) | warm-me dark 51.7 / 121 words light 75.2 / 78 words STILL DARK in light (mean 75.2) | warm-read dark 51.8 / 117 words light 233.5 / 23 words fewer readable words in light (23 vs 117) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
