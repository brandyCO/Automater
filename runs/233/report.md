# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **lightmain lm-switch-to-dark**: slow switch 2033 ms
- **lightmain lm-dark-cold-goals**: slow switch 2667 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 900 ms
- **lightmain lm-dark-warm-goals**: slow switch 1833 ms
- **lightmain lm-dark-warm-me**: slow first reaction 233 ms
- **lightmain lm-dark-warm-read**: slow first reaction 1067 ms
- **lightmain lm-switch-to-light**: slow switch 16700 ms
- **lightmain lm-light-cold-goals**: blank 36 frames, first at +25333 ms; slow switch 18033 ms
- **lightmain lm-light-cold-ranks**: blank 48 frames, first at +0 ms; slow switch 1600 ms
- **lightmain lm-light-warm-me**: slow first reaction 200 ms
- **lightmain lm-light-warm-read**: slow first reaction 900 ms
- **lightmain lm-switch-to-dark**: slow switch 2033 ms
- **lightmain lm-light-readable**: FAIL, cold-start dark 21.4 / 36 words light 91.6 / 3 words fewer readable words in light (3 vs 36) | cold-read dark 24.0 / 52 words light 221.0 / 28 words fewer readable words in light (28 vs 52)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2033 | 2033 |  /  | ⚠ slow switch 2033 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 2667 | 3233 | 713 / 126 | ⚠ slow switch 2667 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1323 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | None | None | 0 | 1667 / 47 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 0 | 8277 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 900 | None | 1000 |  / 921 | ⚠ slow first reaction 900 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 1833 | 2300 | 1202 / 160 | ⚠ slow switch 1833 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1410 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 1819 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 233 | None | 733 | 1600 / 1 | ⚠ slow first reaction 233 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 1067 | None | 1167 | 1544 / 711 | ⚠ slow first reaction 1067 ms |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 16700 | 0 |  /  | ⚠ slow switch 16700 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 18033 | 333 | 11012 / 36 | ⚠ blank 36 frames, first at +25333 ms; slow switch 18033 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 5124 / 1100 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 1600 | 1600 | 3890 / 2163 | ⚠ blank 48 frames, first at +0 ms; slow switch 1600 ms |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 0 | 1466 / 34 | ok |
| lightmain | lm-light-cold-read | tap  | 6x | 133 | None | 133 |  / 974 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 200 | 4300 | 1114 / 108 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1129 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 2216 / 164 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 200 | None | 0 | 1626 / 1 | ⚠ slow first reaction 200 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 900 | None | 900 |  / 1 | ⚠ slow first reaction 900 ms |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2033 | 2033 |  /  | ⚠ slow switch 2033 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-start dark 21.4 / 36 words light 91.6 / 3 words fewer readable words in light (3 vs 36) | cold-read dark 24.0 / 52 words light 221.0 / 28 words fewer readable words in light (28 vs 52) |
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
