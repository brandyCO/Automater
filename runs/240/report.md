# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (18)

- **lightmain lm-switch-to-dark**: slow switch 5867 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 1667 ms
- **lightmain lm-dark-warm-me**: slow first reaction 200 ms
- **lightmain lm-dark-warm-read**: slow first reaction 1800 ms
- **lightmain lm-switch-to-light**: slow switch 17200 ms
- **lightmain lm-light-cold-goals**: blank 12 frames, first at +0 ms
- **lightmain lm-light-cold-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me/badges","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me (bar-probe.txt, shots/probe-lm-light-cold-learn.jpg)
- **lightmain lm-light-cold-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-ranks.jpg)
- **lightmain lm-light-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-me.jpg)
- **lightmain lm-light-cold-me**: nothing changed on screen
- **lightmain lm-light-cold-read**: nothing changed on screen
- **lightmain lm-light-warm-goals**: nothing changed on screen
- **lightmain lm-light-warm-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me/badges","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me (bar-probe.txt, shots/probe-lm-light-warm-learn.jpg)
- **lightmain lm-light-warm-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-warm-ranks.jpg)
- **lightmain lm-light-warm-me**: nothing changed on screen
- **lightmain lm-light-warm-read**: nothing changed on screen
- **lightmain lm-switch-to-dark**: slow switch 5867 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 5867 | 5867 |  /  | ⚠ slow switch 5867 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 400 | 2967 | 949 / 241 | ok |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1747 / 72 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1638 / 43 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 0 | 4515 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 1667 | None | 1767 |  / 891 | ⚠ slow first reaction 1667 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 267 | 1900 | 934 / 106 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 2037 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 1929 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 200 | None | 1200 | 1940 / 1 | ⚠ slow first reaction 200 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 1800 | None | 1967 |  / 804 | ⚠ slow first reaction 1800 ms |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 17200 | 0 |  /  | ⚠ slow switch 17200 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 400 | 2167 | 1011 / 223 | ⚠ blank 12 frames, first at +0 ms |
| lightmain | lm-light-cold-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me/badges","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me (bar-probe.txt, shots/probe-lm-light-cold-learn.jpg) |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 100 | 3126 / 1533 | ok |
| lightmain | lm-light-cold-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-ranks.jpg) |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1470 /  | ok |
| lightmain | lm-light-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-cold-me.jpg) |
| lightmain | lm-light-cold-me | tap  | 6x | None | None | 0 | 13371 /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-read | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me/badges","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me (bar-probe.txt, shots/probe-lm-light-warm-learn.jpg) |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 100 | 3074 / 1452 | ok |
| lightmain | lm-light-warm-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-light-warm-ranks.jpg) |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lightmain | lm-light-warm-me | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-read | tap  | 6x | None | None | 0 | 9181 /  | ⚠ nothing changed on screen |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 5867 | 5867 |  /  | ⚠ slow switch 5867 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/goals -> #/goals |
| lightmain | lm-light-readable | check | | | | | | ok: every screen is light and as readable as in dark |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 84px: Surahs finished
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
